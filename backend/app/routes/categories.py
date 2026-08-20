from flask import Blueprint, request, jsonify
from app.middleware.auth import admin_required
from app.config.database import mongo
from bson import ObjectId

categories_bp = Blueprint('categories', __name__, url_prefix='/api/categories')

@categories_bp.route('/', methods=['GET'])
def get_categories():
    categories = list(mongo.db.categories.find())
    for cat in categories:
        cat['_id'] = str(cat['_id'])
    return jsonify(categories)

@categories_bp.route('/', methods=['POST'])
@admin_required
def create_category():
    data = request.json
    if not data.get('name'):
        return jsonify({'error': 'Category name is required'}), 400
    
    if mongo.db.categories.find_one({'name': data['name']}):
        return jsonify({'error': 'Category already exists'}), 400
    
    category = {
        'name': data['name'],
        'description': data.get('description', ''),
        'image': data.get('image', '')
    }
    result = mongo.db.categories.insert_one(category)
    return jsonify({
        'message': 'Category created',
        'id': str(result.inserted_id)
    }), 201

@categories_bp.route('/<category_id>', methods=['PUT'])
@admin_required
def update_category(category_id):
    data = request.json
    mongo.db.categories.update_one(
        {'_id': ObjectId(category_id)},
        {'$set': data}
    )
    return jsonify({'message': 'Category updated'})

@categories_bp.route('/<category_id>', methods=['DELETE'])
@admin_required
def delete_category(category_id):
    mongo.db.categories.delete_one({'_id': ObjectId(category_id)})
    return jsonify({'message': 'Category deleted'})
