# backend/app/routes/payment.py

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
import razorpay
import json
from bson import ObjectId
from app.config.database import mongo
from datetime import datetime
import os

payment_bp = Blueprint('payment', __name__, url_prefix='/api/payment')

# Initialize Razorpay client
razorpay_client = razorpay.Client(
    auth=(os.getenv('RAZORPAY_KEY_ID'), os.getenv('RAZORPAY_KEY_SECRET'))
)

@payment_bp.route('/create-order', methods=['POST'])
@jwt_required()
def create_payment_order():
    """Create a Razorpay payment order"""
    try:
        user_id = get_jwt_identity()
        data = request.json
        
        amount = data.get('amount')
        if not amount:
            return jsonify({'error': 'Amount is required'}), 400
        
        # Convert amount to paise (Razorpay expects amount in paise)
        amount_in_paise = int(float(amount) * 100)
        
        # Create Razorpay order
        razorpay_order = razorpay_client.order.create({
            'amount': amount_in_paise,
            'currency': 'INR',
            'payment_capture': 1,
            'receipt': f'order_{datetime.now().timestamp()}',
            'notes': {
                'user_id': str(user_id)
            }
        })
        
        # Save order in database
        order_data = {
            'userId': ObjectId(user_id),
            'razorpay_order_id': razorpay_order['id'],
            'amount': amount,
            'currency': 'INR',
            'status': 'created',
            'items': data.get('items', []),
            'shippingAddress': data.get('shippingAddress', {}),
            'paymentMethod': 'razorpay',
            'createdAt': datetime.utcnow(),
            'updatedAt': datetime.utcnow()
        }
        
        result = mongo.db.payment_orders.insert_one(order_data)
        
        return jsonify({
            'razorpay_order_id': razorpay_order['id'],
            'amount': amount,
            'currency': 'INR',
            'key': os.getenv('RAZORPAY_KEY_ID'),
            'order_id': str(result.inserted_id)
        }), 201
        
    except Exception as e:
        print(f"Payment order creation error: {e}")
        return jsonify({'error': str(e)}), 500

@payment_bp.route('/verify', methods=['POST'])
def verify_payment():
    """Verify Razorpay payment signature"""
    try:
        from app.utils.email import send_order_receipt_email
        
        data = request.json
        
        razorpay_order_id = data.get('razorpay_order_id')
        razorpay_payment_id = data.get('razorpay_payment_id')
        razorpay_signature = data.get('razorpay_signature')
        
        # Verify signature
        params_dict = {
            'razorpay_order_id': razorpay_order_id,
            'razorpay_payment_id': razorpay_payment_id,
            'razorpay_signature': razorpay_signature
        }
        
        try:
            razorpay_client.utility.verify_payment_signature(params_dict)
        except razorpay.errors.SignatureVerificationError:
            return jsonify({'error': 'Invalid payment signature'}), 400
        
        # Update payment order status
        payment_order = mongo.db.payment_orders.find_one({'razorpay_order_id': razorpay_order_id})
        
        if payment_order:
            # ✅ Get user details for email
            user = mongo.db.users.find_one({'_id': payment_order['userId']})
            
            # ✅ DECREASE STOCK - UPDATED VERSION
            print("🔄 DECREASING STOCK FOR PAYMENT ORDER...")
            for item in payment_order.get('items', []):
                product_id = item.get('productId')
                quantity = item.get('quantity', 1)
                
                print(f"🔍 Processing product ID: {product_id}")
                print(f"🔍 Product ID type: {type(product_id)}")
                
                # ✅ First, check what products exist in the database
                all_products = list(mongo.db.products.find({}, {"_id": 1, "name": 1, "stock": 1}))
                print(f"📚 All product IDs in DB: {[str(p['_id']) for p in all_products]}")
                
                # ✅ Try to find product - try multiple ways
                product = None
                
                # Method 1: Try as string (most common)
                product = mongo.db.products.find_one({"_id": product_id})
                if product:
                    print(f"✅ Found product as string: {product.get('name')}")
                else:
                    print(f"❌ Not found as string")
                
                # Method 2: Try as ObjectId
                if not product:
                    try:
                        product = mongo.db.products.find_one({"_id": ObjectId(product_id)})
                        if product:
                            print(f"✅ Found product as ObjectId: {product.get('name')}")
                    except Exception as e:
                        print(f"❌ ObjectId error: {e}")
                
                # Method 3: Try using the ID from the products list
                if not product:
                    for p in all_products:
                        if str(p['_id']) == str(product_id):
                            product = p
                            print(f"✅ Found product by matching string: {product.get('name')}")
                            break
                
                if product:
                    current_stock = product.get("stock", 0)
                    print(f"📦 Product: {product.get('name')}, Current Stock: {current_stock}")
                    
                    if current_stock < quantity:
                        return jsonify({
                            "error": f"Insufficient stock for {product.get('name', 'Product')}. Available: {current_stock}"
                        }), 400
                    
                    new_stock = current_stock - quantity
                    print(f"📊 New Stock: {new_stock}")
                    
                    # ✅ Use the exact ID from the product object
                    product_id_to_use = product['_id']
                    print(f"🔑 Using product ID: {product_id_to_use}")
                    
                    result = mongo.db.products.update_one(
                        {"_id": product_id_to_use},
                        {"$set": {"stock": new_stock, "updatedAt": datetime.utcnow()}}
                    )
                    
                    print(f"✅ Stock update result: {result.modified_count} documents modified")
                    
                    # ✅ Verify the update
                    verify_product = mongo.db.products.find_one({"_id": product_id_to_use})
                    print(f"✅ Verified stock: {verify_product.get('stock') if verify_product else 'Not found'}")
                else:
                    print(f"❌ Product NOT FOUND for ID: {product_id}")
            
            
            # Create actual order
            order_data = {
                'userId': payment_order['userId'],
                'userName': user.get('fullName', 'Unknown') if user else 'Unknown',
                'userEmail': user.get('email', 'Unknown') if user else 'Unknown',
                'items': payment_order['items'],
                'totalAmount': payment_order['amount'],
                'shippingAddress': payment_order['shippingAddress'],
                'paymentMethod': 'razorpay',
                'paymentStatus': 'paid',
                'paymentId': razorpay_payment_id,
                'razorpay_order_id': razorpay_order_id,
                'status': 'pending',
                'createdAt': datetime.utcnow(),
                'updatedAt': datetime.utcnow()
            }
            
            result = mongo.db.orders.insert_one(order_data)
            order_id = str(result.inserted_id)
            
            # ✅ Send order receipt email
            if user:
                order_data['_id'] = order_id
                send_order_receipt_email(order_data, user, order_id)
                print(f"✅ Order receipt email sent to {user.get('email')}")
            
            # Update payment order status
            mongo.db.payment_orders.update_one(
                {'_id': payment_order['_id']},
                {
                    '$set': {
                        'status': 'completed',
                        'paymentId': razorpay_payment_id,
                        'updatedAt': datetime.utcnow()
                    }
                }
            )
            
            # Clear user's cart
            mongo.db.carts.update_one(
                {'userId': payment_order['userId']},
                {'$set': {'items': [], 'total': 0}}
            )
        
        return jsonify({'success': True, 'message': 'Payment verified successfully'}), 200
        
    except Exception as e:
        print(f"Payment verification error: {e}")
        return jsonify({'error': str(e)}), 500

@payment_bp.route('/status/<razorpay_order_id>', methods=['GET'])
def get_payment_status(razorpay_order_id):
    """Get payment status"""
    try:
        payment_order = mongo.db.payment_orders.find_one({'razorpay_order_id': razorpay_order_id})
        if not payment_order:
            return jsonify({'error': 'Payment order not found'}), 404
        
        return jsonify({
            'status': payment_order.get('status', 'unknown'),
            'paymentId': payment_order.get('paymentId', None)
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500