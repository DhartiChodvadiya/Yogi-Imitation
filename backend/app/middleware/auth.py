# backend/app/middleware/auth.py

from flask_jwt_extended import verify_jwt_in_request, get_jwt_identity
from functools import wraps
from flask import jsonify, request, make_response
from app.config.database import mongo
from bson import ObjectId

def jwt_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        if request.method == 'OPTIONS':
            response = make_response()
            response.headers.add("Access-Control-Allow-Origin", "*")
            response.headers.add('Access-Control-Allow-Headers', "Content-Type,Authorization")
            response.headers.add('Access-Control-Allow-Methods', "GET,POST,PUT,DELETE,OPTIONS")
            return response, 200
        try:
            verify_jwt_in_request()
            return fn(*args, **kwargs)
        except Exception as e:
            return jsonify({'error': str(e)}), 401
    return wrapper

def admin_required(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        if request.method == 'OPTIONS':
            response = make_response()
            response.headers.add("Access-Control-Allow-Origin", "*")
            response.headers.add('Access-Control-Allow-Headers', "Content-Type,Authorization")
            response.headers.add('Access-Control-Allow-Methods', "GET,POST,PUT,DELETE,OPTIONS")
            return response, 200
        try:
            verify_jwt_in_request()
            user_id = get_jwt_identity()
            
            # ✅ Check in users collection first (where admin user is stored)
            user = mongo.db.users.find_one({'_id': ObjectId(user_id)})
            
            # ✅ If not in users, check in admins collection
            if not user:
                user = mongo.db.admins.find_one({'_id': ObjectId(user_id)})
            
            if not user:
                print(f"❌ Admin check: User not found in any collection")
                return jsonify({'error': 'User not found'}), 404
            
            if user.get('role') != 'admin':
                print(f"❌ Admin check: User role is {user.get('role')}, not admin")
                return jsonify({'error': 'Admin access required'}), 403
            
            print(f"✅ Admin check: {user.get('email')} is admin")
            return fn(*args, **kwargs)
            
        except Exception as e:
            print(f"❌ Admin check error: {str(e)}")
            return jsonify({'error': str(e)}), 401
    return wrapper