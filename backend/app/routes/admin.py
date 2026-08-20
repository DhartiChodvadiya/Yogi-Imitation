from flask import Blueprint, jsonify, request
from app.middleware.auth import admin_required
from app.models.product import Product
from app.models.user import User
from app.config.database import mongo
import calendar
from datetime import datetime, timedelta
from bson import ObjectId

admin_bp = Blueprint('admin', __name__, url_prefix='/api/admin')

@admin_bp.route('/dashboard', methods=['GET'])
@admin_required
def get_dashboard():
    try:
        print("🔍 Dashboard endpoint called")
        
        total_products = mongo.db.products.count_documents({})
        total_orders = mongo.db.orders.count_documents({})
        total_users = mongo.db.users.count_documents({})
        total_admins = mongo.db.admins.count_documents({})
        
        # Calculate revenue
        pipeline = [
            {'$match': {'$or': [
                {'paymentStatus': 'paid'},
                {'paymentMethod': 'cod', 'status': 'delivered'}
            ]}},
            {'$group': {'_id': None, 'total': {'$sum': '$totalAmount'}}}
        ]
        revenue_result = list(mongo.db.orders.aggregate(pipeline))
        total_revenue = revenue_result[0]['total'] if revenue_result else 0
        
        # Get ALL products
        all_products = list(mongo.db.products.find({}))
        print(f"🔍 Total products: {len(all_products)}")
        
        # Filter low stock
        low_stock_products = []
        for product in all_products:
            stock = product.get('stock', 0)
            if isinstance(stock, str):
                try:
                    stock = int(stock)
                except:
                    stock = 0
            if stock <= 5 and stock > 0:
                low_stock_products.append(product)
                print(f"  ✅ {product.get('name')}: stock = {stock} (LOW STOCK!)")
        
        # Format low stock products
        formatted_low_stock = []
        for product in low_stock_products:
            stock = product.get('stock', 0)
            if isinstance(stock, str):
                try:
                    stock = int(stock)
                except:
                    stock = 0
            formatted_low_stock.append({
                'id': str(product['_id']),
                'name': product.get('name', 'Unknown'),
                'stock': stock,
                'category': product.get('category', ''),
                'image': product.get('images', [''])[0] if product.get('images') else ''
            })
        
        print(f"📤 Sending {len(formatted_low_stock)} low stock products")
        
        # ✅ FIXED: Get top products - skip missing products
        top_products_pipeline = [
            {'$match': {'status': {'$in': ['delivered', 'shipped']}}},
            {'$unwind': '$items'},
            {'$group': {
                '_id': '$items.productId',
                'sales': {'$sum': '$items.quantity'},
                'revenue': {'$sum': {'$multiply': ['$items.quantity', '$items.price']}}
            }},
            {'$sort': {'sales': -1}},
            {'$limit': 10}  # Get more to account for missing products
        ]
        top_products_raw = list(mongo.db.orders.aggregate(top_products_pipeline))

        print(f"🔍 Found {len(top_products_raw)} top products from orders")

        # ✅ Convert ObjectId to string and SKIP missing products
        formatted_top_products = []
        for product in top_products_raw:
            product_id = product['_id']
            
            # ✅ Convert ObjectId to string if needed
            if isinstance(product_id, ObjectId):
                product_id_str = str(product_id)
            else:
                product_id_str = str(product_id)
            
            # ✅ Find product details
            prod_details = None
            try:
                prod_details = mongo.db.products.find_one({'_id': ObjectId(product_id_str)})
            except:
                prod_details = mongo.db.products.find_one({'_id': product_id_str})
            
            # ✅ SKIP if product not found (don't add to list)
            if prod_details:
                product_name = prod_details.get('name', 'Unknown Product')
                product_image = prod_details.get('images', [''])[0] if prod_details.get('images') else ''
                print(f"  ✅ Found product: {product_name}")
                
                formatted_top_products.append({
                    'id': product_id_str,
                    'name': product_name,
                    'sales': product.get('sales', 0),
                    'revenue': float(product.get('revenue', 0)),
                    'image': product_image or ''
                })
            else:
                # ✅ SILENTLY skip missing products (no warning printed)
                # Just don't add to the list
                pass

        # ✅ Limit to top 3 after filtering
        formatted_top_products = formatted_top_products[:3]
        
        # ✅ Recent orders - convert ObjectId
        recent_orders = list(mongo.db.orders.find().sort('createdAt', -1).limit(5))
        for order in recent_orders:
            order['_id'] = str(order['_id'])
            order['userId'] = str(order['userId'])
            if 'items' in order:
                for item in order['items']:
                    if 'productId' in item and isinstance(item['productId'], ObjectId):
                        item['productId'] = str(item['productId'])
        
        response_data = {
            'totalProducts': total_products,
            'totalOrders': total_orders,
            'totalRevenue': total_revenue,
            'totalCustomers': total_users,
            'totalAdmins': total_admins,
            'lowStockProducts': formatted_low_stock,
            'lowStockCount': len(formatted_low_stock),
            'recentOrders': recent_orders,
            'topProducts': formatted_top_products
        }
        
        print(f"📤 Final lowStockCount: {len(formatted_low_stock)}")
        print(f"📤 Top products count: {len(formatted_top_products)}")
        
        return jsonify(response_data)
    except Exception as e:
        print(f"❌ Dashboard error: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500


# ✅ UPDATED: Customers with shipping address from orders
@admin_bp.route('/customers', methods=['GET'])
@admin_required
def get_customers():
    try:
        print("🔍 Fetching customers...")
        
        # Get all users with role 'user' (not admin)
        customers = list(mongo.db.users.find(
            {'role': 'user'}
        ).sort('createdAt', -1))
        
        print(f"📊 Found {len(customers)} customers")
        
        # Format customer data
        formatted_customers = []
        for customer in customers:
            # ✅ Get the most recent order to fetch address
            most_recent_order = mongo.db.orders.find_one(
                {'userId': str(customer['_id'])},
                sort=[('createdAt', -1)]
            )
            
            # ✅ Get address from most recent order if available
            shipping_address = None
            if most_recent_order and 'shippingAddress' in most_recent_order:
                shipping_address = most_recent_order['shippingAddress']
            
            formatted_customers.append({
                'id': str(customer['_id']),
                'fullName': customer.get('fullName', ''),
                'email': customer.get('email', ''),
                'phone': customer.get('phone', ''),
                'role': customer.get('role', 'user'),
                'createdAt': customer.get('createdAt').isoformat() if customer.get('createdAt') else None,
                'addresses': customer.get('addresses', []),
                'shippingAddress': shipping_address,
                'orders': mongo.db.orders.count_documents({'userId': str(customer['_id'])})
            })
        
        return jsonify({
            'customers': formatted_customers,
            'total': len(formatted_customers)
        })
    except Exception as e:
        print(f"❌ Error fetching customers: {str(e)}")
        return jsonify({'error': str(e)}), 500

# ✅ NEW: Monthly Sales & Revenue data from orders
@admin_bp.route('/monthly-data', methods=['GET'])
@admin_required
def get_monthly_data():
    """Get monthly sales and revenue data from orders"""
    try:
        now = datetime.now()
        
        # Get orders from last 12 months
        start_date = now - timedelta(days=365)
        
        # Fetch all paid orders
        orders = list(mongo.db.orders.find({
            'createdAt': {'$gte': start_date, '$lte': now},
            'paymentStatus': 'paid'
        }))
                
        # Initialize monthly data
        month_names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        
        # Group orders by month
        monthly_revenue = [0] * 12
        monthly_sales = [0] * 12
        
        for order in orders:
            if 'createdAt' in order:
                month_index = order['createdAt'].month - 1
                monthly_revenue[month_index] += order.get('totalAmount', 0)
                monthly_sales[month_index] += 1
        
        # Get current month index
        current_month = now.month - 1
        
        # Rotate data to show last 12 months starting from current month
        labels = []
        revenue = []
        sales = []
        
        for i in range(12):
            idx = (current_month - i) % 12
            labels.insert(0, month_names[idx])
            revenue.insert(0, float(monthly_revenue[idx]))
            sales.insert(0, monthly_sales[idx])
        
        return jsonify({
            'labels': labels,
            'revenue': revenue,
            'sales': sales
        }), 200
        
    except Exception as e:
        print(f"Error fetching monthly data: {e}")
        return jsonify({'error': 'Failed to fetch monthly data'}), 500

# ✅ NEW: Weekly Sales & Revenue data
@admin_bp.route('/weekly-data', methods=['GET'])
@admin_required
def get_weekly_data():
    """Get weekly sales and revenue data from orders"""
    try:
        now = datetime.now()
        start_date = now - timedelta(days=28)  # Last 4 weeks
        
        orders = list(mongo.db.orders.find({
            'createdAt': {'$gte': start_date, '$lte': now},
            'paymentStatus': 'paid'
        }))
        
        weekly_revenue = [0] * 4
        weekly_sales = [0] * 4
        week_labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4']
        
        for order in orders:
            if 'createdAt' in order:
                days_diff = (now - order['createdAt']).days
                week_index = min(3, days_diff // 7)
                weekly_revenue[week_index] += order.get('totalAmount', 0)
                weekly_sales[week_index] += 1
        
        # Reverse to show oldest first
        weekly_revenue.reverse()
        weekly_sales.reverse()
        
        return jsonify({
            'labels': week_labels,
            'revenue': [float(x) for x in weekly_revenue],
            'sales': weekly_sales
        }), 200
        
    except Exception as e:
        print(f"Error fetching weekly data: {e}")
        return jsonify({'error': 'Failed to fetch weekly data'}), 500

# ✅ NEW: Yearly Sales & Revenue data
@admin_bp.route('/yearly-data', methods=['GET'])
@admin_required
def get_yearly_data():
    """Get yearly sales and revenue data from orders"""
    try:
        now = datetime.now()
        start_date = now - timedelta(days=365 * 5)  # Last 5 years
        
        orders = list(mongo.db.orders.find({
            'createdAt': {'$gte': start_date, '$lte': now},
            'paymentStatus': 'paid'
        }))
        
        yearly_data = {}
        
        for order in orders:
            if 'createdAt' in order:
                year = order['createdAt'].year
                if year not in yearly_data:
                    yearly_data[year] = {'revenue': 0, 'sales': 0}
                yearly_data[year]['revenue'] += order.get('totalAmount', 0)
                yearly_data[year]['sales'] += 1
        
        # Sort years
        years = sorted(yearly_data.keys())
        labels = [str(year) for year in years]
        revenue = [float(yearly_data[year]['revenue']) for year in years]
        sales = [yearly_data[year]['sales'] for year in years]
        
        return jsonify({
            'labels': labels,
            'revenue': revenue,
            'sales': sales
        }), 200
        
    except Exception as e:
        print(f"Error fetching yearly data: {e}")
        return jsonify({'error': 'Failed to fetch yearly data'}), 500

@admin_bp.route('/chart-data', methods=['GET'])
@admin_required
def get_chart_data():
    """Get chart data for admin dashboard (week, month, year)"""
    try:
        range_type = request.args.get('range', 'month')
        
        if range_type == 'week':
            return get_weekly_data()
        elif range_type == 'year':
            return get_yearly_data()
        else:  # month
            return get_monthly_data()
        
    except Exception as e:
        print(f"Error fetching chart data: {e}")
        return jsonify({'error': 'Failed to fetch chart data'}), 500

@admin_bp.route('/reports/sales', methods=['GET'])
@admin_required
def get_sales_report():
    pipeline = [
        {'$match': {'paymentStatus': 'paid'}},
        {'$group': {
            '_id': {'$dateToString': {'format': '%Y-%m-%d', 'date': '$createdAt'}},
            'total': {'$sum': '$totalAmount'},
            'count': {'$sum': 1}
        }},
        {'$sort': {'_id': -1}},
        {'$limit': 30}
    ]
    daily = list(mongo.db.orders.aggregate(pipeline))
    
    pipeline_monthly = [
        {'$match': {'paymentStatus': 'paid'}},
        {'$group': {
            '_id': {'$dateToString': {'format': '%Y-%m', 'date': '$createdAt'}},
            'total': {'$sum': '$totalAmount'},
            'count': {'$sum': 1}
        }},
        {'$sort': {'_id': -1}},
        {'$limit': 12}
    ]
    monthly = list(mongo.db.orders.aggregate(pipeline_monthly))
    
    return jsonify({
        'daily': daily,
        'monthly': monthly
    })

@admin_bp.route('/reports/top-products', methods=['GET'])
@admin_required
def get_top_products():
    pipeline = [
        {'$unwind': '$items'},
        {'$group': {
            '_id': '$items.productId',
            'totalSold': {'$sum': '$items.quantity'},
            'revenue': {'$sum': {'$multiply': ['$items.quantity', '$items.price']}}
        }},
        {'$sort': {'totalSold': -1}},
        {'$limit': 10}
    ]
    top_products = list(mongo.db.orders.aggregate(pipeline))
    
    for product in top_products:
        prod = mongo.db.products.find_one({'_id': product['_id']})
        if prod:
            product['name'] = prod.get('name', 'Unknown')
            product['price'] = prod.get('price', 0)
    
    return jsonify(top_products)