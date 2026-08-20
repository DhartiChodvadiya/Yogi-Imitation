// frontend/src/pages/user/FAQPage.js

import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openItems, setOpenItems] = useState({});
  const scrollContainerRef = useRef(null);

  const toggleItem = (id) => {
    setOpenItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'ordering', label: 'Orders & Shipping' },
    { id: 'payments', label: 'Payments' },
    { id: 'returns', label: 'Returns & Exchange' },
    { id: 'products', label: 'Products' },
    { id: 'account', label: 'Account' },
  ];

  const faqs = [
    {
      id: 1,
      category: 'ordering',
      question: 'How long does shipping take?',
      answer: 'We offer free shipping on all orders above ₹999. Orders are typically processed within 1-2 business days and delivered within 3-5 business days across India. You will receive a tracking number via email once your order is shipped.',
    },
    {
      id: 2,
      category: 'ordering',
      question: 'Do you ship internationally?',
      answer: 'Currently, we ship only within India. We are working on expanding our shipping services to international locations. Stay tuned for updates!',
    },
    {
      id: 3,
      category: 'ordering',
      question: 'How can I track my order?',
      answer: 'Once your order is shipped, you will receive an email with a tracking number. You can also track your order by logging into your account and visiting the "My Orders" section.',
    },
    {
      id: 4,
      category: 'ordering',
      question: 'Can I change or cancel my order?',
      answer: 'Orders can be cancelled within 24 hours of placing the order. Please contact our customer support team immediately if you need to make any changes to your order.',
    },
    {
      id: 5,
      category: 'payments',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major payment methods including UPI, Credit/Debit Cards, Net Banking, and Cash on Delivery (COD). All payments are processed securely through Razorpay.',
    },
    {
      id: 6,
      category: 'payments',
      question: 'Is it safe to use my credit card on your site?',
      answer: 'Yes! We use Razorpay, a PCI-DSS compliant payment gateway, to process all payments. Your card details are encrypted and never stored on our servers.',
    },
    {
      id: 7,
      category: 'payments',
      question: 'What is Cash on Delivery (COD)?',
      answer: 'Cash on Delivery allows you to pay for your order at the time of delivery. We charge a nominal fee of ₹50 for COD orders. This option is available for orders up to ₹5,000.',
    },
    {
      id: 8,
      category: 'returns',
      question: 'What is your return policy?',
      answer: 'We offer a 7-day return policy on all products. If you are not satisfied with your purchase, you can return it within 7 days of delivery for a full refund. The product must be unused and in its original packaging.',
    },
    {
      id: 9,
      category: 'returns',
      question: 'How do I initiate a return?',
      answer: 'To initiate a return, please contact our customer support team with your order ID. We will guide you through the return process and arrange for a pickup.',
    },
    {
      id: 10,
      category: 'returns',
      question: 'Do you offer exchange?',
      answer: 'Yes! We offer lifetime exchange on all our products. If you wish to exchange a product for a different design or size, please contact us. The product must be in its original condition.',
    },
    {
      id: 11,
      category: 'products',
      question: 'Are your products authentic imitation jewelry?',
      answer: 'Yes! All our products are high-quality imitation jewelry, crafted with attention to detail. We use premium materials to ensure durability and elegance at affordable prices.',
    },
    {
      id: 12,
      category: 'products',
      question: 'Do you offer custom jewelry?',
      answer: 'Yes, we offer custom jewelry services. If you have a specific design in mind or want to create a unique piece, please contact us with your requirements.',
    },
    {
      id: 13,
      category: 'account',
      question: 'How do I create an account?',
      answer: 'You can create an account by clicking on the "Login" button and selecting "Sign up". Fill in your details and you will be ready to start shopping!',
    },
    {
      id: 14,
      category: 'account',
      question: 'I forgot my password. What should I do?',
      answer: 'Click on the "Forgot Password" link on the login page. Enter your email address and we will send you a link to reset your password.',
    },
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryCount = (categoryId) => {
    if (categoryId === 'all') return faqs.length;
    return faqs.filter(faq => faq.category === categoryId).length;
  };

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px',
      width: '100%',
      boxSizing: 'border-box',
    }}>
      {/* Hero Section */}
      <div style={{
        marginBottom: '50px',
        padding: '40px 0',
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
          Support
        </span>
        <h1 style={{
          fontSize: 'clamp(32px, 4vw, 48px)',
          fontFamily: "'Playfair Display', serif",
          color: '#1a1a1a',
          margin: '12px 0 15px',
          fontWeight: '700',
          letterSpacing: '-0.5px',
        }}>
          How can we help?
        </h1>
        <p style={{
          fontSize: 'clamp(15px, 1.2vw, 18px)',
          color: '#888',
          maxWidth: '450px',
          margin: '0 auto',
          lineHeight: '1.7',
        }}>
          Find answers to the most common questions about our products and services.
        </p>

        {/* Search Bar */}
        <div style={{
          maxWidth: '550px',
          margin: '25px auto 0',
          position: 'relative',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: 'white',
            borderRadius: '50px',
            padding: '4px 4px 4px 22px',
            boxShadow: '0 2px 20px rgba(0,0,0,0.06)',
            border: '1px solid #f0ebe5',
            transition: 'all 0.3s ease',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = '#d4af37';
            e.currentTarget.style.boxShadow = '0 2px 30px rgba(212,175,55,0.1)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = '#f0ebe5';
            e.currentTarget.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              style={{
                flex: 1,
                padding: '14px 16px',
                border: 'none',
                outline: 'none',
                fontSize: '15px',
                background: 'transparent',
                color: '#1a1a1a',
                fontFamily: "'Poppins', sans-serif",
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#ccc',
                  padding: '4px 12px',
                  fontSize: '16px',
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Categories with Scroll Buttons */}
      <div style={{
        position: 'relative',
        marginBottom: '40px',
      }}>
        {/* Left Scroll Button - Mobile only */}
        <button
          onClick={scrollLeft}
          className="scroll-btn-left"
          style={{
            position: 'absolute',
            left: '-12px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '1px solid #f0ebe5',
            background: 'white',
            color: '#666',
            cursor: 'pointer',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
            fontSize: '16px',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#d4af37';
            e.currentTarget.style.color = '#1a1a1a';
            e.currentTarget.style.borderColor = '#d4af37';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'white';
            e.currentTarget.style.color = '#666';
            e.currentTarget.style.borderColor = '#f0ebe5';
          }}
        >
          ‹
        </button>

        {/* Categories Container */}
        <div
          ref={scrollContainerRef}
          className="faq-categories"
          style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'nowrap',
            justifyContent: 'center',
            padding: '0 5px',
            overflowX: 'auto',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            transition: 'all 0.3s ease',
          }}
        >
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              style={{
                padding: '10px 24px',
                borderRadius: '50px',
                border: activeCategory === category.id ? '1px solid #d4af37' : '1px solid #f0ebe5',
                background: activeCategory === category.id ? '#d4af37' : 'white',
                color: activeCategory === category.id ? '#1a1a1a' : '#666',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: activeCategory === category.id ? '600' : '500',
                transition: 'all 0.3s ease',
                fontFamily: "'Poppins', sans-serif",
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                if (activeCategory !== category.id) {
                  e.currentTarget.style.borderColor = '#d4af37';
                  e.currentTarget.style.color = '#d4af37';
                  e.currentTarget.style.background = 'rgba(212,175,55,0.04)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeCategory !== category.id) {
                  e.currentTarget.style.borderColor = '#f0ebe5';
                  e.currentTarget.style.color = '#666';
                  e.currentTarget.style.background = 'white';
                }
              }}
            >
              {category.label}
              <span style={{
                marginLeft: '4px',
                fontSize: '11px',
                opacity: activeCategory === category.id ? '1' : '0.6',
              }}>
                ({getCategoryCount(category.id)})
              </span>
            </button>
          ))}
        </div>

        {/* Right Scroll Button - Mobile only */}
        <button
          onClick={scrollRight}
          className="scroll-btn-right"
          style={{
            position: 'absolute',
            right: '-12px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            border: '1px solid #f0ebe5',
            background: 'white',
            color: '#666',
            cursor: 'pointer',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
            fontSize: '16px',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#d4af37';
            e.currentTarget.style.color = '#1a1a1a';
            e.currentTarget.style.borderColor = '#d4af37';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'white';
            e.currentTarget.style.color = '#666';
            e.currentTarget.style.borderColor = '#f0ebe5';
          }}
        >
          ›
        </button>
      </div>

      {/* FAQ List */}
      <div style={{
        maxWidth: '850px',
        margin: '0 auto',
        padding: '0 5px',
      }}>
        {filteredFaqs.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
          }}>
            <div style={{ fontSize: '48px', marginBottom: '15px' }}>🔍</div>
            <h3 style={{ color: '#1a1a1a', fontSize: '20px', fontWeight: '600' }}>No results found</h3>
            <p style={{ color: '#888', fontSize: '15px', marginTop: '5px' }}>
              Try adjusting your search or browse categories above.
            </p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openItems[faq.id];
            return (
              <div
                key={faq.id}
                style={{
                  borderBottom: '1px solid #f0ebe5',
                  transition: 'all 0.3s ease',
                }}
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  style={{
                    width: '100%',
                    padding: '20px 0',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    textAlign: 'left',
                    fontFamily: "'Poppins', sans-serif",
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (!isOpen) {
                      e.currentTarget.style.color = '#d4af37';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isOpen) {
                      e.currentTarget.style.color = '#1a1a1a';
                    }
                  }}
                >
                  <span style={{
                    fontSize: '15px',
                    fontWeight: isOpen ? '600' : '500',
                    color: isOpen ? '#1a1a1a' : '#333',
                    lineHeight: '1.4',
                    paddingRight: '20px',
                    flex: 1,
                  }}>
                    {faq.question}
                  </span>
                  <span style={{
                    color: '#d4af37',
                    fontSize: '18px',
                    flexShrink: 0,
                    transition: 'transform 0.4s ease',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                    opacity: isOpen ? '1' : '0.5',
                  }}>
                    ↓
                  </span>
                </button>

                {isOpen && (
                  <div style={{
                    padding: '0 0 24px 0',
                    color: '#666',
                    lineHeight: '1.8',
                    fontSize: '15px',
                    fontFamily: "'Poppins', sans-serif",
                    animation: 'fadeIn 0.3s ease',
                  }}>
                    {faq.answer}
                    <div style={{
                      marginTop: '12px',
                      display: 'inline-block',
                      background: '#f8f5f0',
                      padding: '2px 14px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      color: '#999',
                    }}>
                      {categories.find(c => c.id === faq.category)?.label}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Help Section */}
      <div style={{
        marginTop: '60px',
        padding: '45px 30px',
        background: '#faf8f6',
        borderRadius: '16px',
        textAlign: 'center',
        border: '1px solid #f0ebe5',
      }}>
        <h3 style={{
          fontSize: 'clamp(20px, 2vw, 24px)',
          fontFamily: "'Playfair Display', serif",
          color: '#1a1a1a',
          margin: '0 0 8px',
        }}>
          Still need help?
        </h3>
        <p style={{
          color: '#888',
          fontSize: '15px',
          marginBottom: '25px',
          maxWidth: '450px',
          marginLeft: 'auto',
          marginRight: 'auto',
          lineHeight: '1.6',
        }}>
          Our team is here to assist you with any questions.
        </p>
        <div style={{
          display: 'flex',
          gap: '15px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          <Link to="/contact" style={{ textDecoration: 'none' }}>
            <button style={{
              padding: '12px 35px',
              background: '#1a1a1a',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontFamily: "'Poppins', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#d4af37';
              e.target.style.color = '#1a1a1a';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#1a1a1a';
              e.target.style.color = 'white';
              e.target.style.transform = 'translateY(0)';
            }}>
              Contact Us
            </button>
          </Link>
          <a href="https://wa.me/9624446000" target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
            <button style={{
              padding: '12px 35px',
              background: 'white',
              color: '#1a1a1a',
              border: '1px solid #e0e0e0',
              borderRadius: '50px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              fontFamily: "'Poppins', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#25D366';
              e.currentTarget.style.color = '#25D366';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#e0e0e0';
              e.currentTarget.style.color = '#1a1a1a';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              WhatsApp
            </button>
          </a>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        /* Mobile styles with scroll buttons */
        @media (max-width: 768px) {
          .faq-categories {
            justify-content: flex-start !important;
            padding: 0 30px !important;
            gap: 6px !important;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .faq-categories::-webkit-scrollbar {
            display: none;
          }
          .faq-categories button {
            flex: 0 0 auto !important;
            padding: 8px 16px !important;
            font-size: 12px !important;
            white-space: nowrap !important;
          }
          .faq-categories button span {
            font-size: 10px !important;
          }
          
          .scroll-btn-left,
          .scroll-btn-right {
            display: flex !important;
          }
        }
        
        @media (min-width: 769px) {
          .scroll-btn-left,
          .scroll-btn-right {
            display: none !important;
          }
          .faq-categories {
            justify-content: center !important;
            padding: 0 5px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default FAQPage;