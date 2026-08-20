from app.config.database import mongo
from app import create_app
import os
from dotenv import load_dotenv

load_dotenv()

print("=" * 60)
print("🔍 DATABASE CHECK")
print("=" * 60)

print(f"📌 MONGO_URI: {os.getenv('MONGO_URI')}")

app = create_app()

with app.app_context():
    print(f"📌 Connected to database: {mongo.db.name}")
    
    # ✅ List all collections
    collections = mongo.db.list_collection_names()
    print(f"📁 Collections found: {collections}")
    
    # ✅ Check if 'products' exists
    if 'products' in collections:
        count = mongo.db.products.count_documents({})
        print(f"📦 'products' collection has {count} documents")
        
        # Get first product
        first = mongo.db.products.find_one()
        if first:
            print(f"📝 First product: {first.get('name', 'No name')}")
        else:
            print("⚠️ 'products' collection is empty!")
    else:
        print("❌ 'products' collection NOT FOUND!")
    
    # ✅ Check if collection is named 'product' (singular)
    if 'product' in collections:
        count = mongo.db.product.count_documents({})
        print(f"📦 'product' collection has {count} documents")
    else:
        print("❌ 'product' collection NOT FOUND!")