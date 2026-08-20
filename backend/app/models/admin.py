from datetime import datetime
from flask_bcrypt import Bcrypt
from bson import ObjectId
from app import bcrypt
from app.config.database import mongo

class Admin:
    @staticmethod
    def create_admin(data):
        hashed_password = bcrypt.generate_password_hash(data['password']).decode('utf-8')
        
        admin = {
            'fullName': data['fullName'],
            'email': data['email'].lower(),
            'phone': data.get('phone', ''),
            'password': hashed_password,
            'addresses': data.get('addresses', []),
            'role': 'admin',
            'createdAt': datetime.utcnow(),
            'updatedAt': datetime.utcnow()
        }
        
        result = mongo.db.admins.insert_one(admin)
        return str(result.inserted_id)
    
    @staticmethod
    def find_by_email(email):
        return mongo.db.admins.find_one({'email': email.lower()})
    
    @staticmethod
    def find_by_id(admin_id):
        return mongo.db.admins.find_one({'_id': ObjectId(admin_id)})
    
    @staticmethod
    def get_all_admins():
        return list(mongo.db.admins.find())
    
    @staticmethod
    def get_admin_count():
        return mongo.db.admins.count_documents({})