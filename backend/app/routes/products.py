# backend/routes/products.py
from flask import Blueprint, request, jsonify, make_response
from flask_jwt_extended import jwt_required, get_jwt_identity  # ← ADD THIS
from app.models.product import Product
from app.middleware.auth import admin_required  # ← Only admin_required here
from app.config.database import mongo
from bson import ObjectId
import json

products_bp = Blueprint('products', __name__, url_prefix='/api/products')

# ✅ Handle OPTIONS for the main route
@products_bp.route('', methods=['OPTIONS'])  # Note: no trailing slash
@products_bp.route('/', methods=['OPTIONS'])  # Also handle with slash
def handle_options():
    response = make_response()
    response.headers.add("Access-Control-Allow-Origin", "*")
    response.headers.add('Access-Control-Allow-Headers', "Content-Type,Authorization")
    response.headers.add('Access-Control-Allow-Methods', "GET,POST,PUT,DELETE,OPTIONS")
    return response, 200

@products_bp.route('', methods=['GET'])  # No trailing slash
@products_bp.route('/', methods=['GET'])  # With trailing slash
def get_products():
    try:
        category = request.args.get('category')
        featured = request.args.get('featured')
        is_new = request.args.get('new')
        is_bestseller = request.args.get('bestseller')
        sort_by = request.args.get('sort')
        limit = request.args.get('limit')
        search = request.args.get('search')
        min_price = request.args.get('min_price')
        max_price = request.args.get('max_price')
        
        query = {}
        if category and category != 'all':
            query['category'] = category
        if featured:
            query['featured'] = featured.lower() == 'true'
        if is_new:
            query['isNew'] = is_new.lower() == 'true'
        if is_bestseller:
            query['isBestseller'] = is_bestseller.lower() == 'true'
        
        if search:
            products = Product.search_products(search, category, min_price, max_price)
            for product in products:
                product['_id'] = str(product['_id'])
            return jsonify(products)
        
        sort = None
        if sort_by:
            if sort_by == 'low_to_high':
                sort = [('price', 1)]
            elif sort_by == 'high_to_low':
                sort = [('price', -1)]
            elif sort_by == 'newest':
                sort = [('createdAt', -1)]
            elif sort_by == 'popular':
                sort = [('rating', -1)]
        
        if limit:
            products = Product.get_all_products(query, sort, int(limit))
        else:
            products = Product.get_all_products(query, sort)
        
        for product in products:
            product['_id'] = str(product['_id'])
        
        return jsonify(products)
    except Exception as e:
        print(f"Error in get_products: {str(e)}")
        return jsonify({'error': str(e), 'products': []}), 500

@products_bp.route('/<product_id>', methods=['GET'])
def get_product(product_id):
    try:
        from app.config.database import mongo
        from bson import ObjectId
        
        print(f"🔍 Looking for product with ID: {product_id}")
        
        # ✅ Try multiple ways to find the product
        product = None
        
        # Method 1: Try as string directly
        product = mongo.db.products.find_one({'_id': product_id})
        if product:
            print(f"✅ Found product as string: {product.get('name')}")
        
        # Method 2: Try as ObjectId
        if not product:
            try:
                product = mongo.db.products.find_one({'_id': ObjectId(product_id)})
                if product:
                    print(f"✅ Found product as ObjectId: {product.get('name')}")
            except Exception as e:
                print(f"ObjectId conversion error: {e}")
        
        # Method 3: Try finding by matching string conversion
        if not product:
            all_products = list(mongo.db.products.find({}, {"_id": 1, "name": 1}))
            for p in all_products:
                if str(p['_id']) == str(product_id):
                    product = p
                    print(f"✅ Found product by matching string: {product.get('name')}")
                    break
        
        if not product:
            print(f"❌ Product not found for ID: {product_id}")
            return jsonify({'error': f'Product not found: {product_id}'}), 404
        
        # ✅ Convert ObjectId to string
        product['_id'] = str(product['_id'])
        
        # Convert any nested ObjectIds in reviews
        if 'reviews' in product:
            for review in product.get('reviews', []):
                if 'userId' in review and isinstance(review['userId'], ObjectId):
                    review['userId'] = str(review['userId'])
                if 'createdAt' in review and hasattr(review['createdAt'], 'isoformat'):
                    review['createdAt'] = review['createdAt'].isoformat()
        
        return jsonify(product), 200
    except Exception as e:
        print(f"❌ Get product error: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@products_bp.route('', methods=['POST'])  # No trailing slash
@products_bp.route('/', methods=['POST'])  # With trailing slash
@admin_required
def create_product():
    try:
        data = request.json
        required_fields = ['name', 'category', 'price']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        product_id = Product.create_product(data)
        return jsonify({
            'message': 'Product created successfully',
            'productId': product_id
        }), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/<product_id>', methods=['PUT'])
@admin_required
def update_product(product_id):
    try:
        data = request.json
        data.pop('_id', None)
        Product.update_product(product_id, data)
        return jsonify({'message': 'Product updated successfully'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@products_bp.route('/<product_id>', methods=['DELETE'])
@admin_required
def delete_product(product_id):
    try:
        Product.delete_product(product_id)
        return jsonify({'message': 'Product deleted successfully'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# backend/app/routes/products.py - Add this endpoint

@products_bp.route('/<product_id>/review', methods=['POST'])
@jwt_required()
def add_review(product_id):
    try:
        from app.config.database import mongo
        from bson import ObjectId
        from datetime import datetime
        import uuid
        
        user_id = get_jwt_identity()
        user_id_obj = ObjectId(user_id) if isinstance(user_id, str) else user_id
        
        data = request.json
        rating = data.get('rating')
        comment = data.get('comment')
        
        if not rating or not comment:
            return jsonify({'error': 'Rating and comment are required'}), 400
        
        if rating < 1 or rating > 5:
            return jsonify({'error': 'Rating must be between 1 and 5'}), 400
        
        # Check if product exists
        product = mongo.db.products.find_one({'_id': ObjectId(product_id)})
        if not product:
            return jsonify({'error': 'Product not found'}), 404
        
        # Get user details
        user = mongo.db.users.find_one({'_id': user_id_obj})
        
        # ✅ FIX: Convert userId to string before storing in review
        review = {
            '_id': str(uuid.uuid4()),
            'userId': str(user_id_obj),  # ✅ Convert to string
            'userName': user.get('fullName', 'User') if user else 'User',
            'rating': rating,
            'comment': comment,
            'createdAt': datetime.utcnow().isoformat(),
        }
        
        # Add review to product
        mongo.db.products.update_one(
            {'_id': ObjectId(product_id)},
            {'$push': {'reviews': review}}
        )
        
        # ✅ Update product rating
        updated_product = mongo.db.products.find_one({'_id': ObjectId(product_id)})
        all_reviews = updated_product.get('reviews', [])
        if all_reviews:
            avg_rating = sum(r.get('rating', 0) for r in all_reviews) / len(all_reviews)
            mongo.db.products.update_one(
                {'_id': ObjectId(product_id)},
                {'$set': {'rating': round(avg_rating, 1)}}
            )
        
        # ✅ Return review with string userId
        return jsonify({
            'success': True,
            'message': 'Review submitted successfully',
            'review': {
                '_id': review['_id'],
                'userId': review['userId'],  # ✅ Already string
                'userName': review['userName'],
                'rating': review['rating'],
                'comment': review['comment'],
                'createdAt': review['createdAt']
            }
        }), 201
        
    except Exception as e:
        print(f"❌ Error adding review: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@products_bp.route('/<product_id>/reviews', methods=['GET'])
def get_reviews(product_id):
    try:
        from app.config.database import mongo
        from bson import ObjectId
        
        product = mongo.db.products.find_one({'_id': ObjectId(product_id)})
        if not product:
            return jsonify({'error': 'Product not found'}), 404
        
        reviews = product.get('reviews', [])
        
        # Format each review properly
        formatted_reviews = []
        for review in reviews:
            # Ensure createdAt is properly formatted
            if 'createdAt' in review and review['createdAt']:
                # If it's a datetime object, convert to string
                if hasattr(review['createdAt'], 'isoformat'):
                    review['createdAt'] = review['createdAt'].isoformat()
                # If it's already a string, keep it
            else:
                # If missing, use current time
                review['createdAt'] = datetime.utcnow().isoformat()
            
            # Convert ObjectId to string
            if 'userId' in review and isinstance(review['userId'], ObjectId):
                review['userId'] = str(review['userId'])
            
            formatted_reviews.append(review)
        
        return jsonify(formatted_reviews), 200
        
    except Exception as e:
        print(f"❌ Error fetching reviews: {str(e)}")
        return jsonify({'error': str(e)}), 500

# ✅ Get all reviews for admin - COMPLETE FIX
@products_bp.route('/admin/reviews', methods=['GET'])
@admin_required
def get_all_reviews():
    try:
        from app.config.database import mongo
        from bson import ObjectId
        from datetime import datetime
        
        # Get all products with reviews
        products = mongo.db.products.find(
            {'reviews': {'$exists': True, '$ne': []}},
            {'name': 1, 'category': 1, 'reviews': 1, 'images': 1}
        )
        
        all_reviews = []
        for product in products:
            product_id = str(product['_id'])
            product_name = product.get('name', 'Unknown Product')
            product_image = product.get('images', [''])[0] if product.get('images') else ''
            
            for review in product.get('reviews', []):
                # Convert ObjectId to string
                user_id = review.get('userId')
                if isinstance(user_id, ObjectId):
                    user_id = str(user_id)
                
                # Get user details
                user = None
                if user_id:
                    try:
                        user = mongo.db.users.find_one({'_id': ObjectId(user_id)})
                    except:
                        pass
                
                # ✅ FIX: Properly handle createdAt date
                created_at = review.get('createdAt')
                if created_at:
                    # If it's a datetime object from MongoDB
                    if isinstance(created_at, datetime):
                        created_at = created_at.isoformat()
                    # If it's already a string, keep it
                    elif isinstance(created_at, str):
                        created_at = created_at
                    # If it's something else, convert to string
                    else:
                        created_at = str(created_at)
                else:
                    # If no createdAt, use current time
                    created_at = datetime.utcnow().isoformat()
                
                # Debug log to see what's coming from database
                print(f"📝 Review date: {review.get('createdAt')} -> {created_at}")
                
                all_reviews.append({
                    'id': str(review.get('_id', '')),
                    'productId': product_id,
                    'productName': product_name,
                    'productImage': product_image,
                    'userId': user_id,
                    'userName': user.get('fullName', 'Unknown User') if user else 'Unknown User',
                    'userEmail': user.get('email', '') if user else '',
                    'rating': review.get('rating', 0),
                    'comment': review.get('comment', ''),
                    'createdAt': created_at,  # Now properly formatted as string
                })
        
        # Sort by date (newest first)
        all_reviews.sort(key=lambda x: x.get('createdAt', ''), reverse=True)
        
        return jsonify(all_reviews), 200
    except Exception as e:
        print(f"❌ Error fetching admin reviews: {str(e)}")
        return jsonify({'error': str(e), 'reviews': []}), 500
    try:
        from app.config.database import mongo
        from bson import ObjectId
        from datetime import datetime
        
        # Get all products with reviews
        products = mongo.db.products.find(
            {'reviews': {'$exists': True, '$ne': []}},
            {'name': 1, 'category': 1, 'reviews': 1, 'images': 1}
        )
        
        all_reviews = []
        for product in products:
            product_id = str(product['_id'])
            product_name = product.get('name', 'Unknown Product')
            product_image = product.get('images', [''])[0] if product.get('images') else ''
            
            for review in product.get('reviews', []):
                # Convert ObjectId to string
                user_id = review.get('userId')
                if isinstance(user_id, ObjectId):
                    user_id = str(user_id)
                
                # Get user details
                user = None
                if user_id:
                    try:
                        user = mongo.db.users.find_one({'_id': ObjectId(user_id)})
                    except:
                        pass
                
                # ✅ FIX: Properly format the createdAt date
                created_at = review.get('createdAt')
                if created_at:
                    # If it's a datetime object, convert to ISO string
                    if hasattr(created_at, 'isoformat'):
                        created_at = created_at.isoformat()
                else:
                    # If no createdAt, use current time
                    created_at = datetime.utcnow().isoformat()
                
                all_reviews.append({
                    'id': str(review.get('_id', '')),
                    'productId': product_id,
                    'productName': product_name,
                    'productImage': product_image,
                    'userId': user_id,
                    'userName': user.get('fullName', 'Unknown User') if user else 'Unknown User',
                    'userEmail': user.get('email', '') if user else '',
                    'rating': review.get('rating', 0),
                    'comment': review.get('comment', ''),
                    'createdAt': created_at,  # ✅ Now properly formatted
                })
        
        # Sort by date (newest first)
        all_reviews.sort(key=lambda x: x.get('createdAt', ''), reverse=True)
        
        return jsonify(all_reviews), 200
    except Exception as e:
        print(f"❌ Error fetching admin reviews: {str(e)}")
        return jsonify({'error': str(e), 'reviews': []}), 500
    try:
        from app.config.database import mongo
        
        # Get all products with reviews
        products = mongo.db.products.find(
            {'reviews': {'$exists': True, '$ne': []}},
            {'name': 1, 'category': 1, 'reviews': 1}
        )
        
        all_reviews = []
        for product in products:
            product_id = str(product['_id'])
            for review in product.get('reviews', []):
                review['productId'] = product_id
                review['productName'] = product.get('name', 'Unknown')
                all_reviews.append(review)
        
        # Sort by date (newest first)
        all_reviews.sort(key=lambda x: x.get('createdAt', ''), reverse=True)
        
        return jsonify(all_reviews), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500