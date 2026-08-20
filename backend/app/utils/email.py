# app/utils/email.py

import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def send_verification_email(email, token):
    """
    Send verification email to user using Gmail SMTP
    """
    try:
        # Get email configuration from environment
        smtp_server = os.environ.get('SMTP_SERVER', 'smtp.gmail.com')
        smtp_port = int(os.environ.get('SMTP_PORT', 587))
        smtp_username = os.environ.get('EMAIL_USER')
        smtp_password = os.environ.get('EMAIL_PASSWORD')
        from_email = os.environ.get('FROM_EMAIL', smtp_username)
        
        # Check if credentials are configured
        if not smtp_username or not smtp_password:
            print("❌ Email credentials not configured in .env file")
            print("Please set EMAIL_USER and EMAIL_PASSWORD in your .env file")
            return False
        
        verification_url = f"http://localhost:5000/api/auth/verify-email/{token}"
        
        # Create email message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = 'YOGI Imitation - Verify Your Email'
        msg['From'] = from_email
        msg['To'] = email
        
        # HTML email body
        html_body = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body>
            <div style="font-family: 'Georgia', 'Times New Roman', serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f5f0; border-radius: 16px;">
                <div style="text-align: center; padding: 20px 0;">
                    <h1 style="color: #1a1a1a; font-size: 28px; margin: 0;">
                        <span style="color: #d4af37;">YOGI</span> IMITATION
                    </h1>
                    <p style="color: #999; font-size: 14px; margin: 5px 0 0;">Crafting timeless elegance</p>
                </div>
                
                <div style="background: white; padding: 35px 30px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
                    <h2 style="color: #1a1a1a; text-align: center; font-size: 24px; margin: 0 0 15px;">
                        Verify Your Email
                    </h2>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px; text-align: center;">
                        Thank you for registering with <strong>YOGI Imitation</strong>.
                    </p>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px; text-align: center;">
                        Please click the button below to verify your email address and activate your account.
                    </p>
                    
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="{verification_url}" 
                           style="display: inline-block; padding: 14px 45px; background: #d4af37; color: #1a1a1a; text-decoration: none; border-radius: 30px; font-weight: 600; font-size: 16px; transition: background 0.3s ease;">
                            Verify Email
                        </a>
                    </div>
                    
                    <p style="color: #999; font-size: 13px; text-align: center;">
                        ⏰ This link will expire in <strong>24 hours</strong>.
                    </p>
                    
                    <div style="background: #f8f5f0; padding: 15px; border-radius: 8px; margin-top: 20px;">
                        <p style="color: #999; font-size: 12px; text-align: center; margin: 0;">
                            💡 If the button doesn't work, copy and paste this link into your browser:
                        </p>
                        <p style="color: #d4af37; font-size: 12px; text-align: center; word-break: break-all; margin: 5px 0 0;">
                            {verification_url}
                        </p>
                    </div>
                </div>
                
                <div style="text-align: center; padding: 20px 0 10px;">
                    <p style="color: #999; font-size: 12px; margin: 0;">
                        If you didn't create an account with YOGI Imitation, you can safely ignore this email.
                    </p>
                    <p style="color: #ccc; font-size: 11px; margin: 10px 0 0;">
                        © 2024 YOGI Imitation. All rights reserved.
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        # Plain text fallback
        text_body = f"""
        YOGI IMITATION
        Crafting timeless elegance
        
        Verify Your Email
        -------------------
        Thank you for registering with YOGI Imitation.
        
        Please click the link below to verify your email address:
        {verification_url}
        
        This link will expire in 24 hours.
        
        If you didn't create an account with YOGI Imitation, you can safely ignore this email.
        
        © 2024 YOGI Imitation. All rights reserved.
        """
        
        # Attach both plain text and HTML versions
        part1 = MIMEText(text_body, 'plain')
        part2 = MIMEText(html_body, 'html')
        msg.attach(part1)
        msg.attach(part2)
        
        # Send email using Gmail SMTP
        print(f"📧 Sending verification email to {email}...")
        
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()  # Enable TLS encryption
        server.login(smtp_username, smtp_password)
        server.send_message(msg)
        server.quit()
        
        print(f"✅ Verification email sent successfully to {email}")
        return True
        
    except smtplib.SMTPAuthenticationError:
        print("❌ SMTP Authentication failed! Please check your email credentials.")
        print("   - If using Gmail, make sure you have enabled 2-Step Verification")
        print("   - And generated an App Password (not your regular password)")
        print("   - Check that EMAIL_USER and EMAIL_PASSWORD are correct in .env")
        return False
        
    except smtplib.SMTPException as e:
        print(f"❌ SMTP error occurred: {str(e)}")
        return False
        
    except Exception as e:
        print(f"❌ Failed to send verification email: {str(e)}")
        return False


def send_password_reset_email(email, reset_token):
    """
    Send password reset email to user
    """
    try:
        smtp_server = os.environ.get('SMTP_SERVER', 'smtp.gmail.com')
        smtp_port = int(os.environ.get('SMTP_PORT', 587))
        smtp_username = os.environ.get('EMAIL_USER')
        smtp_password = os.environ.get('EMAIL_PASSWORD')
        from_email = os.environ.get('FROM_EMAIL', smtp_username)
        
        if not smtp_username or not smtp_password:
            print("❌ Email credentials not configured")
            return False
        
        reset_url = f"http://localhost:3000/reset-password/{reset_token}"
        
        msg = MIMEMultipart('alternative')
        msg['Subject'] = 'YOGI Imitation - Reset Your Password'
        msg['From'] = from_email
        msg['To'] = email
        
        html_body = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body>
            <div style="font-family: 'Georgia', 'Times New Roman', serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f5f0; border-radius: 16px;">
                <div style="text-align: center; padding: 20px 0;">
                    <h1 style="color: #1a1a1a; font-size: 28px; margin: 0;">
                        <span style="color: #d4af37;">YOGI</span> IMITATION
                    </h1>
                </div>
                
                <div style="background: white; padding: 35px 30px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
                    <h2 style="color: #1a1a1a; text-align: center; font-size: 24px; margin: 0 0 15px;">
                        Reset Your Password
                    </h2>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px; text-align: center;">
                        We received a request to reset your password for your YOGI Imitation account.
                    </p>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px; text-align: center;">
                        Click the button below to create a new password.
                    </p>
                    
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="{reset_url}" 
                           style="display: inline-block; padding: 14px 45px; background: #d4af37; color: #1a1a1a; text-decoration: none; border-radius: 30px; font-weight: 600; font-size: 16px;">
                            Reset Password
                        </a>
                    </div>
                    
                    <p style="color: #999; font-size: 13px; text-align: center;">
                        ⏰ This link will expire in <strong>1 hour</strong>.
                    </p>
                    
                    <p style="color: #999; font-size: 12px; text-align: center; margin-top: 20px;">
                        If you didn't request a password reset, you can safely ignore this email.
                    </p>
                </div>
                
                <div style="text-align: center; padding: 20px 0 10px;">
                    <p style="color: #ccc; font-size: 11px; margin: 0;">
                        © 2024 YOGI Imitation. All rights reserved.
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_body = f"""
        YOGI IMITATION
        
        Reset Your Password
        -------------------
        We received a request to reset your password.
        
        Click the link below to create a new password:
        {reset_url}
        
        This link will expire in 1 hour.
        
        If you didn't request a password reset, you can safely ignore this email.
        
        © 2024 YOGI Imitation. All rights reserved.
        """
        
        part1 = MIMEText(text_body, 'plain')
        part2 = MIMEText(html_body, 'html')
        msg.attach(part1)
        msg.attach(part2)
        
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(smtp_username, smtp_password)
        server.send_message(msg)
        server.quit()
        
        print(f"✅ Password reset email sent to {email}")
        return True
        
    except Exception as e:
        print(f"❌ Failed to send password reset email: {str(e)}")
        return False


def send_contact_email(name, email, subject, message):
    """
    Send contact form email to admin
    """
    try:
        smtp_server = os.environ.get('SMTP_SERVER', 'smtp.gmail.com')
        smtp_port = int(os.environ.get('SMTP_PORT', 587))
        smtp_username = os.environ.get('EMAIL_USER')
        smtp_password = os.environ.get('EMAIL_PASSWORD')
        from_email = os.environ.get('FROM_EMAIL', smtp_username)
        
        # ✅ FIX: Use your Gmail as the TO email
        admin_email = os.environ.get('ADMIN_EMAIL', smtp_username)  # Send to admin's email
        
        if not smtp_username or not smtp_password:
            print("❌ Email credentials not configured")
            return False
        
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f'New Contact Form: {subject}'
        msg['From'] = from_email
        msg['To'] = admin_email  # ✅ Send to admin email, not info@yogiimitation.com
        
        # Also add reply-to so admin can reply to the user
        msg['Reply-To'] = email
        
        html_body = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f5f0; border-radius: 16px;">
            <h2 style="color: #1a1a1a; text-align: center;">New Contact Form Submission</h2>
            <div style="background: white; padding: 25px; border-radius: 12px;">
                <p><strong>Name:</strong> {name}</p>
                <p><strong>Email:</strong> {email}</p>
                <p><strong>Subject:</strong> {subject}</p>
                <p><strong>Message:</strong></p>
                <p style="color: #555; line-height: 1.8; background: #f8f5f0; padding: 15px; border-radius: 8px;">
                    {message}
                </p>
                <hr>
                <p style="color: #999; font-size: 12px;">
                    <strong>Reply to:</strong> {email}
                </p>
            </div>
        </div>
        """
        
        msg.attach(MIMEText(html_body, 'html'))
        
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(smtp_username, smtp_password)
        server.send_message(msg)
        server.quit()
        
        print(f"✅ Contact email sent to admin ({admin_email})")
        return True
        
    except Exception as e:
        print(f"❌ Failed to send contact email: {str(e)}")
        return False

# ✅ ADD THIS FUNCTION - Send OTP email for password reset
def send_otp_email(email, otp, user_name="User"):
    """
    Send OTP email for password reset
    """
    try:
        smtp_server = os.environ.get('SMTP_SERVER', 'smtp.gmail.com')
        smtp_port = int(os.environ.get('SMTP_PORT', 587))
        smtp_username = os.environ.get('EMAIL_USER')
        smtp_password = os.environ.get('EMAIL_PASSWORD')
        from_email = os.environ.get('FROM_EMAIL', smtp_username)
        
        print(f"📧 Sending OTP email to: {email}")
        print(f"📧 User: {smtp_username}")
        print(f"📧 Password set: {'Yes' if smtp_password else 'No'}")
        
        if not smtp_username or not smtp_password:
            print("❌ Email credentials not configured")
            print("   Please set EMAIL_USER and EMAIL_PASSWORD in .env file")
            return False
        
        msg = MIMEMultipart('alternative')
        msg['Subject'] = 'Password Reset OTP - YOGI IMITATION'
        msg['From'] = from_email
        msg['To'] = email
        
        html_body = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body>
            <div style="font-family: 'Georgia', 'Times New Roman', serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f5f0; border-radius: 16px;">
                <div style="text-align: center; padding: 20px 0;">
                    <h1 style="color: #1a1a1a; font-size: 28px; margin: 0;">
                        <span style="color: #d4af37;">YOGI</span> IMITATION
                    </h1>
                    <p style="color: #999; font-size: 14px; margin: 5px 0 0;">Crafting timeless elegance</p>
                </div>
                
                <div style="background: white; padding: 35px 30px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
                    <h2 style="color: #1a1a1a; text-align: center; font-size: 24px; margin: 0 0 15px;">
                        Password Reset OTP
                    </h2>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px; text-align: center;">
                        Hi <strong>{user_name}</strong>!
                    </p>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px; text-align: center;">
                        We received a request to reset your password for your YOGI Imitation account.
                        Use the OTP below to complete the password reset process.
                    </p>
                    
                    <div style="text-align: center; padding: 25px; background: #f8f5f0; border-radius: 12px; margin: 25px 0;">
                        <p style="margin: 0; font-size: 14px; color: #666; letter-spacing: 1px; font-weight: 600;">
                            YOUR ONE-TIME PASSWORD (OTP)
                        </p>
                        <p style="margin: 10px 0 0; font-size: 40px; font-weight: 700; color: #d4af37; letter-spacing: 10px; font-family: 'Courier New', monospace;">
                            {otp}
                        </p>
                    </div>
                    
                    <p style="color: #999; font-size: 13px; text-align: center;">
                        ⏰ This OTP is valid for <strong>3 minutes</strong>.
                    </p>
                    
                    <p style="color: #999; font-size: 12px; text-align: center; margin-top: 20px;">
                        If you didn't request this, please ignore this email.
                    </p>
                    
                    <div style="text-align: center; margin-top: 20px;">
                        <p style="color: #999; font-size: 12px; margin: 0;">
                            Need help? Contact us at<br>
                            <a href="mailto:info@yogiimitation.com" style="color: #d4af37; text-decoration: none;">
                                info@yogiimitation.com
                            </a>
                        </p>
                    </div>
                </div>
                
                <div style="text-align: center; padding: 20px 0 10px;">
                    <p style="color: #ccc; font-size: 11px; margin: 0;">
                        © 2024 YOGI Imitation. All rights reserved.
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_body = f"""
        YOGI IMITATION - Password Reset OTP
        ===================================
        
        Hi {user_name}!
        
        Your OTP for password reset is: {otp}
        
        This OTP is valid for 10 minutes.
        
        If you didn't request this, please ignore this email.
        
        Need help? Contact us at info@yogiimitation.com
        
        © 2024 YOGI Imitation. All rights reserved.
        """
        
        part1 = MIMEText(text_body, 'plain')
        part2 = MIMEText(html_body, 'html')
        msg.attach(part1)
        msg.attach(part2)
        
        try:
            print(f"📤 Connecting to SMTP server...")
            server = smtplib.SMTP(smtp_server, smtp_port, timeout=30)
            print(f"📤 Starting TLS...")
            server.starttls()
            print(f"📤 Logging in as {smtp_username}...")
            server.login(smtp_username, smtp_password)
            print(f"📤 Sending email...")
            server.send_message(msg)
            server.quit()
            print(f"✅ OTP email sent to {email}")
            return True
        except smtplib.SMTPAuthenticationError as auth_err:
            print(f"❌ SMTP Authentication failed: {str(auth_err)}")
            print("   - Check your EMAIL_USER and EMAIL_PASSWORD in .env")
            print("   - For Gmail, use App Password (not regular password)")
            print("   - Enable 2-Step Verification in your Google account")
            print("   - Go to: https://myaccount.google.com/apppasswords")
            return False
        except smtplib.SMTPException as smtp_err:
            print(f"❌ SMTP error: {str(smtp_err)}")
            return False
        except Exception as send_err:
            print(f"❌ Send error: {str(send_err)}")
            return False
        
    except Exception as e:
        print(f"❌ Failed to send OTP email: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

# backend/app/utils/email.py - Add this at the end

def send_order_receipt_email(order, user, order_id):
    """
    Send order receipt email to user
    """
    try:
        smtp_server = os.environ.get('MAIL_SERVER', 'smtp.gmail.com')
        smtp_port = int(os.environ.get('MAIL_PORT', 587))
        smtp_username = os.environ.get('MAIL_USERNAME')
        smtp_password = os.environ.get('MAIL_PASSWORD')
        from_email = os.environ.get('MAIL_DEFAULT_SENDER', smtp_username)
        
        if not smtp_username or not smtp_password:
            print("❌ Email credentials not configured in .env file")
            print("Please set MAIL_USERNAME and MAIL_PASSWORD in your .env file")
            return False
        
        # Build items HTML
        items_html = ""
        for item in order.get('items', []):
            item_price = item.get('finalPrice', item.get('price', 0))
            item_qty = item.get('quantity', 1)
            item_total = item_price * item_qty
            items_html += f"""
            <tr>
                <td style="padding: 10px; border-bottom: 1px solid #eee; font-family: Arial, sans-serif;">
                    <strong>{item.get('name', 'Product')}</strong>
                </td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: center; font-family: Arial, sans-serif;">
                    {item_qty}
                </td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right; font-family: Arial, sans-serif;">
                    ₹{item_price:.2f}
                </td>
                <td style="padding: 10px; border-bottom: 1px solid #eee; text-align: right; font-family: Arial, sans-serif;">
                    ₹{item_total:.2f}
                </td>
            </tr>
            """
        
        # Get user name
        user_name = user.get('fullName', 'Customer')
        
        # Shipping address
        address = order.get('shippingAddress', {})
        address_text = f"""
            {address.get('fullName', '')}<br>
            {address.get('address', '')}<br>
            {address.get('city', '')} {address.get('state', '')}<br>
            {address.get('pincode', '')}<br>
            Phone: {address.get('phone', '')}
        """
        
        # Payment method
        payment_method = order.get('paymentMethod', 'cod').upper()
        
        # Order status
        status = order.get('status', 'pending').capitalize()
        
        # Format date
        from datetime import datetime
        created_at = order.get('createdAt')
        if isinstance(created_at, datetime):
            order_date = created_at.strftime('%d %b %Y, %I:%M %p')
        else:
            order_date = str(created_at)
        
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f'Order Confirmation #{order_id} - YOGI IMITATION'
        msg['From'] = from_email
        msg['To'] = user.get('email')
        
        html_body = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body>
            <div style="font-family: 'Georgia', 'Times New Roman', serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f5f0; border-radius: 16px;">
                <div style="text-align: center; padding: 20px 0;">
                    <h1 style="color: #1a1a1a; font-size: 28px; margin: 0;">
                        <span style="color: #d4af37;">YOGI</span> IMITATION
                    </h1>
                    <p style="color: #999; font-size: 14px; margin: 5px 0 0;">Luxury Looks, Affordable Style</p>
                </div>
                
                <div style="background: white; padding: 30px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
                    <h2 style="color: #1a1a1a; text-align: center; font-size: 22px; margin: 0 0 5px;">
                        Order Confirmation
                    </h2>
                    <p style="text-align: center; color: #999; font-size: 14px; margin: 0;">
                        Order #{order_id} • {order_date}
                    </p>
                    
                    <div style="text-align: center; margin: 20px 0; padding: 15px; background: #f8f5f0; border-radius: 8px;">
                        <p style="margin: 0; color: #555; font-size: 15px;">
                            Thank you, <strong>{user_name}</strong>! Your order has been placed successfully. ❤️
                        </p>
                    </div>
                    
                    <div style="margin: 20px 0;">
                        <span style="display: inline-block; padding: 4px 16px; border-radius: 20px; font-size: 13px; font-weight: 600; background: #e8f5e9; color: #1b5e20;">
                            {status}
                        </span>
                    </div>
                    
                    <h3 style="color: #1a1a1a; margin: 20px 0 10px;">📦 Order Items</h3>
                    <table style="width: 100%; border-collapse: collapse; margin: 10px 0 20px;">
                        <thead>
                            <tr style="background: #f8f5f0;">
                                <th style="padding: 10px; text-align: left; font-size: 13px; color: #666;">Product</th>
                                <th style="padding: 10px; text-align: center; font-size: 13px; color: #666;">Qty</th>
                                <th style="padding: 10px; text-align: right; font-size: 13px; color: #666;">Price</th>
                                <th style="padding: 10px; text-align: right; font-size: 13px; color: #666;">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items_html}
                            <tr style="background: #f8f5f0; font-weight: 600;">
                                <td colspan="3" style="padding: 12px; text-align: right;">Subtotal</td>
                                <td style="padding: 12px; text-align: right;">₹{order.get('totalAmount', 0):.2f}</td>
                            </tr>
                            <tr style="background: #f8f5f0; font-weight: 600;">
                                <td colspan="3" style="padding: 12px; text-align: right;">Shipping</td>
                                <td style="padding: 12px; text-align: right;">FREE</td>
                            </tr>
                            <tr style="background: #d4af37; font-weight: 700; color: white;">
                                <td colspan="3" style="padding: 12px; text-align: right; font-size: 18px;">Grand Total</td>
                                <td style="padding: 12px; text-align: right; font-size: 20px;">₹{order.get('totalAmount', 0):.2f}</td>
                            </tr>
                        </tbody>
                    </table>
                    
                    <div style="display: flex; flex-wrap: wrap; gap: 15px; margin: 20px 0;">
                        <div style="flex: 1; min-width: 150px; background: #faf8f6; padding: 15px; border-radius: 8px;">
                            <h4 style="margin: 0 0 8px; color: #666; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px;">👤 Customer</h4>
                            <p style="margin: 0; color: #1a1a1a; font-size: 14px; line-height: 1.6;">
                                {user_name}<br>
                                {user.get('email', '')}
                            </p>
                        </div>
                        <div style="flex: 1; min-width: 150px; background: #faf8f6; padding: 15px; border-radius: 8px;">
                            <h4 style="margin: 0 0 8px; color: #666; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px;">📦 Shipping</h4>
                            <p style="margin: 0; color: #1a1a1a; font-size: 14px; line-height: 1.6;">
                                {address_text}
                            </p>
                        </div>
                        <div style="flex: 1; min-width: 150px; background: #faf8f6; padding: 15px; border-radius: 8px;">
                            <h4 style="margin: 0 0 8px; color: #666; font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px;">💳 Payment</h4>
                            <p style="margin: 0; color: #1a1a1a; font-size: 14px;">
                                Method: {payment_method}
                            </p>
                        </div>
                    </div>
                    
                    <div style="text-align: center; padding: 15px; background: #f8f5f0; border-radius: 8px; margin-top: 10px;">
                        <p style="margin: 0; color: #666; font-size: 13px;">
                            🔍 Track your order in the <strong>YOGI IMITATION</strong> app
                        </p>
                    </div>
                </div>
                
                <div style="text-align: center; padding: 20px 0 10px;">
                    <p style="color: #999; font-size: 12px; margin: 0;">
                        This is a system-generated email. Please do not reply.
                    </p>
                    <p style="color: #ccc; font-size: 11px; margin: 10px 0 0;">
                        © 2024 YOGI Imitation. All rights reserved.
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        # Plain text version
        text_body = f"""
        YOGI IMITATION - Order Confirmation
        ===================================
        Order #{order_id}
        {order_date}
        
        Thank you, {user_name}! Your order has been placed successfully.
        
        ORDER SUMMARY:
        ---------------
        Total: ₹{order.get('totalAmount', 0):.2f}
        
        Payment Method: {payment_method}
        
        Track your order in the YOGI IMITATION app.
        
        © 2024 YOGI Imitation. All rights reserved.
        """
        
        part1 = MIMEText(text_body, 'plain')
        part2 = MIMEText(html_body, 'html')
        msg.attach(part1)
        msg.attach(part2)
        
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(smtp_username, smtp_password)
        server.send_message(msg)
        server.quit()
        
        print(f"✅ Order receipt email sent to {user.get('email')}")
        return True
        
    except smtplib.SMTPAuthenticationError:
        print("❌ SMTP Authentication failed! Please check your email credentials.")
        print("   - If using Gmail, make sure you have enabled 2-Step Verification")
        print("   - And generated an App Password (not your regular password)")
        return False
    except Exception as e:
        print(f"❌ Failed to send order receipt email: {str(e)}")
        return False

# backend/app/utils/email.py - Replace the send_otp_sms function with this:

def send_otp_sms(phone_number, otp, user_name="User"):

    """
    Send OTP via SMS using MSG91 (Indian SMS service)
    """
    try:
        import requests
        
        # Get MSG91 credentials from environment
        auth_key = os.environ.get('MSG91_AUTH_KEY')
        sender_id = os.environ.get('MSG91_SENDER_ID', 'YOGIIT')
        template_id = os.environ.get('MSG91_TEMPLATE_ID')
        
        print(f"📱 Sending SMS to: {phone_number}")
        print(f"📱 Sender ID: {sender_id}")
        print(f"📱 Template ID: {template_id}")
        print(f"📱 Auth Key: {'SET' if auth_key else 'NOT SET'}")
        
        if not auth_key:
            print("❌ MSG91 AUTH_KEY not configured in .env file")
            print("   Please set MSG91_AUTH_KEY in your .env file")
            return False
        
        if not template_id:
            print("❌ MSG91 TEMPLATE_ID not configured in .env file")
            print("   Please set MSG91_TEMPLATE_ID in your .env file")
            return False
        
        # Clean phone number - remove any non-digit characters
        phone = ''.join(filter(str.isdigit, phone_number))
        
        # If it's a 10-digit number, add 91 (India country code)
        if len(phone) == 10:
            phone = '91' + phone
        elif len(phone) == 12 and phone.startswith('91'):
            phone = phone
        else:
            phone = phone
        
        print(f"📱 Cleaned phone: {phone}")
        
        # MSG91 API endpoint for flow (template-based)
        url = "https://api.msg91.com/api/v5/flow/"
        
        payload = {
            "sender": sender_id,
            "mobiles": phone,
            "template_id": template_id,
            "variables": {
                "OTP": otp,
                "NAME": user_name
            }
        }
        
        headers = {
            "authkey": auth_key,
            "Content-Type": "application/json"
        }
        
        print(f"📤 Sending request to MSG91...")
        
        response = requests.post(url, json=payload, headers=headers, timeout=30)
        
        print(f"📊 Response status: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            print(f"📊 MSG91 Response: {result}")
            
            if result.get('type') == 'success':
                print(f"✅ SMS sent successfully to {phone_number}")
                return True
            else:
                print(f"❌ MSG91 error: {result}")
                return False
        else:
            print(f"❌ MSG91 error: {response.text}")
            return False
            
    except ImportError:
        print("❌ requests package not installed. Please run: pip install requests")
        return False
    except requests.exceptions.Timeout:
        print("❌ MSG91 request timed out")
        return False
    except requests.exceptions.RequestException as e:
        print(f"❌ MSG91 request error: {str(e)}")
        return False
    except Exception as e:
        print(f"❌ Failed to send SMS: {str(e)}")
        import traceback
        traceback.print_exc()
        return False

def send_contact_reply_email(to_email, user_name, subject, original_query, reply, admin_name="Admin"):
    """
    Send reply email to user when admin responds to their contact message
    """
    try:
        smtp_server = os.environ.get('SMTP_SERVER', 'smtp.gmail.com')
        smtp_port = int(os.environ.get('SMTP_PORT', 587))
        smtp_username = os.environ.get('EMAIL_USER')
        smtp_password = os.environ.get('EMAIL_PASSWORD')
        from_email = os.environ.get('FROM_EMAIL', smtp_username)
        
        if not smtp_username or not smtp_password:
            print("❌ Email credentials not configured")
            return False
        
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f'Re: {subject} - YOGI IMITATION Support'
        msg['From'] = from_email
        msg['To'] = to_email
        
        html_body = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body>
            <div style="font-family: 'Georgia', 'Times New Roman', serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f5f0; border-radius: 16px;">
                <div style="text-align: center; padding: 20px 0;">
                    <h1 style="color: #1a1a1a; font-size: 28px; margin: 0;">
                        <span style="color: #d4af37;">YOGI</span> IMITATION
                    </h1>
                    <p style="color: #999; font-size: 14px; margin: 5px 0 0;">Crafting timeless elegance</p>
                </div>
                
                <div style="background: white; padding: 35px 30px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
                    <h2 style="color: #1a1a1a; font-size: 22px; margin: 0 0 15px;">
                        Support Response
                    </h2>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px;">
                        Hi <strong>{user_name}</strong>!
                    </p>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px;">
                        Thank you for contacting YOGI Imitation. Here is the response from our team:
                    </p>
                    
                    <div style="background: #f8f5f0; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #d4af37;">
                        <p style="margin: 0; color: #333; font-size: 15px; line-height: 1.8;">
                            {reply}
                        </p>
                        <p style="margin: 10px 0 0; color: #999; font-size: 13px;">
                            - {admin_name}, YOGI Imitation Team
                        </p>
                    </div>
                    
                    <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
                        <p style="margin: 0; color: #666; font-size: 13px;">
                            <strong>Your original query:</strong>
                        </p>
                        <p style="margin: 5px 0 0; color: #555; font-size: 14px; line-height: 1.6; font-style: italic;">
                            "{original_query}"
                        </p>
                    </div>
                    
                    <div style="text-align: center; margin-top: 25px;">
                        <p style="color: #999; font-size: 13px; margin: 0;">
                            If you have any further questions, feel free to reply to this email.
                        </p>
                    </div>
                </div>
                
                <div style="text-align: center; padding: 20px 0 10px;">
                    <p style="color: #999; font-size: 12px; margin: 0;">
                        This is a system-generated email. Please do not reply.
                    </p>
                    <p style="color: #ccc; font-size: 11px; margin: 10px 0 0;">
                        © 2024 YOGI Imitation. All rights reserved.
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        text_body = f"""
        YOGI IMITATION - Support Response
        ==================================
        
        Hi {user_name}!
        
        Thank you for contacting YOGI Imitation. Here is our response:
        
        ---
        {reply}
        ---
        - {admin_name}, YOGI Imitation Team
        
        Your original query:
        "{original_query}"
        
        If you have any further questions, feel free to reply to this email.
        
        © 2024 YOGI Imitation. All rights reserved.
        """
        
        part1 = MIMEText(text_body, 'plain')
        part2 = MIMEText(html_body, 'html')
        msg.attach(part1)
        msg.attach(part2)
        
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(smtp_username, smtp_password)
        server.send_message(msg)
        server.quit()
        
        print(f"✅ Reply email sent to {to_email}")
        return True
        
    except Exception as e:
        print(f"❌ Failed to send reply email: {str(e)}")
        return False

def send_return_request_email(return_data, user, return_id):
    """
    Send return request confirmation email to user (not admin)
    """
    try:
        smtp_server = os.environ.get('SMTP_SERVER', 'smtp.gmail.com')
        smtp_port = int(os.environ.get('SMTP_PORT', 587))
        smtp_username = os.environ.get('EMAIL_USER')
        smtp_password = os.environ.get('EMAIL_PASSWORD')
        from_email = os.environ.get('FROM_EMAIL', smtp_username)
        
        if not smtp_username or not smtp_password:
            print("❌ Email credentials not configured")
            return False
        
        user_email = user.get('email', '')
        if not user_email:
            print("❌ No user email found")
            return False
        
        user_name = user.get('fullName', 'Customer')
        
        msg = MIMEMultipart('alternative')
        msg['Subject'] = f'Return Request Confirmation - YOGI IMITATION'
        msg['From'] = from_email
        msg['To'] = user_email
        
        html_body = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body>
            <div style="font-family: 'Georgia', 'Times New Roman', serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f5f0; border-radius: 16px;">
                <div style="text-align: center; padding: 20px 0;">
                    <h1 style="color: #1a1a1a; font-size: 28px; margin: 0;">
                        <span style="color: #d4af37;">YOGI</span> IMITATION
                    </h1>
                    <p style="color: #999; font-size: 14px; margin: 5px 0 0;">Luxury Looks, Affordable Style</p>
                </div>
                
                <div style="background: white; padding: 35px 30px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
                    <h2 style="color: #1a1a1a; text-align: center; font-size: 22px; margin: 0 0 15px;">
                        Return Request Received
                    </h2>
                    
                    <div style="text-align: center; margin: 20px 0; padding: 15px; background: #f8f5f0; border-radius: 8px;">
                        <p style="margin: 0; color: #555; font-size: 15px;">
                            Dear <strong>{user_name}</strong>,
                        </p>
                    </div>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px;">
                        Thank you for contacting us regarding your product return request.
                    </p>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px;">
                        We have successfully received your return request and our team is currently reviewing the details. We will verify the information provided and update you on the status of your request as soon as possible.
                    </p>
                    
                    <div style="background: #f8f5f0; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #d4af37;">
                        <p style="margin: 0; color: #1a1a1a; font-weight: 600; font-size: 14px;">Return Request Details:</p>
                        <p style="margin: 8px 0 0; color: #555; font-size: 14px;">
                            <strong>Return ID:</strong> #{return_id[:8]}<br>
                            <strong>Product:</strong> {return_data.get('productName', 'Product')}<br>
                            <strong>Quantity:</strong> {return_data.get('quantity', 1)}<br>
                            <strong>Reason:</strong> {return_data.get('reason', 'N/A')}
                        </p>
                    </div>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px;">
                        If your return request is approved, you will receive further instructions regarding the return process, including shipping details and the expected timeline for your refund or replacement.
                    </p>
                    
                    <p style="color: #555; line-height: 1.8; font-size: 15px;">
                        If we require any additional information, we will reach out to you via email.
                    </p>
                    
                    <div style="text-align: center; margin: 25px 0; padding: 20px; background: #f8f5f0; border-radius: 8px;">
                        <p style="margin: 0; color: #666; font-size: 13px; line-height: 1.8;">
                            <strong>Thank you for your patience and for choosing us.</strong><br>
                            We appreciate your trust and look forward to assisting you.
                        </p>
                    </div>
                    
                    <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
                    
                    <div style="text-align: center;">
                        <p style="color: #1a1a1a; font-size: 15px; font-weight: 600; margin: 0;">
                            Kind regards,
                        </p>
                        <p style="color: #1a1a1a; font-size: 14px; margin: 5px 0 0;">
                            <strong>Customer Support Team</strong>
                        </p>
                        <p style="color: #d4af37; font-size: 14px; margin: 2px 0 0; font-weight: 600;">
                            Yogi Imitation Jewellery
                        </p>
                        <p style="color: #999; font-size: 12px; margin: 10px 0 0;">
                            📧 <a href="mailto:support@yogiimitation.com" style="color: #d4af37; text-decoration: none;">support@yogiimitation.com</a>
                        </p>
                    </div>
                </div>
                
                <div style="text-align: center; padding: 20px 0 10px;">
                    <p style="color: #999; font-size: 12px; margin: 0;">
                        This is a system-generated email. Please do not reply.
                    </p>
                    <p style="color: #ccc; font-size: 11px; margin: 10px 0 0;">
                        © 2024 YOGI Imitation. All rights reserved.
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        # Plain text version
        text_body = f"""
        YOGI IMITATION - Return Request Confirmation
        =============================================
        
        Dear {user_name},
        
        Thank you for contacting us regarding your product return request.
        
        We have successfully received your return request and our team is currently reviewing the details. We will verify the information provided and update you on the status of your request as soon as possible.
        
        Return Request Details:
        ------------------------
        Return ID: #{return_id[:8]}
        Product: {return_data.get('productName', 'Product')}
        Quantity: {return_data.get('quantity', 1)}
        Reason: {return_data.get('reason', 'N/A')}
        
        If your return request is approved, you will receive further instructions regarding the return process, including shipping details and the expected timeline for your refund or replacement.
        
        If we require any additional information, we will reach out to you via email.
        
        Thank you for your patience and for choosing us. We appreciate your trust and look forward to assisting you.
        
        Kind regards,
        Customer Support Team
        Yogi Imitation Jewellery
        
        © 2024 YOGI Imitation. All rights reserved.
        """
        
        part1 = MIMEText(text_body, 'plain')
        part2 = MIMEText(html_body, 'html')
        msg.attach(part1)
        msg.attach(part2)
        
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(smtp_username, smtp_password)
        server.send_message(msg)
        server.quit()
        
        print(f"✅ Return confirmation email sent to {user_email}")
        return True
        
    except Exception as e:
        print(f"❌ Failed to send return confirmation email: {str(e)}")
        return False

def send_return_status_email(return_data, new_status, admin_note=""):
    """
    Send return status update email to user with refund amount
    """
    try:
        smtp_server = os.environ.get('SMTP_SERVER', 'smtp.gmail.com')
        smtp_port = int(os.environ.get('SMTP_PORT', 587))
        smtp_username = os.environ.get('EMAIL_USER')
        smtp_password = os.environ.get('EMAIL_PASSWORD')
        from_email = os.environ.get('FROM_EMAIL', smtp_username)
        
        if not smtp_username or not smtp_password:
            print("❌ Email credentials not configured")
            return False
        
        user_email = return_data.get('userEmail', '')
        if not user_email:
            print("❌ No user email found")
            return False
        
        # Get refund amount from return_data
        refund_amount = return_data.get('refundAmount', return_data.get('productPrice', 0))
        
        status_messages = {
            'approved': '✅ Your return request has been approved! We will process your refund shortly.',
            'rejected': '❌ Your return request has been reviewed and rejected. Please contact support for more details.',
            'completed': '🎉 Your return has been completed. Refund has been processed.'
        }
        
        status_colors = {
            'approved': '#4caf50',
            'rejected': '#f44336',
            'completed': '#2196f3',
            'pending': '#ff9800'
        }
        
        # Build refund amount HTML
        refund_html = ""
        if new_status.lower() in ['approved', 'completed'] and refund_amount:
            refund_html = f"""
                <div style="background: #e8f5e9; padding: 15px; border-radius: 8px; margin: 10px 0;">
                    <p style="margin: 0; color: #2e7d32; font-size: 16px; font-weight: 600;">
                        💰 Refund Amount: ₹{refund_amount}
                    </p>
                </div>
            """
        elif new_status.lower() == 'rejected':
            refund_html = """
                <div style="background: #ffebee; padding: 15px; border-radius: 8px; margin: 10px 0;">
                    <p style="margin: 0; color: #c62828; font-size: 16px; font-weight: 600;">
                        ❌ No refund will be issued for this return.
                    </p>
                </div>
            """
        
        msg = MIMEMultipart('alternative')
        msg['Subject'] = 'Return Request ' + new_status.upper() + ' - #' + str(return_data.get("_id"))[:8]
        msg['From'] = from_email
        msg['To'] = user_email
        
        admin_note_html = ""
        if admin_note:
            admin_note_html = '<p style="margin: 10px 0 0; color: #666; font-style: italic;"><strong>Admin Note:</strong> ' + admin_note + '</p>'
        
        html_body = """
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f5f0; border-radius: 16px;">
            <h2 style="color: #1a1a1a; text-align: center;">Return Request Update</h2>
            <div style="background: white; padding: 25px; border-radius: 12px;">
                <p><strong>Return ID:</strong> #{0}</p>
                <p><strong>Product:</strong> {1}</p>
                <p><strong>Status:</strong> 
                    <span style="background: {2}; color: white; padding: 4px 12px; border-radius: 20px; font-weight: 600; font-size: 13px;">
                        {3}
                    </span>
                </p>
                {4}
                <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 15px 0;">
                    <p style="margin: 0; color: #333;">
                        {5}
                    </p>
                    {6}
                </div>
                <hr>
                <p style="color: #999; font-size: 12px; text-align: center;">
                    If you have any questions, please contact our support team.
                </p>
            </div>
        </div>
        """.format(
            str(return_data.get("_id"))[:8],
            return_data.get('productName', 'Product'),
            status_colors.get(new_status, '#999'),
            new_status.upper(),
            refund_html,
            status_messages.get(new_status, 'Your return request has been updated.'),
            admin_note_html
        )
        
        msg.attach(MIMEText(html_body, 'html'))
        
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(smtp_username, smtp_password)
        server.send_message(msg)
        server.quit()
        
        print("✅ Return status email sent to " + user_email)
        return True
        
    except Exception as e:
        print("❌ Failed to send return status email: " + str(e))
        return False