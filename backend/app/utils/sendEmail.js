// backend/utils/sendEmail.js

const nodemailer = require('nodemailer');

const sendVerificationEmail = async (email, token) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  const verificationUrl = `http://localhost:5000/api/auth/verify-email/${token}`;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'YOGI Imitation - Verify Your Email',
    html: `
      <div style="font-family: 'Playfair Display', serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f8f5f0; border-radius: 16px;">
        <h1 style="color: #1a1a1a; text-align: center;">
          <span style="color: #d4af37;">YOGI</span> IMITATION
        </h1>
        <div style="background: white; padding: 30px; border-radius: 12px; text-align: center;">
          <h2 style="color: #1a1a1a;">Verify Your Email</h2>
          <p style="color: #666; line-height: 1.6;">
            Thank you for registering with YOGI Imitation. Please click the button below to verify your email address.
          </p>
          <a href="${verificationUrl}" 
             style="display: inline-block; padding: 14px 40px; background: #d4af37; color: #1a1a1a; text-decoration: none; border-radius: 30px; font-weight: 600; margin: 20px 0;">
            Verify Email
          </a>
          <p style="color: #999; font-size: 14px;">
            This link will expire in 24 hours.
          </p>
          <p style="color: #999; font-size: 12px; margin-top: 20px;">
            If you didn't create an account with YOGI Imitation, you can safely ignore this email.
          </p>
        </div>
        <p style="text-align: center; color: #999; font-size: 12px; margin-top: 20px;">
          © 2024 YOGI Imitation. All rights reserved.
        </p>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};