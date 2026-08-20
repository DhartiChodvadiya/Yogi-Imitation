# backend/app/models/product.py

from datetime import datetime
from bson import ObjectId
from app.config.database import mongo

class Product:
    @staticmethod
    def create_product(data):
        product = {
            'name': data['name'],
            'category': data['category'],
            'price': float(data['price']),
            'discount': float(data.get('discount', 0)),
            'description': data.get('description', ''),
            'images': data.get('images', []),
            'stock': int(data.get('stock', 0)),
            'rating': 0,
            'reviews': [],
            'featured': data.get('featured', False),
            'isNew': data.get('isNew', False),
            'isBestseller': data.get('isBestseller', False),
            'createdAt': datetime.utcnow(),
            'updatedAt': datetime.utcnow()
        }
        
        result = mongo.db.products.insert_one(product)
        return str(result.inserted_id)
    
    @staticmethod
    def get_all_products(query={}, sort=None, limit=None):
        """Get all products and convert ObjectId to string"""
        cursor = mongo.db.products.find(query)
        if sort:
            cursor = cursor.sort(sort)
        if limit:
            cursor = cursor.limit(limit)
        
        products = list(cursor)
        
        # ✅ Convert ObjectId to string for each product
        for product in products:
            product['_id'] = str(product['_id'])
            # Handle category if it's an ObjectId
            if 'category' in product and isinstance(product['category'], ObjectId):
                product['category'] = str(product['category'])
            # Convert datetime to ISO string
            if 'createdAt' in product and product['createdAt']:
                if hasattr(product['createdAt'], 'isoformat'):
                    product['createdAt'] = product['createdAt'].isoformat()
            if 'updatedAt' in product and product['updatedAt']:
                if hasattr(product['updatedAt'], 'isoformat'):
                    product['updatedAt'] = product['updatedAt'].isoformat()
            # Handle nested ObjectIds in reviews
            if 'reviews' in product and product['reviews']:
                for review in product['reviews']:
                    if 'userId' in review and isinstance(review['userId'], ObjectId):
                        review['userId'] = str(review['userId'])
                    if 'createdAt' in review and review['createdAt']:
                        if hasattr(review['createdAt'], 'isoformat'):
                            review['createdAt'] = review['createdAt'].isoformat()
        
        return products
    
    @staticmethod
    def get_product_by_id(product_id):
        """Get product by ID and convert ObjectId to string"""
        product = mongo.db.products.find_one({'_id': ObjectId(product_id)})
        if product:
            product['_id'] = str(product['_id'])
            if 'category' in product and isinstance(product['category'], ObjectId):
                product['category'] = str(product['category'])
            if 'createdAt' in product and product['createdAt']:
                if hasattr(product['createdAt'], 'isoformat'):
                    product['createdAt'] = product['createdAt'].isoformat()
            if 'updatedAt' in product and product['updatedAt']:
                if hasattr(product['updatedAt'], 'isoformat'):
                    product['updatedAt'] = product['updatedAt'].isoformat()
            if 'reviews' in product and product['reviews']:
                for review in product['reviews']:
                    if 'userId' in review and isinstance(review['userId'], ObjectId):
                        review['userId'] = str(review['userId'])
                    if 'createdAt' in review and review['createdAt']:
                        if hasattr(review['createdAt'], 'isoformat'):
                            review['createdAt'] = review['createdAt'].isoformat()
        return product
    
    @staticmethod
    def update_product(product_id, data):
        data['updatedAt'] = datetime.utcnow()
        result = mongo.db.products.update_one(
            {'_id': ObjectId(product_id)},
            {'$set': data}
        )
        return result.modified_count > 0
    
    @staticmethod
    def delete_product(product_id):
        result = mongo.db.products.delete_one({'_id': ObjectId(product_id)})
        return result.deleted_count > 0
    
    @staticmethod
    def search_products(search_term, category=None, min_price=None, max_price=None):
        query = {'$text': {'$search': search_term}}
        
        if category:
            query['category'] = category
        
        if min_price is not None or max_price is not None:
            price_query = {}
            if min_price is not None:
                price_query['$gte'] = float(min_price)
            if max_price is not None:
                price_query['$lte'] = float(max_price)
            query['price'] = price_query
        
        products = list(mongo.db.products.find(query))
        
        # ✅ Convert ObjectId to string
        for product in products:
            product['_id'] = str(product['_id'])
            if 'category' in product and isinstance(product['category'], ObjectId):
                product['category'] = str(product['category'])
            if 'createdAt' in product and product['createdAt']:
                if hasattr(product['createdAt'], 'isoformat'):
                    product['createdAt'] = product['createdAt'].isoformat()
        
        return products

    @staticmethod
    def update_stock(product_id, quantity_change):
        """Update product stock (positive for add, negative for reduce)"""
        try:
            product = mongo.db.products.find_one({'_id': ObjectId(product_id)})
            if not product:
                return False
            
            current_stock = product.get('stock', 0)
            new_stock = current_stock + quantity_change
            
            if new_stock < 0:
                return False  # Not enough stock
            
            result = mongo.db.products.update_one(
                {'_id': ObjectId(product_id)},
                {'$set': {'stock': new_stock, 'updatedAt': datetime.utcnow()}}
            )
            return result.modified_count > 0
        except:
            return False