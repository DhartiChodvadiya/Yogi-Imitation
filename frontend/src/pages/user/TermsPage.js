// frontend/src/pages/user/TermsPage.js

import React from 'react';
import { Link } from 'react-router-dom';

function TermsPage() {
  return (
    <div style={{
      maxWidth: '1000px',
      margin: '0 auto',
      padding: '0 20px',
      width: '100%',
      boxSizing: 'border-box',
    }}>
      {/* Hero Section */}
      <div style={{
        marginBottom: '40px',
        padding: '40px 0 30px',
        textAlign: 'center',
        borderBottom: '1px solid #f0ebe5',
      }}>
        <span style={{
          color: '#d4af37',
          fontSize: '12px',
          letterSpacing: '6px',
          textTransform: 'uppercase',
          fontWeight: '600',
        }}>
          Legal
        </span>
        <h1 style={{
          fontSize: 'clamp(32px, 4vw, 44px)',
          fontFamily: "'Playfair Display', serif",
          color: '#1a1a1a',
          margin: '10px 0 15px',
          fontWeight: '700',
          letterSpacing: '-0.5px',
        }}>
          Terms & Conditions
        </h1>
        <p style={{
          fontSize: 'clamp(15px, 1.2vw, 17px)',
          color: '#888',
          maxWidth: '550px',
          margin: '0 auto',
          lineHeight: '1.7',
        }}>
          Please read these terms carefully before using our website and services.
        </p>
        <div style={{
          marginTop: '15px',
          fontSize: '13px',
          color: '#999',
        }}>
          Last Updated: July 2024
        </div>
      </div>

      {/* Table of Contents */}
      <div style={{
        background: '#faf8f6',
        padding: '25px 30px',
        borderRadius: '12px',
        marginBottom: '40px',
        border: '1px solid #f0ebe5',
      }}>
        <h3 style={{
          fontSize: '16px',
          fontWeight: '600',
          color: '#1a1a1a',
          margin: '0 0 12px',
        }}>
          Table of Contents
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '8px 20px',
        }}>
          {[
            { id: 'acceptance', label: 'Acceptance of Terms' },
            { id: 'account', label: 'Account Registration' },
            { id: 'purchases', label: 'Orders & Purchases' },
            { id: 'pricing', label: 'Pricing & Payment' },
            { id: 'shipping', label: 'Shipping & Delivery' },
            { id: 'returns', label: 'Returns & Refunds' },
            { id: 'intellectual', label: 'Intellectual Property' },
            { id: 'user-content', label: 'User Content' },
            { id: 'limitations', label: 'Limitations of Liability' },
            { id: 'governing', label: 'Governing Law' },
            { id: 'changes', label: 'Changes to Terms' },
            { id: 'contact', label: 'Contact Us' },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={{
                color: '#555',
                textDecoration: 'none',
                fontSize: '14px',
                padding: '4px 0',
                transition: 'color 0.3s ease',
                borderBottom: '1px solid transparent',
              }}
              onMouseEnter={(e) => {
                e.target.style.color = '#d4af37';
                e.target.style.borderBottomColor = '#d4af37';
              }}
              onMouseLeave={(e) => {
                e.target.style.color = '#555';
                e.target.style.borderBottomColor = 'transparent';
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Content Sections */}
      <div style={{
        marginBottom: '50px',
      }}>
        {/* Section 1 */}
        <div id="acceptance" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            1. Acceptance of Terms
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            By accessing or using the Yogi Imitation website, you agree to be bound by these Terms and Conditions. If you do not agree to all the terms and conditions, you may not access or use our services.
          </p>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
          }}>
            These terms apply to all visitors, users, and others who access or use our website and services.
          </p>
        </div>

        {/* Section 2 */}
        <div id="account" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            2. Account Registration
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            When you create an account with us, you must provide accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials.
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>You must be at least 18 years old to create an account</li>
            <li>You are responsible for all activities under your account</li>
            <li>You agree to notify us immediately of any unauthorized use</li>
            <li>We reserve the right to refuse service or terminate accounts</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div id="purchases" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            3. Orders & Purchases
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            All orders placed through our website are subject to product availability and our confirmation.
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>We reserve the right to refuse or cancel any order at our discretion</li>
            <li>Order confirmation emails are sent once your order is processed</li>
            <li>We may limit quantities purchased per customer</li>
            <li>Product images are for illustrative purposes only</li>
          </ul>
        </div>

        {/* Section 4 */}
        <div id="pricing" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            4. Pricing & Payment
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            All prices are listed in Indian Rupees (₹) and are inclusive of applicable taxes unless otherwise stated.
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>We accept payments via UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery</li>
            <li>Prices are subject to change without prior notice</li>
            <li>Promotional offers and discounts are subject to specific terms</li>
            <li>We use Razorpay for secure payment processing</li>
          </ul>
        </div>

        {/* Section 5 */}
        <div id="shipping" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            5. Shipping & Delivery
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            We ship orders across India through trusted courier partners.
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>Free shipping on all orders above ₹999</li>
            <li>Orders are processed within 1-2 business days</li>
            <li>Delivery typically takes 3-5 business days</li>
            <li>You will receive a tracking number via email</li>
            <li>We are not responsible for delays beyond our control</li>
          </ul>
        </div>

        {/* Section 6 */}
        <div id="returns" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            6. Returns & Refunds
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            We offer a 7-day return policy on all products.
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>Products must be unused and in original packaging</li>
            <li>Return shipping costs are borne by the customer</li>
            <li>Refunds are processed within 7-10 business days</li>
            <li>Lifetime exchange is available on all products</li>
            <li>Custom orders are non-refundable</li>
          </ul>
        </div>

        {/* Section 7 */}
        <div id="intellectual" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            7. Intellectual Property
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            All content on this website, including text, images, logos, and designs, is the property of Yogi Imitation and is protected by copyright and intellectual property laws.
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>You may not copy, reproduce, or distribute any content without permission</li>
            <li>Yogi Imitation is a registered trademark</li>
            <li>Unauthorized use of our intellectual property is prohibited</li>
          </ul>
        </div>

        {/* Section 8 */}
        <div id="user-content" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            8. User Content
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            By posting reviews, comments, or any content on our website, you grant us a license to use, modify, and display that content.
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>You retain ownership of your content</li>
            <li>We reserve the right to remove inappropriate content</li>
            <li>Content must not be defamatory or offensive</li>
            <li>We may use reviews for promotional purposes</li>
          </ul>
        </div>

        {/* Section 9 */}
        <div id="limitations" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            9. Limitations of Liability
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            To the maximum extent permitted by law, Yogi Imitation shall not be liable for any indirect, incidental, or consequential damages.
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>We are not responsible for website interruptions or errors</li>
            <li>Product descriptions are for general information only</li>
            <li>We are not liable for damages from product use</li>
            <li>Our liability is limited to the purchase price of products</li>
          </ul>
        </div>

        {/* Section 10 */}
        <div id="governing" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            10. Governing Law
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
          }}>
            These terms are governed by the laws of India. Any disputes arising from these terms will be subject to the exclusive jurisdiction of the courts in Surat, Gujarat.
          </p>
        </div>

        {/* Section 11 */}
        <div id="changes" style={{
          scrollMarginTop: '20px',
          marginBottom: '35px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            11. Changes to Terms
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
          }}>
            We reserve the right to update these Terms and Conditions at any time. Changes will be effective immediately upon posting. We encourage you to review these terms periodically.
          </p>
        </div>

        {/* Section 12 */}
        <div id="contact" style={{
          scrollMarginTop: '20px',
        }}>
          <h2 style={{
            fontSize: 'clamp(20px, 2vw, 26px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '0 0 12px',
            paddingBottom: '8px',
            borderBottom: '2px solid #f0ebe5',
          }}>
            12. Contact Us
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            If you have any questions about these Terms and Conditions, please contact us:
          </p>
          <div style={{
            background: '#faf8f6',
            padding: '20px 25px',
            borderRadius: '12px',
            border: '1px solid #f0ebe5',
          }}>
            <p style={{
              margin: '0 0 6px',
              color: '#333',
              fontSize: '15px',
            }}>
              <strong>📧 Email:</strong> <a href="mailto:info@yogiimitation.com" style={{ color: '#d4af37', textDecoration: 'none' }}>info@yogiimitation.com</a>
            </p>
            <p style={{
              margin: '0 0 6px',
              color: '#333',
              fontSize: '15px',
            }}>
              <strong>📞 Phone:</strong> <a href="tel:+919624446000" style={{ color: '#d4af37', textDecoration: 'none' }}>+91 96244 46000</a>
            </p>
            <p style={{
              margin: 0,
              color: '#333',
              fontSize: '15px',
            }}>
              <strong>📍 Address:</strong> G 98, Sumeru City Mall, Sudama Chowk, Mota Varachha, Surat, Gujarat 395006
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div style={{
        borderTop: '1px solid #f0ebe5',
        paddingTop: '25px',
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        marginBottom: '30px',
      }}>
        <Link to="/" style={{
          color: '#666',
          textDecoration: 'none',
          fontSize: '14px',
          transition: 'color 0.3s ease',
        }}
        onMouseEnter={(e) => e.target.style.color = '#d4af37'}
        onMouseLeave={(e) => e.target.style.color = '#666'}
        >
          ← Home
        </Link>
        <Link to="/faq" style={{
          color: '#666',
          textDecoration: 'none',
          fontSize: '14px',
          transition: 'color 0.3s ease',
        }}
        onMouseEnter={(e) => e.target.style.color = '#d4af37'}
        onMouseLeave={(e) => e.target.style.color = '#666'}
        >
          FAQ
        </Link>
        <Link to="/privacy" style={{
          color: '#666',
          textDecoration: 'none',
          fontSize: '14px',
          transition: 'color 0.3s ease',
        }}
        onMouseEnter={(e) => e.target.style.color = '#d4af37'}
        onMouseLeave={(e) => e.target.style.color = '#666'}
        >
          Privacy Policy
        </Link>
        <Link to="/contact" style={{
          color: '#666',
          textDecoration: 'none',
          fontSize: '14px',
          transition: 'color 0.3s ease',
        }}
        onMouseEnter={(e) => e.target.style.color = '#d4af37'}
        onMouseLeave={(e) => e.target.style.color = '#666'}
        >
          Contact Us
        </Link>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .faq-hero {
            padding: 30px 0 !important;
          }
        }
      `}</style>
    </div>
  );
}

export default TermsPage;