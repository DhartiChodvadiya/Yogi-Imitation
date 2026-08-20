// frontend/src/pages/user/ContactPage.js

import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    query: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          query: ''
        });
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
      console.error('Failed to send message:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page-container" style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      overflowX: 'hidden',
      width: '100%',
      boxSizing: 'border-box',
    }}>
      {/* Hero Section */}
      <div className="contact-hero" style={{
        position: 'relative',
        marginBottom: '50px',
        borderRadius: '16px',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        padding: '60px 40px',
        textAlign: 'center',
      }}>
        <div style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: -150,
          left: -150,
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{
            color: '#d4af37',
            fontSize: '14px',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            fontWeight: '600',
          }}>
            Get in Touch
          </span>
          <h1 style={{
            fontSize: 'clamp(36px, 5vw, 56px)',
            fontFamily: "'Playfair Display', serif",
            color: 'white',
            margin: '15px 0',
            lineHeight: '1.1',
          }}>
            <span style={{ color: '#d4af37' }}>Contact</span> Us
          </h1>
          <div style={{
            width: '60px',
            height: '3px',
            background: '#d4af37',
            margin: '20px auto',
            borderRadius: '2px',
          }} />
          <p style={{
            fontSize: 'clamp(16px, 1.5vw, 20px)',
            color: 'rgba(255,255,255,0.7)',
            maxWidth: '500px',
            margin: '0 auto',
            lineHeight: '1.8',
          }}>
            We'd love to hear from you. Reach out to us anytime.
          </p>
        </div>
      </div>

      {/* Contact Cards */}
      <div className="contact-cards" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '30px',
        marginBottom: '10px',
      }}>
        {/* Phone Card */}
        <div style={{
          background: 'white',
          padding: '35px 25px',
          borderRadius: '14px',
          textAlign: 'center',
          boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
          border: '1px solid rgba(0,0,0,0.04)',
          transition: 'all 0.3s ease',
        }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)';
          }}>
          <div style={{
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'rgba(212,175,55,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 15px',
            transition: 'all 0.3s ease',
          }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(212,175,55,0.2)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(212,175,55,0.1)';
              e.currentTarget.style.transform = 'scale(1)';
            }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </div>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#1a1a1a',
            margin: '0 0 10px',
          }}>
            Customer Delight
          </h3>
          <p style={{
            fontSize: '14px',
            color: '#666',
            lineHeight: '1.6',
            margin: '0 0 5px',
          }}>
            Call us at
          </p>
          <a href="tel:09624446000" style={{
            color: '#d4af37',
            fontSize: '18px',
            fontWeight: '600',
            textDecoration: 'none',
            display: 'block',
            marginBottom: '5px',
          }}>
            +91 96244 46000
          </a>
          <p style={{
            fontSize: '12px',
            color: '#999',
            margin: 0,
          }}>
            (9 am - 10 pm, 7 days a week)
          </p>
        </div>

        {/* Email Card */}
        <div style={{
          background: 'white',
          padding: '35px 25px',
          borderRadius: '14px',
          textAlign: 'center',
          boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
          border: '1px solid rgba(0,0,0,0.04)',
          transition: 'all 0.3s ease',
        }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)';
          }}>
          <div style={{
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'rgba(212,175,55,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 15px',
            transition: 'all 0.3s ease',
          }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(212,175,55,0.2)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(212,175,55,0.1)';
              e.currentTarget.style.transform = 'scale(1)';
            }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#1a1a1a',
            margin: '0 0 10px',
          }}>
            Email Us
          </h3>
          <p style={{
            fontSize: '14px',
            color: '#666',
            lineHeight: '1.6',
            margin: '0 0 5px',
          }}>
            Write to us at
          </p>
          <a href="mailto:info@yogiimitation.com" style={{
            color: '#d4af37',
            fontSize: '16px',
            fontWeight: '500',
            textDecoration: 'none',
            display: 'block',
          }}>
            info@yogiimitation.com
          </a>
        </div>

        {/* Location Card */}
        <div style={{
          background: 'white',
          padding: '35px 25px',
          borderRadius: '14px',
          textAlign: 'center',
          boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
          border: '1px solid rgba(0,0,0,0.04)',
          transition: 'all 0.3s ease',
        }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px)';
            e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)';
          }}>
          <div style={{
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            background: 'rgba(212,175,55,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 15px',
            transition: 'all 0.3s ease',
          }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(212,175,55,0.2)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(212,175,55,0.1)';
              e.currentTarget.style.transform = 'scale(1)';
            }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '600',
            color: '#1a1a1a',
            margin: '0 0 10px',
          }}>
            Visit Our Store
          </h3>
          <p style={{
            fontSize: '14px',
            color: '#666',
            lineHeight: '1.6',
            margin: 0,
          }}>
            G 98, Sumeru City Mall,<br />
            Sudama Chowk, Mota Varachha,<br />
            Surat, Gujarat 395006
          </p>
        </div>
      </div>

      {/* Office Address Section - FIXED */}
      <div className="office-address-section" style={{
        marginBottom: '20px',
        padding: '40px',
        background: '#f8f5f0',
        borderRadius: '16px',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <span style={{
            color: '#d4af37',
            fontSize: '13px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            fontWeight: '600',
          }}>
            Our Location
          </span>
          <h2 style={{
            fontSize: 'clamp(24px, 3vw, 32px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '10px 0',
          }}>
            Store <span style={{ color: '#d4af37' }}>Address</span>
          </h2>
          <div style={{
            width: '60px',
            height: '3px',
            background: '#d4af37',
            margin: '10px auto 0',
            borderRadius: '2px',
          }} />
        </div>

        <div className="office-address-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '30px',
        }}>
          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '12px',
            borderLeft: '3px solid #d4af37',
          }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#1a1a1a',
              margin: '0 0 10px',
            }}>
              YOGI Imitation [Mota Varachha]
            </h4>
            <p style={{
              fontSize: '14px',
              color: '#666',
              lineHeight: '1.8',
              margin: 0,
            }}>
              G 98, Sumeru City Mall,<br />
              Sudama Chowk, Mota Varachha,<br />
              Surat, Gujarat 394101<br />
              +91 9624446000
            </p>
          </div>

          <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '12px',
            borderLeft: '3px solid #d4af37',
          }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#1a1a1a',
              margin: '0 0 10px',
            }}>
              YOGI Imitation [Laxman Nagar]
            </h4>
            <p style={{
              fontSize: '14px',
              color: '#666',
              lineHeight: '1.8',
              margin: 0,
            }}>
              5, Laxman Nagar shopping centre,<br />
              Laxman Nagar society, varachha,<br />
              surat, Gujarat, 395006<br />
              +91 8140985849
            </p>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-form-section" style={{
        padding: '40px',
        background: 'white',
        borderRadius: '16px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
        border: '1px solid rgba(0,0,0,0.04)',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <span style={{
            color: '#d4af37',
            fontSize: '13px',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            fontWeight: '600',
          }}>
            Have a Question?
          </span>
          <h2 style={{
            fontSize: 'clamp(24px, 3vw, 32px)',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: '10px 0',
          }}>
            <span style={{ color: '#d4af37' }}>Get</span> In Touch
          </h2>
          <div style={{
            width: '60px',
            height: '3px',
            background: '#d4af37',
            margin: '10px auto 0',
            borderRadius: '2px',
          }} />
        </div>

        {submitStatus === 'success' && (
          <div style={{
            background: '#e8f5e9',
            color: '#2e7d32',
            padding: '15px 20px',
            borderRadius: '8px',
            marginBottom: '20px',
            textAlign: 'center',
          }}>
            ✅ Your message has been sent successfully! We'll get back to you soon.
          </div>
        )}

        {submitStatus === 'error' && (
          <div style={{
            background: '#ffebee',
            color: '#c62828',
            padding: '15px 20px',
            borderRadius: '8px',
            marginBottom: '20px',
            textAlign: 'center',
          }}>
            ❌ Something went wrong. Please try again or call us directly.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-grid" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
          }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#333',
                marginBottom: '5px',
              }}>
                Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#333',
                marginBottom: '5px',
              }}>
                Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#333',
                marginBottom: '5px',
              }}>
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 Enter phone number"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#333',
                marginBottom: '5px',
              }}>
                Subject *
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '14px',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                onBlur={(e) => e.target.style.borderColor = '#ddd'}
              />
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#333',
              marginBottom: '5px',
            }}>
              Query / Message *
            </label>
            <textarea
              name="query"
              value={formData.query}
              onChange={handleChange}
              placeholder="Enter your query or message"
              required
              rows="5"
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                fontSize: '14px',
                outline: 'none',
                transition: 'border-color 0.3s ease',
                resize: 'vertical',
                fontFamily: 'inherit',
              }}
              onFocus={(e) => e.target.style.borderColor = '#d4af37'}
              onBlur={(e) => e.target.style.borderColor = '#ddd'}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              marginTop: '25px',
              padding: '14px 50px',
              background: isSubmitting ? '#999' : '#d4af37',
              color: '#1a1a1a',
              border: 'none',
              borderRadius: '30px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              width: '100%',
            }}
            onMouseEnter={(e) => {
              if (!isSubmitting) {
                e.target.style.background = '#c4a030';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(212,175,55,0.3)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isSubmitting) {
                e.target.style.background = '#d4af37';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = 'none';
              }
            }}
          >
            {isSubmitting ? 'Sending...' : 'SUBMIT'}
          </button>
        </form>
      </div>

      {/* Responsive Styles */}
      <style>{`
        /* Default laptop styles */
        .contact-cards {
          grid-template-columns: repeat(3, 1fr) !important;
        }
        
        .form-grid {
          grid-template-columns: 1fr 1fr !important;
        }
        
        .office-address-grid {
          grid-template-columns: 1fr 1fr !important;
        }
        
        .office-address-section {
          padding: 40px !important;
        }

        /* Tablet */
        @media (max-width: 992px) {
          .contact-cards {
            grid-template-columns: 1fr 1fr !important;
          }
          .office-address-grid {
            grid-template-columns: 1fr !important;
          }
        }
        
        /* Mobile */
        @media (max-width: 768px) {
          .contact-cards {
            grid-template-columns: 1fr !important;
          }
          .form-grid {
            grid-template-columns: 1fr !important;
          }
          .office-address-grid {
            grid-template-columns: 1fr !important;
          }
          .office-address-section {
            padding: 30px 20px !important;
          }
          .contact-hero {
            padding: 40px 20px !important;
          }
          .contact-page-container {
            padding: 0 12px !important;
          }
          .contact-form-section {
            padding: 30px 20px !important;
          }
        }
        
        /* Small phones */
        @media (max-width: 480px) {
          .contact-hero {
            padding: 30px 15px !important;
          }
          .contact-page-container {
            padding: 0 8px !important;
          }
          .office-address-section {
            padding: 25px 15px !important;
          }
          .contact-form-section {
            padding: 25px 15px !important;
          }
        }
        
        /* Fix horizontal scroll */
        .contact-page-container {
          overflow-x: hidden !important;
          width: 100% !important;
          box-sizing: border-box !important;
        }
        
        * {
          max-width: 100%;
          box-sizing: border-box;
        }
        
        body {
          overflow-x: hidden;
          margin: 0;
          padding: 0;
        }
      `}</style>
    </div>
  );
}

export default ContactPage;