from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, get_jwt_identity
from app.models.user import User
from app.models.admin import Admin
from app.middleware.auth import jwt_required
from app.config.database import mongo
from bson import ObjectId
import datetime
from flask_bcrypt import check_password_hash

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    
    print(f"🔍 Login attempt: {data.get('email')}")
    
    if not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Email and password required'}), 400
    
    # First check in admins collection
    admin = Admin.find_by_email(data['email'])
    
    if admin:
        print(f"👤 Admin found: {admin.get('email')}")
        # Check password
        if check_password_hash(admin['password'], data['password']):
            access_token = create_access_token(
                identity=str(admin['_id']),
                expires_delta=datetime.timedelta(days=7)
            )
            admin['_id'] = str(admin['_id'])
            del admin['password']
            print(f"✅ Admin login successful!")
            return jsonify({
                'token': access_token,
                'user': admin
            }), 200
        else:
            print(f"❌ Admin password incorrect!")
            return jsonify({'error': 'Invalid credentials'}), 401
    
    # If not admin, check in users collection (regular users)
    user = User.find_by_email(data['email'])
    
    if user:
        print(f"👤 User found: {user.get('email')}")
        if check_password_hash(user['password'], data['password']):
            access_token = create_access_token(
                identity=str(user['_id']),
                expires_delta=datetime.timedelta(days=7)
            )
            user['_id'] = str(user['_id'])
            del user['password']
            print(f"✅ User login successful!")
            return jsonify({
                'token': access_token,
                'user': user
            }), 200
        else:
            print(f"❌ User password incorrect!")
            return jsonify({'error': 'Invalid credentials'}), 401
    
    print(f"❌ User not found in either collection!")
    return jsonify({'error': 'Invalid credentials'}), 401
    
@auth_bp.route('/profile', methods=['GET'])
@jwt_required
def get_profile():
    user_id = get_jwt_identity()
    user = User.find_by_id(ObjectId(user_id))
    
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    user['_id'] = str(user['_id'])
    del user['password']
    
    return jsonify(user)

# ✅ ADD THIS - UPDATE PROFILE ROUTE (without bio)
@auth_bp.route('/profile', methods=['PUT'])
@jwt_required
def update_profile():
    try:
        user_id = get_jwt_identity()
        
        # Get user
        user = User.find_by_id(ObjectId(user_id))
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        data = request.json
        
        # Fields that can be updated (NO BIO)
        update_fields = {}
        
        if 'fullName' in data:
            update_fields['fullName'] = data['fullName']
        if 'phone' in data:
            update_fields['phone'] = data['phone']
        if 'address' in data:
            update_fields['address'] = data['address']
        if 'city' in data:
            update_fields['city'] = data['city']
        if 'state' in data:
            update_fields['state'] = data['state']
        if 'zipcode' in data:
            update_fields['zipcode'] = data['zipcode']
        
        # Always update updatedAt
        update_fields['updatedAt'] = datetime.datetime.utcnow()
        
        if not update_fields:
            return jsonify({'error': 'No fields to update'}), 400
        
        # Update user
        result = mongo.db.users.update_one(
            {'_id': ObjectId(user_id)},
            {'$set': update_fields}
        )
        
        if result.modified_count == 0:
            return jsonify({'error': 'No changes made'}), 400
        
        # Get updated user
        updated_user = mongo.db.users.find_one({'_id': ObjectId(user_id)})
        updated_user['_id'] = str(updated_user['_id'])
        if 'password' in updated_user:
            del updated_user['password']
        
        return jsonify(updated_user), 200
        
    except Exception as e:
        print(f"❌ Update profile error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    
    required_fields = ['fullName', 'email', 'password']
    if not all(field in data for field in required_fields):
        return jsonify({'error': 'Missing required fields'}), 400
    
    if User.find_by_email(data['email']):
        return jsonify({'error': 'Email already registered'}), 400
    
    try:
        user_id = User.create_user(data)
        access_token = create_access_token(
            identity=user_id,
            expires_delta=datetime.timedelta(days=7)
        )
        
        user = User.find_by_id(user_id)
        user['_id'] = str(user['_id'])
        del user['password']
        
        return jsonify({
            'token': access_token,
            'user': user
        }), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500