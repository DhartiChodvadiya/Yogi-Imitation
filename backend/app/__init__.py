# backend/app/__init__.py

from flask import Flask,request, jsonify, url_for, redirect, make_response
from flask_cors import CORS
from flask_jwt_extended import JWTManager, jwt_required, get_jwt_identity, create_access_token
from flask_bcrypt import Bcrypt
from dotenv import load_dotenv
import os
from bson import ObjectId
from datetime import datetime, timedelta
import secrets
import string
import urllib.parse

load_dotenv()

bcrypt = Bcrypt()
jwt = JWTManager()


def create_app():
    app = Flask(__name__)

    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "dev-secret-key")
    app.config["JWT_ACCESS_TOKEN_EXPIRES"] = 7 * 24 * 60 * 60
    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret-key")
    app.config["SESSION_TYPE"] = "filesystem"
    app.config["SESSION_PERMANENT"] = False
    app.config["SESSION_USE_SIGNER"] = True
    app.url_map.strict_slashes = False

    CORS(
        app,
        resources={r"/api/*": {"origins": "*"}},
        methods=["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
        allow_headers=["Content-Type", "Authorization", "Accept"],
        expose_headers=["Content-Type", "Authorization"],
        supports_credentials=True,
        max_age=3600,
    )

    bcrypt.init_app(app)
    jwt.init_app(app)

    

    from app.config.database import init_db

    init_db(app)

    # ✅ Import all blueprints
    from app.routes import (
        auth_bp,
        products_bp,
        categories_bp,
        cart_bp,
        wishlist_bp,
        admin_bp,
        payment_bp,
    )

    # ✅ Register all blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(products_bp)
    app.register_blueprint(categories_bp)
    app.register_blueprint(cart_bp)
    app.register_blueprint(wishlist_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(payment_bp)

    # ============================================================
    # ✅ ORDER ROUTES (No need for separate blueprint)
    # ============================================================

    @app.route("/api/orders", methods=["GET"])
    @jwt_required()
    def get_user_orders():
        try:
            from app.config.database import mongo

            user_id = get_jwt_identity()
            user_id_obj = ObjectId(user_id) if isinstance(user_id, str) else user_id
            orders = list(
                mongo.db.orders.find({"userId": user_id_obj}).sort("createdAt", -1)
            )
            for order in orders:
                order["_id"] = str(order["_id"])
                order["userId"] = str(order["userId"])
                for item in order.get("items", []):
                    if "productId" in item and isinstance(item["productId"], ObjectId):
                        item["productId"] = str(item["productId"])
            return jsonify(orders), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500

    @app.route("/api/orders/admin/all", methods=["GET"])
    @jwt_required()
    def get_admin_orders():
        try:
            from app.config.database import mongo

            user_id = get_jwt_identity()
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            if not user:
                return jsonify({"error": "User not found"}), 404
            if user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403
            orders = list(mongo.db.orders.find().sort("createdAt", -1))
            for order in orders:
                order["_id"] = str(order["_id"])
                order["userId"] = str(order["userId"])
                user_details = mongo.db.users.find_one(
                    {"_id": ObjectId(order["userId"])}
                )
                if user_details:
                    order["userName"] = user_details.get("fullName", "Unknown")
                    order["userEmail"] = user_details.get("email", "Unknown")
                for item in order.get("items", []):
                    if "productId" in item and isinstance(item["productId"], ObjectId):
                        item["productId"] = str(item["productId"])
            return jsonify(orders), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500

    @app.route("/api/orders/status/<order_id>", methods=["PUT"])
    @jwt_required()
    def update_order_status(order_id):
        try:
            from app.config.database import mongo

            if not ObjectId.is_valid(order_id):
                return jsonify({"error": "Invalid order ID"}), 400
            user_id = get_jwt_identity()
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            if not user or user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403
            data = request.json
            new_status = data.get("status")
            if not new_status:
                return jsonify({"error": "Status is required"}), 400
            valid_statuses = [
                "pending",
                "processing",
                "shipped",
                "delivered",
                "cancelled",
            ]
            if new_status not in valid_statuses:
                return jsonify({"error": "Invalid status"}), 400
            
            # ✅ ADD THIS - Check if order is already cancelled
            order = mongo.db.orders.find_one({"_id": ObjectId(order_id)})
            if not order:
                return jsonify({"error": "Order not found"}), 404
            
            if order.get("status") == "cancelled":
                return jsonify({"error": "Cannot change status of a cancelled order"}), 400
            
            # Prepare update data
            update_data = {"status": new_status, "updatedAt": datetime.utcnow()}

            # ✅ FIX: Handle paymentStatus for COD orders
            if order.get("paymentMethod") == "cod":
                if new_status == "delivered":
                    # Mark as paid when delivered
                    update_data["paymentStatus"] = "paid"
                    print(f"✅ COD order {order_id} marked as paid")
                else:
                    # ✅ Any other status = not paid (revenue should decrease)
                    update_data["paymentStatus"] = "pending"
                    print(f"🔄 COD order {order_id} status changed to {new_status}, paymentStatus set to pending")

            result = mongo.db.orders.update_one(
                {"_id": ObjectId(order_id)},
                {"$set": update_data},
            )
            if result.matched_count == 0:
                return jsonify({"error": "Order not found"}), 404
            return (
                jsonify(
                    {"success": True, "message": f"Status updated to {new_status}"}
                ),
                200,
            )
        except Exception as e:
            return jsonify({"error": str(e)}), 500

    # ✅ CREATE ORDER - WITH STOCK DECREASE
    @app.route("/api/orders/create", methods=["POST"])
    @jwt_required()
    def create_order():
        try:
            from app.config.database import mongo
            from app.utils.email import send_order_receipt_email

            user_id = get_jwt_identity()
            data = request.json
            user_id_obj = ObjectId(user_id) if isinstance(user_id, str) else user_id

            user = mongo.db.users.find_one({"_id": user_id_obj})
            if not user:
                return jsonify({"error": "User not found"}), 404

            cart = mongo.db.carts.find_one({"userId": user_id_obj})
            if not cart or not cart.get("items"):
                return jsonify({"error": "Cart is empty"}), 400

            # ✅ DEBUG: Print cart items
            print(f"🛒 Cart items: {cart.get('items')}")

            total = 0
            order_items = []

            # ✅ Process each item and decrease stock
            for item in cart.get("items", []):
                product_id = item.get("productId")
                quantity = item.get("quantity", 1)
                
                print(f"🔍 Processing product ID: {product_id}, Type: {type(product_id)}")
                
                # ✅ FIRST: Find the product using multiple methods
                product = None
                
                # Method 1: Try as string directly
                product = mongo.db.products.find_one({"_id": product_id})
                if product:
                    print(f"✅ Found product as string: {product.get('name')}")
                
                # Method 2: Try as ObjectId
                if not product:
                    try:
                        product = mongo.db.products.find_one({"_id": ObjectId(product_id)})
                        if product:
                            print(f"✅ Found product as ObjectId: {product.get('name')}")
                    except Exception as e:
                        print(f"ObjectId conversion error: {e}")
                
                # Method 3: Try finding by matching any ID format
                if not product:
                    all_products = list(mongo.db.products.find({}, {"_id": 1, "name": 1}))
                    for p in all_products:
                        if str(p['_id']) == str(product_id):
                            product = p
                            print(f"✅ Found product by matching string: {product.get('name')}")
                            break
                
                if not product:
                    print(f"❌ Product not found for ID: {product_id}")
                    return jsonify({"error": f"Product not found: {product_id}"}), 404
                
                # ✅ NOW UPDATE STOCK USING THE FOUND PRODUCT'S ID
                if product:
                    current_stock = product.get("stock", 0)
                    print(f"📦 Product: {product.get('name')}, Stock: {current_stock}")
                    
                    if current_stock < quantity:
                        return jsonify({"error": f"Insufficient stock for {product.get('name', 'Product')}. Available: {current_stock}"}), 400

                    new_stock = current_stock - quantity
                    
                    # ✅ Use the EXACT ID from the product object
                    product_id_to_use = product['_id']
                    print(f"🔑 Using product ID: {product_id_to_use}")
                    
                    result = mongo.db.products.update_one(
                        {"_id": product_id_to_use},
                        {"$set": {"stock": new_stock, "updatedAt": datetime.utcnow()}},
                    )
                    
                    print(f"✅ Stock update result: {result.modified_count} documents modified")
                    print(f"✅ Stock updated: {product.get('name')} - {current_stock} → {new_stock}")

                    updated_product = mongo.db.products.find_one({"_id": product_id_to_use})
                    print(f"✅ Verified stock: {updated_product.get('stock') if updated_product else 'Not found'}")

                    price = product.get("price", 0)
                    discount = product.get("discount", 0)
                    final_price = price - (price * (discount / 100))
                    total += final_price * quantity

                    order_items.append(
                        {
                            "productId": product_id_to_use,
                            "name": product.get("name", "Product"),
                            "price": price,
                            "discount": discount,
                            "finalPrice": round(final_price, 2),
                            "quantity": quantity,
                            "image": product.get("images", [""])[0] if product.get("images") else "",
                            "category": product.get("category", ""),
                        }
                    )

            order_data = {
                "userId": user_id_obj,
                "userName": user.get("fullName", "Unknown"),
                "userEmail": user.get("email", "Unknown"),
                "items": order_items,
                "totalAmount": round(total, 2),
                "shippingAddress": data.get("shippingAddress", {}),
                "paymentMethod": data.get("paymentMethod", "cod"),
                "paymentStatus": "pending",
                "status": "pending",
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow(),
            }

            result = mongo.db.orders.insert_one(order_data)
            order_id = str(result.inserted_id)

            # ✅ Send order receipt email
            order_data["_id"] = order_id
            email_sent = send_order_receipt_email(order_data, user, order_id)

            if email_sent:
                print(f"✅ Order receipt email sent to {user.get('email')}")
            else:
                print(f"❌ Failed to send email to {user.get('email')}")

            # ✅ Clear cart after successful order
            mongo.db.carts.update_one(
                {"userId": user_id_obj},
                {"$set": {"items": [], "total": 0, "updatedAt": datetime.utcnow()}},
            )

            return (
                jsonify(
                    {
                        "success": True,
                        "orderId": order_id,
                        "message": "Order created successfully! Stock has been updated.",
                    }
                ),
                201,
            )
        except Exception as e:
            print(f"❌ Create order error: {str(e)}")
            return jsonify({"error": str(e)}), 500

    # ✅ CANCEL ORDER - WITH STOCK RESTORE
    @app.route("/api/orders/cancel/<order_id>", methods=["PUT"])
    @jwt_required()
    def cancel_order(order_id):
        try:
            from app.config.database import mongo

            if not ObjectId.is_valid(order_id):
                return jsonify({"error": "Invalid order ID"}), 400
            user_id = get_jwt_identity()
            user_id_obj = ObjectId(user_id) if isinstance(user_id, str) else user_id
            order = mongo.db.orders.find_one({"_id": ObjectId(order_id)})
            if not order:
                return jsonify({"error": "Order not found"}), 404
            if str(order.get("userId")) != str(user_id_obj):
                return jsonify({"error": "Unauthorized"}), 403
            current_status = order.get("status", "").lower()
            if current_status == "delivered":
                return jsonify({"error": "Cannot cancel delivered order"}), 400
            if current_status == "cancelled":
                return jsonify({"error": "Order already cancelled"}), 400

            # ✅ Restore stock when order is cancelled
            for item in order.get("items", []):
                product_id = item.get("productId")
                quantity = item.get("quantity", 1)
                if product_id:
                    # ✅ Try multiple ways to find the product for restoration
                    result = mongo.db.products.update_one(
                        {"_id": product_id},
                        {"$inc": {"stock": quantity}},
                    )
                    if result.modified_count == 0:
                        # If not found as string, try as ObjectId
                        try:
                            result = mongo.db.products.update_one(
                                {"_id": ObjectId(product_id)},
                                {"$inc": {"stock": quantity}},
                            )
                            print(f"✅ Stock restored as ObjectId: +{quantity}")
                        except:
                            print(f"❌ Could not restore stock for product: {product_id}")
                    else:
                        print(f"✅ Stock restored for product {product_id}: +{quantity}")


            mongo.db.orders.update_one(
                {"_id": ObjectId(order_id)},
                {
                    "$set": {
                        "status": "cancelled",
                        "cancelledBy": "user",
                        "cancelledAt": datetime.utcnow(),
                        "updatedAt": datetime.utcnow(),
                    }
                },
            )
            return (
                jsonify(
                    {
                        "success": True,
                        "message": "Order cancelled successfully. Stock restored.",
                    }
                ),
                200,
            )
        except Exception as e:
            print(f"❌ Cancel order error: {str(e)}")
            return jsonify({"error": str(e)}), 500

    # ✅ ORDER DETAILS - FIXED
    @app.route("/api/orders/details/<order_id>", methods=["GET"])
    @jwt_required()
    def get_order_details(order_id):
        """Get single order details"""
        try:
            from app.config.database import mongo

            print(f"🔍 Fetching order details for: {order_id}")

            if not ObjectId.is_valid(order_id):
                return jsonify({"error": "Invalid order ID"}), 400

            user_id = get_jwt_identity()
            user_id_obj = ObjectId(user_id) if isinstance(user_id, str) else user_id

            order = mongo.db.orders.find_one({"_id": ObjectId(order_id)})
            if not order:
                print(f"❌ Order not found: {order_id}")
                return jsonify({"error": "Order not found"}), 404

            user = mongo.db.users.find_one({"_id": user_id_obj})
            is_admin = user and user.get("role") == "admin"

            if not is_admin and str(order.get("userId")) != str(user_id_obj):
                print(
                    f"❌ Unauthorized access: user {user_id} tried to access order {order_id}"
                )
                return jsonify({"error": "Unauthorized"}), 403

            order["_id"] = str(order["_id"])
            order["userId"] = str(order["userId"])

            user_details = mongo.db.users.find_one({"_id": ObjectId(order["userId"])})
            if user_details:
                order["userName"] = user_details.get("fullName", "Unknown")
                order["userEmail"] = user_details.get("email", "Unknown")

            for item in order.get("items", []):
                if "productId" in item and isinstance(item["productId"], ObjectId):
                    item["productId"] = str(item["productId"])

            print(f"✅ Order details found: {order_id}")
            return jsonify(order), 200
        except Exception as e:
            print(f"❌ Get order details error: {str(e)}")
            return jsonify({"error": str(e)}), 500

    @app.route("/api/test-email", methods=["GET"])
    def test_email():
        from app.utils.email import send_order_receipt_email
        from app.config.database import mongo

        # Get a test user
        user = mongo.db.users.find_one()
        if not user:
            return jsonify({"error": "No user found"}), 404

        # Create sample order
        sample_order = {
            "items": [
                {"name": "Test Product", "price": 100, "finalPrice": 100, "quantity": 1}
            ],
            "totalAmount": 100,
            "status": "pending",
            "createdAt": datetime.utcnow(),
            "shippingAddress": {
                "fullName": user.get("fullName", "Test User"),
                "address": "123 Test Street",
                "city": "Test City",
                "state": "Test State",
                "pincode": "123456",
                "phone": "9876543210",
            },
            "paymentMethod": "test",
        }

        result = send_order_receipt_email(sample_order, user, "TEST123")
        return (
            jsonify(
                {
                    "message": "Test email sent!",
                    "success": result,
                    "email": user.get("email"),
                }
            ),
            200,
        )

    # ✅ CHECK FOR NEW ORDERS (for polling) - FIXED CORS
    @app.route("/api/orders/check-new", methods=["GET", "OPTIONS"])
    @jwt_required(optional=True)
    def check_new_orders():
        """Check if there are new orders since last check"""
        # Handle preflight OPTIONS request
        if request.method == "OPTIONS":
            response = jsonify({"message": "OK"})
            response.headers.add("Access-Control-Allow-Origin", "*")
            response.headers.add(
                "Access-Control-Allow-Headers", "Content-Type,Authorization"
            )
            response.headers.add("Access-Control-Allow-Methods", "GET,OPTIONS")
            return response, 200

        try:
            from app.config.database import mongo
            from datetime import datetime, timedelta

            # Get user_id from JWT
            user_id = get_jwt_identity()
            if not user_id:
                return jsonify({"error": "Authentication required"}), 401

            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            if not user or user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403

            # Get last check timestamp from query param
            last_check = request.args.get("lastCheck")

            if last_check:
                try:
                    last_check_date = datetime.fromisoformat(
                        last_check.replace("Z", "+00:00")
                    )
                except:
                    last_check_date = datetime.utcnow() - timedelta(minutes=5)
            else:
                last_check_date = datetime.utcnow() - timedelta(minutes=5)

            # Find orders created after last check
            new_orders = list(
                mongo.db.orders.find({"createdAt": {"$gt": last_check_date}}).sort(
                    "createdAt", -1
                )
            )

            # Prepare order summaries for popup
            order_summaries = []
            for order in new_orders:
                # Get user details
                user_details = mongo.db.users.find_one({"_id": order.get("userId")})

                order_summaries.append(
                    {
                        "orderId": str(order["_id"]),
                        "customerName": (
                            user_details.get("fullName", "Unknown")
                            if user_details
                            else "Unknown"
                        ),
                        "customerEmail": (
                            user_details.get("email", "Unknown")
                            if user_details
                            else "Unknown"
                        ),
                        "totalAmount": order.get("totalAmount", 0),
                        "items": len(order.get("items", [])),
                        "products": [
                            {
                                "name": item.get("name", "Product"),
                                "quantity": item.get("quantity", 1),
                            }
                            for item in order.get("items", [])[:3]
                        ],
                        "paymentMethod": order.get("paymentMethod", "cod"),
                        "shippingAddress": order.get("shippingAddress", {}).get(
                            "city", "N/A"
                        ),
                        "createdAt": order.get(
                            "createdAt", datetime.utcnow()
                        ).isoformat(),
                    }
                )

            response = jsonify(
                {
                    "newOrders": order_summaries,
                    "count": len(order_summaries),
                    "timestamp": datetime.utcnow().isoformat(),
                }
            )

            # Add CORS headers to response
            response.headers.add("Access-Control-Allow-Origin", "*")
            response.headers.add(
                "Access-Control-Allow-Headers", "Content-Type,Authorization"
            )
            response.headers.add("Access-Control-Allow-Methods", "GET,OPTIONS")
            return response, 200

        except Exception as e:
            print(f"❌ Check new orders error: {str(e)}")
            response = jsonify({"error": str(e)})
            response.headers.add("Access-Control-Allow-Origin", "*")
            return response, 500

    # ✅ DELETE ORDER - Only for cancelled or delivered


    @app.route("/api/orders/<order_id>", methods=["DELETE"])
    @jwt_required()
    def delete_order(order_id):
        """Delete an order (only if cancelled or delivered)"""
        try:
            from app.config.database import mongo

            if not ObjectId.is_valid(order_id):
                return jsonify({"error": "Invalid order ID"}), 400

            user_id = get_jwt_identity()
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            if not user or user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403

            # Get the order
            order = mongo.db.orders.find_one({"_id": ObjectId(order_id)})
            if not order:
                return jsonify({"error": "Order not found"}), 404

            # Check if order can be deleted (only cancelled or delivered)
            status = order.get("status", "").lower()
            if status not in ["cancelled", "delivered"]:
                return (
                    jsonify({"error": "Only cancelled or delivered orders can be removed"}),
                    400,
                )

            # Delete the order
            result = mongo.db.orders.delete_one({"_id": ObjectId(order_id)})

            if result.deleted_count == 0:
                return jsonify({"error": "Failed to delete order"}), 500

            return jsonify({"success": True, "message": "Order removed successfully"}), 200

        except Exception as e:
            print(f"❌ Delete order error: {str(e)}")
            return jsonify({"error": str(e)}), 500


    # backend/app/__init__.py

        

    # ✅ DELETE REVIEW ROUTE - FIXED with matching by content
    @app.route("/api/products/reviews/<product_id>", methods=["DELETE", "OPTIONS"])
    @jwt_required()
    def delete_review(product_id):
        """Delete a review from a product by matching content"""
        # Handle preflight OPTIONS request
        if request.method == "OPTIONS":
            response = jsonify({"message": "OK"})
            response.headers.add("Access-Control-Allow-Origin", "*")
            response.headers.add("Access-Control-Allow-Headers", "Content-Type,Authorization")
            response.headers.add("Access-Control-Allow-Methods", "DELETE,OPTIONS")
            return response, 200

        try:
            from app.config.database import mongo

            print(f"🔍 Delete review called with product_id: {product_id}")

            # Check if user is admin
            user_id = get_jwt_identity()
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            if not user or user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403

            if not ObjectId.is_valid(product_id):
                return jsonify({"error": "Invalid product ID format"}), 400

            # Get the review data from request body
            data = request.json
            review_data = data.get('reviewData')
            
            if not review_data:
                return jsonify({"error": "Review data is required"}), 400

            # Find the product
            product = mongo.db.products.find_one({"_id": ObjectId(product_id)})
            if not product:
                return jsonify({"error": "Product not found"}), 404

            # Check if reviews exist
            if "reviews" not in product or not product["reviews"]:
                return jsonify({"error": "No reviews found for this product"}), 404

            # Find the review by matching userId and comment
            review_found = False
            updated_reviews = []
            for review in product["reviews"]:
                # Check if this is the review to delete
                if (str(review.get("userId")) == str(review_data.get("userId")) and 
                    review.get("comment") == review_data.get("comment")):
                    review_found = True
                    print(f"✅ Found matching review to delete")
                    continue
                updated_reviews.append(review)

            if not review_found:
                return jsonify({"error": "Review not found"}), 404

            # Update the product with the remaining reviews
            result = mongo.db.products.update_one(
                {"_id": ObjectId(product_id)},
                {"$set": {"reviews": updated_reviews}}
            )

            print(f"📊 Update result: {result.modified_count} documents modified")

            if result.modified_count == 0:
                return jsonify({"error": "Failed to delete review"}), 500

            response = jsonify({
                "success": True,
                "message": "Review deleted successfully"
            })
            response.headers.add("Access-Control-Allow-Origin", "*")
            return response, 200

        except Exception as e:
            print(f"❌ Delete review error: {str(e)}")
            response = jsonify({"error": str(e)})
            response.headers.add("Access-Control-Allow-Origin", "*")
            return response, 500

    @app.route("/api/auth/forgot-password", methods=["POST"])
    def forgot_password():
        """Send OTP to user's email"""
        try:
            from app.config.database import mongo
            from app.utils.email import send_otp_email
            import random
            import time

            data = request.json
            email = data.get('email')

            print(f"📧 Forgot password request for: {email}")

            if not email:
                return jsonify({"error": "Email is required"}), 400

            # Check if user exists
            user = mongo.db.users.find_one({"email": email})
            if not user:
                return jsonify({"error": "No account found with this email"}), 404

            # Generate OTP (6 digits)
            otp = str(random.randint(100000, 999999))
            expires_at = int(time.time()) + 180  # 3 minutes expiry

            print(f"🔑 Generated OTP: {otp} for {email}")

            # Save OTP to database
            mongo.db.otps.update_one(
                {"email": email},
                {"$set": {
                    "otp": otp,
                    "expires_at": expires_at,
                    "created_at": datetime.utcnow()
                }},
                upsert=True
            )

            user_name = user.get("fullName", "User")
            
            # Send OTP via email
            sent = send_otp_email(email, otp, user_name)

            if sent:
                return jsonify({
                    "success": True,
                    "message": "OTP sent successfully to your email"
                }), 200
            else:
                return jsonify({"error": "Failed to send OTP email"}), 500

        except Exception as e:
            print(f"❌ Forgot password error: {str(e)}")
            import traceback
            traceback.print_exc()
            return jsonify({"error": str(e)}), 500

    # ✅ VERIFY OTP - FIXED INDENTATION (Moved OUTSIDE forgot_password)
    @app.route("/api/auth/verify-otp", methods=["POST"])
    def verify_otp():
        """Verify OTP and reset password if provided"""
        try:
            from app.config.database import mongo
            from flask_bcrypt import generate_password_hash
            import time

            data = request.json
            email = data.get('email')
            otp = data.get('otp')
            new_password = data.get('newPassword')

            print(f"🔍 Verifying OTP for: {email}")
            print(f"📝 OTP entered: {otp}")

            if not email or not otp:
                return jsonify({"error": "Email and OTP are required"}), 400

            # Check if OTP exists and is valid
            otp_record = mongo.db.otps.find_one({"email": email})
            
            if not otp_record:
                print(f"❌ No OTP record found for: {email}")
                return jsonify({"error": "OTP not found. Please request a new one."}), 404

            print(f"📦 Stored OTP: {otp_record.get('otp')}")
            print(f"⏰ Expires at: {otp_record.get('expires_at')}")
            print(f"🕐 Current time: {int(time.time())}")

            # Check if OTP matches
            if otp_record.get("otp") != otp:
                print(f"❌ OTP mismatch: stored={otp_record.get('otp')}, entered={otp}")
                return jsonify({"error": "Invalid OTP"}), 400

            # Check if OTP is expired
            current_time = int(time.time())
            expires_at = otp_record.get("expires_at", 0)
            if expires_at < current_time:
                print(f"❌ OTP expired: expires_at={expires_at}, current_time={current_time}")
                return jsonify({"error": "OTP has expired. Please request a new one."}), 400

            # If new password is provided, reset the password
            if new_password:
                if len(new_password) < 8:
                    return jsonify({"error": "Password must be at least 8 characters"}), 400

                # Hash the new password
                hashed_password = generate_password_hash(new_password).decode('utf-8')

                # Update user's password
                result = mongo.db.users.update_one(
                    {"email": email},
                    {"$set": {"password": hashed_password}}
                )

                if result.modified_count == 0:
                    return jsonify({"error": "Failed to reset password"}), 500

                # Delete OTP after successful password reset
                mongo.db.otps.delete_one({"email": email})
                
                print(f"✅ Password reset successfully for: {email}")

                return jsonify({
                    "success": True,
                    "message": "Password reset successfully"
                }), 200

            # If only verifying OTP (no password provided)
            print(f"✅ OTP verified successfully for: {email}")
            return jsonify({
                "success": True,
                "message": "OTP verified successfully"
            }), 200

        except Exception as e:
            print(f"❌ Verify OTP error: {str(e)}")
            import traceback
            traceback.print_exc()
            return jsonify({"error": str(e)}), 500

    # ✅ RESEND OTP - FIXED INDENTATION (Moved OUTSIDE forgot_password)
    @app.route("/api/auth/resend-otp", methods=["POST"])
    def resend_otp():
        """Resend OTP to user's email"""
        try:
            from app.config.database import mongo
            from app.utils.email import send_otp_email
            import random
            import time

            data = request.json
            email = data.get('email')

            if not email:
                return jsonify({"error": "Email is required"}), 400

            # Check if user exists
            user = mongo.db.users.find_one({"email": email})
            if not user:
                return jsonify({"error": "No account found with this email"}), 404

            # Generate new OTP
            otp = str(random.randint(100000, 999999))
            expires_at = int(time.time()) + 180  # 3 minutes expiry

            # Update OTP in database
            mongo.db.otps.update_one(
                {"email": email},
                {"$set": {
                    "otp": otp,
                    "expires_at": expires_at,
                    "created_at": datetime.utcnow()
                }},
                upsert=True
            )

            # Send OTP via email
            email_sent = send_otp_email(email, otp, user.get("fullName", "User"))

            if email_sent:
                return jsonify({
                    "success": True,
                    "message": "New OTP sent successfully"
                }), 200
            else:
                return jsonify({"error": "Failed to send OTP"}), 500

        except Exception as e:
            print(f"❌ Resend OTP error: {str(e)}")
            return jsonify({"error": str(e)}), 500

        # ============================================================
    # GOOGLE OAUTH ROUTES - Using in-memory state storage
    # ============================================================

    # Simple in-memory state storage
    oauth_states = {}

    @app.route("/api/auth/google")
    def google_login():
        """Redirect to Google OAuth"""
        try:
            import secrets
            import string
            
            # Generate random state
            state = ''.join(secrets.choice(string.ascii_letters + string.digits) for _ in range(32))
            
            # Store state in memory with timestamp
            oauth_states[state] = {
                'created_at': datetime.utcnow().timestamp(),
                'used': False
            }
            
            # Build Google OAuth URL
            auth_url = "https://accounts.google.com/o/oauth2/v2/auth"
            params = {
                'client_id': os.getenv('GOOGLE_CLIENT_ID'),
                'redirect_uri': 'http://localhost:5000/api/auth/google/callback',
                'response_type': 'code',
                'scope': 'email profile openid',
                'access_type': 'online',
                'prompt': 'select_account',
                'state': state
            }
            
            import urllib.parse
            full_url = f"{auth_url}?{urllib.parse.urlencode(params)}"
            
            print(f"🔐 Google login started with state: {state}")
            return redirect(full_url)
            
        except Exception as e:
            print(f"❌ Google login error: {str(e)}")
            import traceback
            traceback.print_exc()
            return jsonify({"error": str(e)}), 500

    @app.route("/api/auth/google/callback")
    def google_callback():
        """Handle Google OAuth callback"""
        try:
            from app.config.database import mongo
            from flask_jwt_extended import create_access_token
            from datetime import timedelta
            import json
            import requests
            
            print(f"🔐 Google callback received")
            
            # Get state from URL
            state = request.args.get('state')
            print(f"📌 State from URL: {state}")
            
            # Verify state exists
            if not state:
                print(f"❌ No state parameter")
                return jsonify({"error": "Missing state parameter"}), 400
            
            # Check if state exists in memory
            state_data = oauth_states.get(state)
            if not state_data:
                print(f"❌ State not found in storage")
                return jsonify({"error": "Invalid state parameter"}), 400
            
            # Check if state already used
            if state_data.get('used', False):
                print(f"❌ State already used")
                return jsonify({"error": "State already used"}), 400
            
            # Check if state expired (5 minutes)
            if datetime.utcnow().timestamp() - state_data.get('created_at', 0) > 300:
                print(f"❌ State expired")
                return jsonify({"error": "State expired"}), 400
            
            # Mark state as used
            oauth_states[state]['used'] = True
            
            # Get authorization code
            code = request.args.get('code')
            if not code:
                return jsonify({"error": "No authorization code"}), 400
            
            print(f"✅ Authorization code received")
            
            # Exchange code for token
            token_url = "https://oauth2.googleapis.com/token"
            token_data = {
                'client_id': os.getenv('GOOGLE_CLIENT_ID'),
                'client_secret': os.getenv('GOOGLE_CLIENT_SECRET'),
                'code': code,
                'redirect_uri': 'http://localhost:5000/api/auth/google/callback',
                'grant_type': 'authorization_code'
            }
            
            token_response = requests.post(token_url, data=token_data)
            token_json = token_response.json()
            
            if 'error' in token_json:
                print(f"❌ Token error: {token_json}")
                return jsonify({"error": token_json.get('error')}), 400
            
            access_token = token_json.get('access_token')
            
            # Get user info
            userinfo_url = "https://www.googleapis.com/oauth2/v2/userinfo"
            headers = {'Authorization': f'Bearer {access_token}'}
            userinfo_response = requests.get(userinfo_url, headers=headers)
            user_info = userinfo_response.json()
            
            if 'error' in user_info:
                return jsonify({"error": user_info.get('error')}), 400
            
            email = user_info.get('email')
            google_id = user_info.get('id')
            full_name = user_info.get('name', '')
            avatar = user_info.get('picture', '')
            
            print(f"✅ User info: {email}")
            
            # Check if user exists
            existing_user = mongo.db.users.find_one({"email": email})
            
            if existing_user:
                # Update googleId if not set
                if not existing_user.get('googleId'):
                    mongo.db.users.update_one(
                        {"email": email},
                        {"$set": {"googleId": google_id, "provider": "google", "avatar": avatar}}
                    )
                user = existing_user
                print(f"✅ Existing user: {email}")
            else:
                # Create new user
                new_user = {
                    "fullName": full_name,
                    "email": email,
                    "googleId": google_id,
                    "provider": "google",
                    "avatar": avatar,
                    "role": "user",
                    "createdAt": datetime.utcnow()
                }
                result = mongo.db.users.insert_one(new_user)
                user = mongo.db.users.find_one({"_id": result.inserted_id})
                print(f"✅ New user created: {email}")
            
            # Generate JWT token
            access_token_jwt = create_access_token(
                identity=str(user['_id']),
                additional_claims={
                    "email": user['email'],
                    "role": user.get('role', 'user'),
                    "fullName": user.get('fullName', '')
                },
                expires_delta=timedelta(days=7)
            )
            
            # Clean up old states (optional)
            # Remove used states older than 10 minutes
            current_time = datetime.utcnow().timestamp()
            for key in list(oauth_states.keys()):
                if current_time - oauth_states[key].get('created_at', 0) > 600:
                    del oauth_states[key]
            
            # Prepare user data
            user_data = {
                "id": str(user['_id']),
                "fullName": user.get('fullName', ''),
                "email": user.get('email', ''),
                "role": user.get('role', 'user'),
                "avatar": user.get('avatar', ''),
                "provider": user.get('provider', 'google')
            }
            
            # Redirect to frontend
            encoded_user = json.dumps(user_data)
            redirect_url = f"http://localhost:3000/auth/google/callback?token={access_token_jwt}&user={encoded_user}"
            print(f"✅ Redirecting to frontend")
            
            return redirect(redirect_url)
            
        except Exception as e:
            print(f"❌ Google callback error: {str(e)}")
            import traceback
            traceback.print_exc()
            return jsonify({"error": str(e)}), 500

        # ============================================================
    # CONTACT / SUPPORT ROUTES
    # ============================================================

    @app.route("/api/contact", methods=["POST"])
    def submit_contact():
        """Submit contact form message"""
        try:
            from app.config.database import mongo
            from app.utils.email import send_contact_email
            
            data = request.json
            name = data.get('name')
            email = data.get('email')
            phone = data.get('phone', '')
            subject = data.get('subject')
            query = data.get('query')
            
            # Validate required fields
            if not name or not email or not subject or not query:
                return jsonify({"error": "All required fields must be filled"}), 400
            
            # Save to database
            contact_message = {
                "name": name,
                "email": email,
                "phone": phone,
                "subject": subject,
                "query": query,
                "status": "pending",  # pending, replied, resolved
                "admin_reply": None,
                "replied_at": None,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            }
            
            result = mongo.db.contact_messages.insert_one(contact_message)
            message_id = str(result.inserted_id)
            
            # Send email notification to admin (optional)
            send_contact_email(name, email, subject, query)
            
            return jsonify({
                "success": True,
                "message": "Your message has been sent successfully!",
                "messageId": message_id
            }), 201
            
        except Exception as e:
            print(f"❌ Contact submission error: {str(e)}")
            return jsonify({"error": str(e)}), 500

    @app.route("/api/admin/contact", methods=["GET"])
    @jwt_required()
    def get_contact_messages():
        """Get all contact messages for admin"""
        try:
            from app.config.database import mongo
            from bson import ObjectId
            
            # Check if user is admin - check BOTH collections
            user_id = get_jwt_identity()
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            
            # If not found in users, check admins collection
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            
            if not user or user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403
            
            # Get all messages, sorted by newest first
            messages = list(mongo.db.contact_messages.find().sort("createdAt", -1))
            
            # Convert ObjectId to string
            for msg in messages:
                msg["_id"] = str(msg["_id"])
            
            return jsonify({
                "success": True,
                "messages": messages,
                "count": len(messages)
            }), 200
            
        except Exception as e:
            print(f"❌ Get contact messages error: {str(e)}")
            return jsonify({"error": str(e)}), 500
    
    @app.route("/api/admin/contact/<message_id>/reply", methods=["POST"])
    @jwt_required()
    def reply_contact_message(message_id):
        """Admin reply to a contact message"""
        try:
            from app.config.database import mongo
            from app.utils.email import send_contact_reply_email
            from bson import ObjectId
            
            # Check if user is admin - check BOTH collections
            user_id = get_jwt_identity()
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            
            # If not found in users, check admins collection
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            
            if not user or user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403
            
            if not ObjectId.is_valid(message_id):
                return jsonify({"error": "Invalid message ID"}), 400
            
            data = request.json
            reply_text = data.get('reply')
            
            if not reply_text:
                return jsonify({"error": "Reply message is required"}), 400
            
            # Find the message
            message = mongo.db.contact_messages.find_one({"_id": ObjectId(message_id)})
            if not message:
                return jsonify({"error": "Message not found"}), 404
            
            # Update message with reply
            mongo.db.contact_messages.update_one(
                {"_id": ObjectId(message_id)},
                {
                    "$set": {
                        "admin_reply": reply_text,
                        "status": "replied",
                        "replied_at": datetime.utcnow(),
                        "replied_by": user.get("fullName", "Admin"),
                        "updatedAt": datetime.utcnow()
                    }
                }
            )
            
            # Send reply email to user
            email_sent = send_contact_reply_email(
                to_email=message.get("email"),
                user_name=message.get("name"),
                subject=message.get("subject"),
                original_query=message.get("query"),
                reply=reply_text,
                admin_name=user.get("fullName", "Admin")
            )
            
            return jsonify({
                "success": True,
                "message": "Reply sent successfully!",
                "email_sent": email_sent
            }), 200
            
        except Exception as e:
            print(f"❌ Reply error: {str(e)}")
            return jsonify({"error": str(e)}), 500

    @app.route("/api/admin/contact/<message_id>/status", methods=["PUT"])
    @jwt_required()
    def update_contact_status(message_id):
        """Update contact message status (pending/replied/resolved)"""
        try:
            from app.config.database import mongo
            from bson import ObjectId
            
            # Check if user is admin - check BOTH collections
            user_id = get_jwt_identity()
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            
            # If not found in users, check admins collection
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            
            if not user or user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403
            
            if not ObjectId.is_valid(message_id):
                return jsonify({"error": "Invalid message ID"}), 400
            
            data = request.json
            status = data.get('status')
            
            if status not in ["pending", "replied", "resolved"]:
                return jsonify({"error": "Invalid status"}), 400
            
            result = mongo.db.contact_messages.update_one(
                {"_id": ObjectId(message_id)},
                {
                    "$set": {
                        "status": status,
                        "updatedAt": datetime.utcnow()
                    }
                }
            )
            
            if result.matched_count == 0:
                return jsonify({"error": "Message not found"}), 404
            
            return jsonify({
                "success": True,
                "message": f"Status updated to {status}"
            }), 200
            
        except Exception as e:
            print(f"❌ Update status error: {str(e)}")
            return jsonify({"error": str(e)}), 500

    @app.route("/api/admin/contact/<message_id>", methods=["DELETE"])
    @jwt_required()
    def delete_contact_message(message_id):
        """Delete a contact message (only if resolved)"""
        try:
            from app.config.database import mongo
            from bson import ObjectId
            
            # Check if user is admin
            user_id = get_jwt_identity()
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            
            if not user or user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403
            
            if not ObjectId.is_valid(message_id):
                return jsonify({"error": "Invalid message ID"}), 400
            
            # Find the message
            message = mongo.db.contact_messages.find_one({"_id": ObjectId(message_id)})
            if not message:
                return jsonify({"error": "Message not found"}), 404
            
            # Only allow deletion if status is 'resolved'
            if message.get("status") != "resolved":
                return jsonify({"error": "Only resolved messages can be deleted"}), 400
            
            # Delete the message
            result = mongo.db.contact_messages.delete_one({"_id": ObjectId(message_id)})
            
            if result.deleted_count == 0:
                return jsonify({"error": "Failed to delete message"}), 500
            
            return jsonify({
                "success": True,
                "message": "Message deleted successfully"
            }), 200
            
        except Exception as e:
            print(f"❌ Delete message error: {str(e)}")
            return jsonify({"error": str(e)}), 500

    # ============================================================
    # RETURN PRODUCT ROUTES
    # ============================================================

    @app.route("/api/returns/create", methods=["POST"])
    @jwt_required()
    def create_return_request():
        """Create a return request for a delivered order"""
        try:
            from app.config.database import mongo
            from app.utils.email import send_return_request_email
            from bson import ObjectId
            import base64
            
            user_id = get_jwt_identity()
            data = request.json
            
            order_id = data.get('orderId')
            product_id = data.get('productId')
            reason = data.get('reason')
            additional_details = data.get('additionalDetails', '')
            images = data.get('images', [])  # Base64 encoded images
            
            # Validate required fields
            if not order_id or not product_id or not reason:
                return jsonify({"error": "Order ID, Product ID, and reason are required"}), 400
            
            # Get user
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            if not user:
                return jsonify({"error": "User not found"}), 404
            
            # Get order
            order = mongo.db.orders.find_one({"_id": ObjectId(order_id)})
            if not order:
                return jsonify({"error": "Order not found"}), 404
            
            # Check if order is delivered
            if order.get("status") != "delivered":
                return jsonify({"error": "Only delivered orders can be returned"}), 400
            
            # Check if user owns this order
            if str(order.get("userId")) != str(user_id):
                return jsonify({"error": "Unauthorized"}), 403
            
            # Find the product in order items
            product_item = None
            for item in order.get("items", []):
                if str(item.get("productId")) == product_id:
                    product_item = item
                    break
            
            if not product_item:
                return jsonify({"error": "Product not found in this order"}), 404
            
            # Check if return already exists for this product
            existing_return = mongo.db.returns.find_one({
                "orderId": ObjectId(order_id),
                "productId": product_id,
                "status": {"$ne": "cancelled"}
            })
            
            if existing_return:
                return jsonify({"error": "Return request already exists for this product"}), 400
            
            # Create return request
            return_data = {
                "orderId": ObjectId(order_id),
                "userId": ObjectId(user_id),
                "productId": product_id,
                "productName": product_item.get("name", "Product"),
                "productImage": product_item.get("image", ""),
                "productPrice": product_item.get("price", 0),
                "quantity": product_item.get("quantity", 1),
                "reason": reason,
                "additionalDetails": additional_details,
                "images": images,  # Store base64 images
                "status": "pending",  # pending, approved, rejected, completed
                "returnType": "return",  # return or exchange
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow(),
                "userName": user.get("fullName", "User"),
                "userEmail": user.get("email", ""),
                "adminNote": "",
                "resolvedAt": None
            }
            
            result = mongo.db.returns.insert_one(return_data)
            return_id = str(result.inserted_id)
            
            # Send email notification to admin
            email_sent = send_return_request_email(return_data, user, return_id)
            
            if email_sent:
                print(f"✅ Return request email sent to admin for user {user.get('email')}")
            
            return jsonify({
                "success": True,
                "message": "Return request submitted successfully!",
                "returnId": return_id
            }), 201
            
        except Exception as e:
            print(f"❌ Create return error: {str(e)}")
            import traceback
            traceback.print_exc()
            return jsonify({"error": str(e)}), 500

    @app.route("/api/returns/user", methods=["GET"])
    @jwt_required()
    def get_user_returns():
        """Get all return requests for the logged-in user"""
        try:
            from app.config.database import mongo
            from bson import ObjectId
            
            user_id = get_jwt_identity()
            
            returns = list(mongo.db.returns.find({
                "userId": ObjectId(user_id)
            }).sort("createdAt", -1))
            
            for return_item in returns:
                return_item["_id"] = str(return_item["_id"])
                return_item["userId"] = str(return_item["userId"])
                return_item["orderId"] = str(return_item["orderId"])
                return_item["productId"] = str(return_item["productId"])
                if return_item.get("createdAt"):
                    return_item["createdAt"] = return_item["createdAt"].isoformat()
            
            return jsonify({
                "success": True,
                "returns": returns,
                "count": len(returns)
            }), 200
            
        except Exception as e:
            print(f"❌ Get user returns error: {str(e)}")
            return jsonify({"error": str(e)}), 500

    @app.route("/api/returns/admin/all", methods=["GET"])
    @jwt_required()
    def get_admin_returns():
        """Get all return requests for admin"""
        try:
            from app.config.database import mongo
            from bson import ObjectId
            
            # Check if user is admin
            user_id = get_jwt_identity()
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            if not user or user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403
            
            returns = list(mongo.db.returns.find().sort("createdAt", -1))
            
            for return_item in returns:
                return_item["_id"] = str(return_item["_id"])
                return_item["userId"] = str(return_item["userId"])
                return_item["orderId"] = str(return_item["orderId"])
                return_item["productId"] = str(return_item["productId"])
                if return_item.get("createdAt"):
                    return_item["createdAt"] = return_item["createdAt"].isoformat()
            
            return jsonify({
                "success": True,
                "returns": returns,
                "count": len(returns)
            }), 200
            
        except Exception as e:
            print(f"❌ Get admin returns error: {str(e)}")
            return jsonify({"error": str(e)}), 500

    @app.route("/api/returns/admin/<return_id>/status", methods=["PUT"])
    @jwt_required()
    def update_return_status(return_id):
        """Update return request status (admin only)"""
        try:
            from app.config.database import mongo
            from app.utils.email import send_return_status_email
            from bson import ObjectId
            from datetime import datetime
            
            # Check if user is admin
            user_id = get_jwt_identity()
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            if not user or user.get("role") != "admin":
                return jsonify({"error": "Admin access required"}), 403
            
            if not ObjectId.is_valid(return_id):
                return jsonify({"error": "Invalid return ID"}), 400
            
            data = request.json
            new_status = data.get('status')
            admin_note = data.get('adminNote', '')
            refund_amount = data.get('refundAmount', '')  # ✅ ADD THIS LINE
            
            if not new_status:
                return jsonify({"error": "Status is required"}), 400
            
            valid_statuses = ["pending", "approved", "rejected", "completed"]
            if new_status not in valid_statuses:
                return jsonify({"error": "Invalid status"}), 400
            
            return_item = mongo.db.returns.find_one({"_id": ObjectId(return_id)})
            if not return_item:
                return jsonify({"error": "Return request not found"}), 404
            
            # ✅ ADD refundAmount to the update
            update_data = {
                "status": new_status,
                "adminNote": admin_note,
                "updatedAt": datetime.utcnow()
            }
            
            # ✅ Save refund amount to database
            if refund_amount:
                update_data["refundAmount"] = float(refund_amount)
            
            if new_status in ["approved", "rejected"]:
                update_data["resolvedAt"] = datetime.utcnow()
            else:
                update_data["resolvedAt"] = None
            
            mongo.db.returns.update_one(
                {"_id": ObjectId(return_id)},
                {"$set": update_data}
            )
            
            # ✅ Get updated return item with refundAmount
            updated_return = mongo.db.returns.find_one({"_id": ObjectId(return_id)})
            
            # Send email notification to user with refund amount
            email_sent = send_return_status_email(updated_return, new_status, admin_note)
            
            if email_sent:
                print(f"✅ Return status email sent to {updated_return.get('userEmail')}")
            else:
                print(f"❌ Failed to send email to {updated_return.get('userEmail')}")
            
            return jsonify({
                "success": True,
                "message": f"Return status updated to {new_status}"
            }), 200
            
        except Exception as e:
            print(f"❌ Update return status error: {str(e)}")
            import traceback
            traceback.print_exc()
            return jsonify({"error": str(e)}), 500

            
    @app.route("/api/returns/<return_id>", methods=["GET"])
    @jwt_required()
    def get_return_details(return_id):
        """Get return request details"""
        try:
            from app.config.database import mongo
            from bson import ObjectId
            
            if not ObjectId.is_valid(return_id):
                return jsonify({"error": "Invalid return ID"}), 400
            
            user_id = get_jwt_identity()
            
            return_item = mongo.db.returns.find_one({"_id": ObjectId(return_id)})
            if not return_item:
                return jsonify({"error": "Return not found"}), 404
            
            # Check if user owns this return or is admin
            user = mongo.db.users.find_one({"_id": ObjectId(user_id)})
            if not user:
                user = mongo.db.admins.find_one({"_id": ObjectId(user_id)})
            
            is_admin = user and user.get("role") == "admin"
            is_owner = str(return_item.get("userId")) == str(user_id)
            
            if not is_admin and not is_owner:
                return jsonify({"error": "Unauthorized"}), 403
            
            return_item["_id"] = str(return_item["_id"])
            return_item["userId"] = str(return_item["userId"])
            return_item["orderId"] = str(return_item["orderId"])
            return_item["productId"] = str(return_item["productId"])
            if return_item.get("createdAt"):
                return_item["createdAt"] = return_item["createdAt"].isoformat()
            
            return jsonify({
                "success": True,
                "return": return_item
            }), 200
            
        except Exception as e:
            print(f"❌ Get return details error: {str(e)}")
            return jsonify({"error": str(e)}), 500

    return app
