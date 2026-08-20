from flask_pymongo import PyMongo
import os
from dotenv import load_dotenv

# Force load .env
load_dotenv()

mongo = PyMongo()

def init_db(app):
    # ✅ Get URI from .env
    mongo_uri = os.getenv("MONGO_URI")
    
    # ✅ If not found, use local (but show warning)
    if not mongo_uri:
        print("⚠️ MONGO_URI not found! Using localhost.")
        mongo_uri = "mongodb://localhost:27017/yogi_imitation"
    
    # ✅ FORCE PRINT the connection
    print("=" * 60)
    print(f"📌 CONNECTING TO: {mongo_uri}")
    print("=" * 60)
    
    app.config["MONGO_URI"] = mongo_uri
    mongo.init_app(app)
    
    with app.app_context():
        mongo.db.users.create_index("email", unique=True)
        mongo.db.products.create_index([("name", "text"), ("description", "text")])
        mongo.db.orders.create_index("userId")
        mongo.db.categories.create_index("name", unique=True)
    
    print("✅ MongoDB initialized successfully!")