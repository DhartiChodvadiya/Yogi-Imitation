// frontend/src/pages/user/PrivacyPage.js

import React from 'react';
import { Link } from 'react-router-dom';

function PrivacyPage() {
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
          Privacy Policy
        </span>
        <h1 style={{
          fontSize: 'clamp(32px, 4vw, 44px)',
          fontFamily: "'Playfair Display', serif",
          color: '#1a1a1a',
          margin: '10px 0 15px',
          fontWeight: '700',
          letterSpacing: '-0.5px',
        }}>
          Your Privacy Matters
        </h1>
        <p style={{
          fontSize: 'clamp(15px, 1.2vw, 17px)',
          color: '#888',
          maxWidth: '550px',
          margin: '0 auto',
          lineHeight: '1.7',
        }}>
          At Yogi Imitation, we are committed to protecting your privacy and ensuring the security of your personal information.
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
            { id: 'information', label: 'Information We Collect' },
            { id: 'usage', label: 'How We Use Your Information' },
            { id: 'cookies', label: 'Cookies & Tracking' },
            { id: 'sharing', label: 'Information Sharing' },
            { id: 'security', label: 'Data Security' },
            { id: 'rights', label: 'Your Rights' },
            { id: 'changes', label: 'Policy Changes' },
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
        <div id="information" style={{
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
            Information We Collect
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            We collect information you provide directly to us when you:
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>Create an account on our website</li>
            <li>Place an order or make a purchase</li>
            <li>Subscribe to our newsletter</li>
            <li>Contact our customer support</li>
            <li>Participate in surveys or promotions</li>
            <li>Submit product reviews or feedback</li>
          </ul>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
          }}>
            <strong>The information we collect includes:</strong> your name, email address, phone number, shipping address, payment information, and browsing preferences.
          </p>
        </div>

        {/* Section 2 */}
        <div id="usage" style={{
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
            How We Use Your Information
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            We use the information we collect to:
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>Process and fulfill your orders</li>
            <li>Communicate with you about your orders and account</li>
            <li>Send you promotional offers and updates (with your consent)</li>
            <li>Improve our products and services</li>
            <li>Personalize your shopping experience</li>
            <li>Prevent fraud and enhance security</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div id="cookies" style={{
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
            Cookies & Tracking
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            We use cookies and similar tracking technologies to:
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li>Remember your preferences and login status</li>
            <li>Understand how you interact with our website</li>
            <li>Deliver personalized content and advertisements</li>
            <li>Analyze and improve our website performance</li>
          </ul>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
          }}>
            You can control cookie preferences through your browser settings. However, disabling cookies may affect your experience on our website.
          </p>
        </div>

        {/* Section 4 */}
        <div id="sharing" style={{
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
            Information Sharing
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            We do not sell your personal information. We may share your information with:
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li><strong>Service Providers:</strong> Payment processors, shipping partners, and email service providers</li>
            <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
            <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
          </ul>
        </div>

        {/* Section 5 */}
        <div id="security" style={{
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
            Data Security
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            We implement robust security measures to protect your personal information:
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li><strong>Encryption:</strong> SSL/TLS encryption for all data transmission</li>
            <li><strong>Access Control:</strong> Restricted access to personal information</li>
            <li><strong>Regular Audits:</strong> Regular security assessments and updates</li>
            <li><strong>PCI Compliance:</strong> Compliance with payment card industry standards</li>
          </ul>
        </div>

        {/* Section 6 */}
        <div id="rights" style={{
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
            Your Rights
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            You have the right to:
          </p>
          <ul style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            paddingLeft: '24px',
            margin: '0 0 12px',
          }}>
            <li><strong>Access:</strong> Request a copy of your personal information</li>
            <li><strong>Correction:</strong> Update or correct inaccurate information</li>
            <li><strong>Deletion:</strong> Request deletion of your personal information</li>
            <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
            <li><strong>Data Portability:</strong> Receive your data in a portable format</li>
          </ul>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
          }}>
            To exercise these rights, please <Link to="/contact" style={{ color: '#d4af37', textDecoration: 'none' }}>contact us</Link>.
          </p>
        </div>

        {/* Section 7 */}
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
            Policy Changes
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
          }}>
            We may update this privacy policy from time to time. We will notify you of any significant changes by posting the new policy on this page and updating the "Last Updated" date. We encourage you to review this policy periodically.
          </p>
        </div>

        {/* Section 8 */}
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
            Contact Us
          </h2>
          <p style={{
            color: '#555',
            lineHeight: '1.8',
            fontSize: '15px',
            marginBottom: '12px',
          }}>
            If you have any questions about this privacy policy or how we handle your personal information, please contact us:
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
        <Link to="/terms" style={{
          color: '#666',
          textDecoration: 'none',
          fontSize: '14px',
          transition: 'color 0.3s ease',
        }}
        onMouseEnter={(e) => e.target.style.color = '#d4af37'}
        onMouseLeave={(e) => e.target.style.color = '#666'}
        >
          Terms & Conditions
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

export default PrivacyPage;