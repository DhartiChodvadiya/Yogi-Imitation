from datetime import datetime
from flask_bcrypt import Bcrypt
from bson import ObjectId
from app import bcrypt
from app.config.database import mongo

class User:
    @staticmethod
    def create_user(data):
        hashed_password = bcrypt.generate_password_hash(data['password']).decode('utf-8')
        
        user = {
            'fullName': data['fullName'],
            'email': data['email'].lower(),
            'phone': data.get('phone', ''),
            'password': hashed_password,
            'addresses': data.get('addresses', []),
            'role': data.get('role', 'user'),
            'createdAt': datetime.utcnow(),
            'updatedAt': datetime.utcnow()
        }
        
        result = mongo.db.users.insert_one(user)
        return str(result.inserted_id)
    
    @staticmethod
    def find_by_email(email):
        return mongo.db.users.find_one({'email': email.lower()})
    
    @staticmethod
    def find_by_id(user_id):
        return mongo.db.users.find_one({'_id': ObjectId(user_id)})
    
    @staticmethod
    def update_user(user_id, data):
        data['updatedAt'] = datetime.utcnow()
        result = mongo.db.users.update_one(
            {'_id': ObjectId(user_id)},
            {'$set': data}
        )
        return result.modified_count > 0
    
    @staticmethod
    def get_all_users():
        return list(mongo.db.users.find())
    
    @staticmethod
    def get_user_count():
    # Count only regular users (not admins)
        return mongo.db.users.count_documents({})
    
    @staticmethod
    def get_admin_count():
        return mongo.db.users.count_documents({'role': 'admin'})