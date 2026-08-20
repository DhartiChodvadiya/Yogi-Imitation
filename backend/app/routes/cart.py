from flask import Blueprint, request, jsonify
from flask_jwt_extended import get_jwt_identity, jwt_required
from app.config.database import mongo
from bson import ObjectId
from datetime import datetime

cart_bp = Blueprint('cart', __name__, url_prefix='/api/cart')

@cart_bp.route('/', methods=['GET'])
@jwt_required()
def get_cart():
    try:
        user_id = get_jwt_identity()
        if isinstance(user_id, str):
            user_id = ObjectId(user_id)
        
        cart = mongo.db.carts.find_one({'userId': user_id})
        if not cart:
            return jsonify({'items': [], 'total': 0}), 200
        
        # ✅ Fetch full product details for each cart item
        items = []
        total = 0
        for item in cart.get('items', []):
            product = mongo.db.products.find_one({'_id': ObjectId(item['productId'])})
            if product:
                product_data = {
                    'productId': str(product['_id']),
                    'name': product.get('name', 'Product'),
                    'price': product.get('price', 0),
                    'image': product.get('images', [''])[0] if product.get('images') else '',
                    'category': product.get('category', ''),
                    'discount': product.get('discount', 0),
                    'quantity': item.get('quantity', 1)
                }
                items.append(product_data)
                total += product_data['price'] * product_data['quantity']
        
        return jsonify({'items': items, 'total': total}), 200
        
    except Exception as e:
        print(f"Error in get_cart: {e}")
        return jsonify({'items': [], 'total': 0}), 200

@cart_bp.route('/add', methods=['POST'])
@jwt_required()
def add_to_cart():
    try:
        user_id = get_jwt_identity()
        data = request.json
        product_id = data.get('productId')
        quantity = int(data.get('quantity', 1))
        
        if not product_id:
            return jsonify({'error': 'Product ID required'}), 400
        
        if isinstance(user_id, str):
            user_id = ObjectId(user_id)
        
        # Check if product exists
        product = mongo.db.products.find_one({'_id': ObjectId(product_id)})
        if not product:
            return jsonify({'error': 'Product not found'}), 404
        
        cart = mongo.db.carts.find_one({'userId': user_id})
        
        if not cart:
            cart = {
                'userId': user_id,
                'items': [],
                'createdAt': datetime.utcnow()
            }
        
        # Check if product already in cart
        found = False
        for item in cart['items']:
            if item['productId'] == product_id:
                item['quantity'] += quantity
                found = True
                break
        
        if not found:
            cart['items'].append({
                'productId': product_id,
                'quantity': quantity
            })
        
        if '_id' in cart:
            mongo.db.carts.update_one(
                {'_id': cart['_id']},
                {'$set': {'items': cart['items']}}
            )
        else:
            mongo.db.carts.insert_one(cart)
        
        return jsonify({'message': 'Added to cart'}), 200
        
    except Exception as e:
        print(f"Error in add_to_cart: {e}")
        return jsonify({'error': str(e)}), 500

@cart_bp.route('/update', methods=['PUT'])
@jwt_required()
def update_cart():
    try:
        user_id = get_jwt_identity()
        data = request.json
        product_id = data.get('productId')
        quantity = int(data.get('quantity', 0))
        
        if not product_id:
            return jsonify({'error': 'Product ID required'}), 400
        
        if quantity < 1:
            return jsonify({'error': 'Quantity must be at least 1'}), 400
        
        if isinstance(user_id, str):
            user_id = ObjectId(user_id)
        
        cart = mongo.db.carts.find_one({'userId': user_id})
        if not cart:
            return jsonify({'error': 'Cart not found'}), 404
        
        for item in cart['items']:
            if item['productId'] == product_id:
                item['quantity'] = quantity
                break
        
        mongo.db.carts.update_one(
            {'_id': cart['_id']},
            {'$set': {'items': cart['items']}}
        )
        
        return jsonify({'message': 'Cart updated'}), 200
        
    except Exception as e:
        print(f"Error in update_cart: {e}")
        return jsonify({'error': str(e)}), 500

@cart_bp.route('/remove/<product_id>', methods=['DELETE'])
@jwt_required()
def remove_from_cart(product_id):
    try:
        user_id = get_jwt_identity()
        
        if isinstance(user_id, str):
            user_id = ObjectId(user_id)
        
        cart = mongo.db.carts.find_one({'userId': user_id})
        if not cart:
            return jsonify({'error': 'Cart not found'}), 404
        
        cart['items'] = [item for item in cart['items'] if item['productId'] != product_id]
        
        mongo.db.carts.update_one(
            {'_id': cart['_id']},
            {'$set': {'items': cart['items']}}
        )
        
        return jsonify({'message': 'Removed from cart'}), 200
        
    except Exception as e:
        print(f"Error in remove_from_cart: {e}")
        return jsonify({'error': str(e)}), 500

@cart_bp.route('/clear', methods=['DELETE'])
@jwt_required()
def clear_cart():
    try:
        user_id = get_jwt_identity()
        
        if isinstance(user_id, str):
            user_id = ObjectId(user_id)
        
        cart = mongo.db.carts.find_one({'userId': user_id})
        if not cart:
            return jsonify({'message': 'Cart already empty'}), 200
        
        mongo.db.carts.update_one(
            {'_id': cart['_id']},
            {'$set': {'items': []}}
        )
        
        return jsonify({'message': 'Cart cleared'}), 200
        
    except Exception as e:
        print(f"Error in clear_cart: {e}")
        return jsonify({'error': str(e)}), 500