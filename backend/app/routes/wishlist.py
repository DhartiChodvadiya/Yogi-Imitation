from flask import Blueprint, request, jsonify, current_app
from app.config.database import mongo
from bson import ObjectId
from datetime import datetime
import jwt
import traceback

wishlist_bp = Blueprint('wishlist', __name__, url_prefix='/api/wishlist')

# ✅ Test endpoint
@wishlist_bp.route('/test', methods=['GET'])
def test_wishlist():
    return jsonify({
        'message': 'Wishlist API is working!',
        'status': 'success',
        'timestamp': datetime.utcnow().isoformat()
    }), 200

# ✅ GET wishlist - FIXED ObjectId serialization
@wishlist_bp.route('', methods=['GET'])
def get_wishlist():
    try:
        auth_header = request.headers.get('Authorization')
        
        if not auth_header:
            return jsonify({'items': []}), 200
        
        token = auth_header.replace('Bearer ', '')
        
        try:
            secret_key = current_app.config['JWT_SECRET_KEY']
            decoded = jwt.decode(token, secret_key, algorithms=['HS256'])
            user_id = decoded.get('sub')
        except:
            return jsonify({'items': []}), 200
        
        if not user_id:
            return jsonify({'items': []}), 200
        
        if isinstance(user_id, str):
            user_id = ObjectId(user_id)
        
        wishlist = mongo.db.wishlists.find_one({'userId': user_id})
        
        if not wishlist:
            return jsonify({'items': []}), 200
        
        # ✅ Convert ObjectId to string for response
        wishlist['_id'] = str(wishlist['_id'])
        wishlist['userId'] = str(wishlist['userId'])
        
        # ✅ Fetch full product details for each wishlist item
        items = []
        for product_id in wishlist.get('items', []):
            try:
                # Find product by ID
                product = mongo.db.products.find_one({'_id': ObjectId(product_id)})
                if product:
                    # ✅ Convert all ObjectIds to strings
                    product['_id'] = str(product['_id'])
                    items.append(product)
            except Exception as e:
                print(f"Error fetching product {product_id}: {e}")
                continue
        
        return jsonify({'items': items}), 200
        
    except Exception as e:
        print(f"Error in get_wishlist: {e}")
        return jsonify({'items': []}), 200

# ✅ Add to wishlist
@wishlist_bp.route('/add', methods=['POST'])
def add_to_wishlist():
    try:
        auth_header = request.headers.get('Authorization')
        
        if not auth_header:
            return jsonify({'error': 'No token'}), 401
        
        token = auth_header.replace('Bearer ', '')
        
        try:
            secret_key = current_app.config['JWT_SECRET_KEY']
            decoded = jwt.decode(token, secret_key, algorithms=['HS256'])
            user_id = decoded.get('sub')
        except:
            return jsonify({'error': 'Invalid token'}), 401
        
        if not user_id:
            return jsonify({'error': 'Invalid user'}), 401
        
        data = request.json
        product_id = data.get('productId')
        
        if not product_id:
            return jsonify({'error': 'Product ID required'}), 400
        
        if isinstance(user_id, str):
            user_id = ObjectId(user_id)
        
        # Check if product exists
        product = mongo.db.products.find_one({'_id': ObjectId(product_id)})
        if not product:
            return jsonify({'error': 'Product not found'}), 404
        
        wishlist = mongo.db.wishlists.find_one({'userId': user_id})
        if not wishlist:
            wishlist = {
                'userId': user_id,
                'items': [],
                'createdAt': datetime.utcnow()
            }
        
        if product_id not in wishlist['items']:
            wishlist['items'].append(product_id)
        
        if '_id' in wishlist:
            mongo.db.wishlists.update_one(
                {'_id': wishlist['_id']},
                {'$set': {'items': wishlist['items']}}
            )
        else:
            mongo.db.wishlists.insert_one(wishlist)
        
        return jsonify({
            'message': 'Added to wishlist',
            'items': wishlist['items']
        }), 200
        
    except Exception as e:
        print(f"Error in add_to_wishlist: {e}")
        return jsonify({'error': str(e)}), 500

# ✅ Remove from wishlist
@wishlist_bp.route('/remove', methods=['POST'])
def remove_from_wishlist():
    try:
        auth_header = request.headers.get('Authorization')
        
        if not auth_header:
            return jsonify({'error': 'No token'}), 401
        
        token = auth_header.replace('Bearer ', '')
        
        try:
            secret_key = current_app.config['JWT_SECRET_KEY']
            decoded = jwt.decode(token, secret_key, algorithms=['HS256'])
            user_id = decoded.get('sub')
        except:
            return jsonify({'error': 'Invalid token'}), 401
        
        if not user_id:
            return jsonify({'error': 'Invalid user'}), 401
        
        data = request.json
        product_id = data.get('productId')
        
        if not product_id:
            return jsonify({'error': 'Product ID required'}), 400
        
        if isinstance(user_id, str):
            user_id = ObjectId(user_id)
        
        wishlist = mongo.db.wishlists.find_one({'userId': user_id})
        if not wishlist:
            return jsonify({'error': 'Wishlist not found'}), 404
        
        wishlist['items'] = [item for item in wishlist['items'] if item != product_id]
        mongo.db.wishlists.update_one(
            {'_id': wishlist['_id']},
            {'$set': {'items': wishlist['items']}}
        )
        
        return jsonify({
            'message': 'Removed from wishlist',
            'items': wishlist['items']
        }), 200
        
    except Exception as e:
        print(f"Error in remove_from_wishlist: {e}")
        return jsonify({'error': str(e)}), 500