# backend/app/routes/__init__.py

from app.routes.auth import auth_bp
from app.routes.products import products_bp
from app.routes.categories import categories_bp
from app.routes.cart import cart_bp
from app.routes.wishlist import wishlist_bp
from app.routes.admin import admin_bp
from app.routes.payment import payment_bp


__all__ = [
    'auth_bp',
    'products_bp',
    'categories_bp',
    'cart_bp',
    'wishlist_bp',
    'admin_bp',
    'payment_bp'
]