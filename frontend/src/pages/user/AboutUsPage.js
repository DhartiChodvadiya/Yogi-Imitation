// frontend/src/pages/user/AboutPage.js

import React from 'react';
import { Link } from 'react-router-dom';

function AboutPage() {
    return (
        <div className="about-page-container" style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '0 20px',
            overflowX: 'hidden',
            width: '100%',
            boxSizing: 'border-box',
        }}>
            {/* Hero Section */}
            <div className="hero-section" style={{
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
                        About Us
                    </span>
                    <h1 className="hero-title" style={{
                        fontSize: 'clamp(36px, 5vw, 56px)',
                        fontFamily: "'Playfair Display', serif",
                        color: 'white',
                        margin: '15px 0',
                        lineHeight: '1.1',
                    }}>
                        <span style={{ color: '#d4af37' }}>YOGI</span> IMITATION
                    </h1>
                    <div style={{
                        width: '60px',
                        height: '3px',
                        background: '#d4af37',
                        margin: '20px auto',
                        borderRadius: '2px',
                    }} />
                    <p className="hero-subtitle" style={{
                        fontSize: 'clamp(16px, 1.5vw, 20px)',
                        color: 'rgba(255,255,255,0.7)',
                        maxWidth: '600px',
                        margin: '0 auto',
                        lineHeight: '1.8',
                    }}>
                        Crafting timeless elegance since 2010
                    </p>
                </div>
            </div>

            {/* Our Story */}
            <div className="about-story-grid" style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '60px',
                alignItems: 'center',
            }}>
                <div className="about-story-text">
                    <span style={{
                        color: '#d4af37',
                        fontSize: '13px',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        fontWeight: '600',
                    }}>
                        Our Story
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(28px, 3.5vw, 40px)',
                        fontFamily: "'Playfair Display', serif",
                        color: '#1a1a1a',
                        margin: '15px 0 20px',
                        lineHeight: '1.2',
                    }}>
                        Where <span style={{ color: '#d4af37' }}>Tradition</span> Meets{' '}
                        <span style={{ color: '#d4af37' }}>Modern</span> Elegance
                    </h2>
                    <p style={{
                        fontSize: 'clamp(15px, 1.2vw, 17px)',
                        color: '#666',
                        lineHeight: '1.8',
                        marginBottom: '15px',
                    }}>
                        At YOGI Imitation, we believe that every piece of jewelry tells a story.
                        Since our inception in 2010, we've been dedicated to crafting premium imitation
                        jewelry that combines traditional artistry with contemporary design.
                    </p>
                    <p style={{
                        fontSize: 'clamp(15px, 1.2vw, 17px)',
                        color: '#666',
                        lineHeight: '1.8',
                        marginBottom: '25px',
                    }}>
                        Our journey began with a simple vision: to make luxury accessible to everyone.
                        Today, we're proud to offer a diverse collection that celebrates India's rich
                        cultural heritage while embracing modern fashion trends.
                    </p>

                    <div className="stats-container" style={{
                        display: 'flex',
                        gap: '30px',
                        flexWrap: 'nowrap',
                        justifyContent: 'space-between',
                        width: '100%',
                    }}>
                        {[
                            { number: '10+', label: 'Years of Excellence' },
                            { number: '500+', label: 'Happy Customers' },
                            { number: '50+', label: 'Crafted Designs' },
                        ].map((stat, i) => (
                            <div className="stat-item" key={i} style={{
                                textAlign: 'center',
                                flex: '1',
                                minWidth: '0',
                            }}>
                                <div style={{
                                    fontSize: 'clamp(28px, 2.5vw, 36px)',
                                    fontWeight: '700',
                                    color: '#d4af37',
                                }}>
                                    {stat.number}
                                </div>
                                <div style={{
                                    fontSize: '13px',
                                    color: '#666',
                                    marginTop: '4px',
                                    whiteSpace: 'nowrap',
                                }}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="about-story-image" style={{
                    position: 'relative',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
                    height: '400px',
                    background: 'linear-gradient(135deg, #f5f0eb, #e8e0d8)',
                }}>
                    <img
                        src="https://images.unsplash.com/photo-1721807551235-4072be6913c0?w=800&auto=format&fit=crop&q=80"
                        alt="YOGI Craftsmanship"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                        }}
                    />
                    <div className="about-story-image-badge" style={{
                        position: 'absolute',
                        bottom: 20,
                        left: 20,
                        background: 'rgba(255,255,255,0.95)',
                        padding: '15px 25px',
                        borderRadius: '12px',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    }}>
                        <p style={{
                            margin: 0,
                            fontSize: '14px',
                            color: '#1a1a1a',
                            fontWeight: '500',
                        }}>
                            ✦ Handcrafted with Love ✦
                        </p>
                    </div>
                </div>
            </div>

            {/* Our Values */}
            <div style={{
                background: '#f8f5f0',
                borderRadius: '16px',
                padding: '50px 15px',
            }}>
                <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <span style={{
                        color: '#d4af37',
                        fontSize: '13px',
                        letterSpacing: '3px',
                        textTransform: 'uppercase',
                        fontWeight: '600',
                    }}>
                        What We Stand For
                    </span>
                    <h2 className="section-title" style={{
                        fontSize: 'clamp(28px, 3vw, 36px)',
                        fontFamily: "'Playfair Display', serif",
                        color: '#1a1a1a',
                        margin: '10px 0',
                    }}>
                        Our <span style={{ color: '#d4af37' }}>Values</span>
                    </h2>
                    <div style={{
                        width: '60px',
                        height: '3px',
                        background: '#d4af37',
                        margin: '10px auto 0',
                        borderRadius: '2px',
                    }} />
                </div>

                <div className="values-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '15px',
                }}>
                    {[
                        {
                            image: 'QualityCraftsmanship.jpg',
                            title: 'Quality Craftsmanship',
                            description: 'Every piece is meticulously crafted with attention to detail and precision.',
                        },
                        {
                            image: 'CustomerFirst.jpg',
                            title: 'Customer First',
                            description: 'Your satisfaction is our priority. We strive to exceed your expectations.',
                        },
                        {
                            image: 'Innovation.png',
                            title: 'Innovation',
                            description: 'We continuously evolve our designs to stay ahead of fashion trends.',
                        },
                        {
                            image: 'TrustTransparency.png',
                            title: 'Trust & Transparency',
                            description: 'We believe in honest communication and building lasting relationships.',
                        },
                    ].map((value, index) => (
                        <div
                            className="value-card"
                            key={index}
                            style={{
                                textAlign: 'center',
                                padding: '25px 10px',
                                background: 'white',
                                borderRadius: '12px',
                                boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
                                transition: 'all 0.3s ease',
                                wordWrap: 'break-word',
                                overflowWrap: 'break-word',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-5px)';
                                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.08)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.04)';
                            }}
                        >
                            <div className="value-icon" style={{
                                width: '70px',
                                height: '70px',
                                margin: '0 auto 12px',
                                borderRadius: '50%',
                                background: 'linear-gradient(135deg, #f8f5f0, #f0ebe5)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden',
                                padding: '0',
                                transition: 'all 0.3s ease',
                                flexShrink: '0',
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'linear-gradient(135deg, #d4af37, #c4a030)';
                                    e.currentTarget.style.transform = 'scale(1.05)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'linear-gradient(135deg, #f8f5f0, #f0ebe5)';
                                    e.currentTarget.style.transform = 'scale(1)';
                                }}>
                                <img
                                    src={value.image}
                                    alt={value.title}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                    }}
                                />
                            </div>
                            <h3 className="value-title" style={{
                                fontSize: '17px',
                                fontWeight: '600',
                                color: '#1a1a1a',
                                margin: '0 0 8px',
                                wordWrap: 'break-word',
                                overflowWrap: 'break-word',
                            }}>
                                {value.title}
                            </h3>
                            <p className="section-description" style={{
                                fontSize: '13px',
                                color: '#666',
                                lineHeight: '1.5',
                                margin: 0,
                                wordWrap: 'break-word',
                                overflowWrap: 'break-word',
                            }}>
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Visit Us */}
            <div className="visit-us-section" style={{
                background: 'linear-gradient(135deg, #1a1a1a, #2d2d2d)',
                borderRadius: '16px',
                padding: '40px 30px',
                textAlign: 'center',
                color: 'white',
            }}>
                <h2 style={{
                    fontSize: 'clamp(24px, 3vw, 32px)',
                    fontFamily: "'Playfair Display', serif",
                    margin: '0 0 12px',
                }}>
                    Visit Our <span style={{ color: '#d4af37' }}>Store</span>
                </h2>
                <p style={{
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: '15px',
                    maxWidth: '500px',
                    margin: '0 auto 25px',
                    lineHeight: '1.6',
                }}>
                    Experience our collection in person at our store location
                </p>

                <div className="visit-us-grid" style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '40px',
                    flexWrap: 'wrap',
                    marginBottom: '25px',
                }}>
                    {/* Location */}
                    <div className="visit-us-item" style={{
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}>
                        <div className="visit-us-icon" style={{
                            width: '55px',
                            height: '55px',
                            borderRadius: '50%',
                            background: 'rgba(212,175,55,0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '10px',
                            transition: 'all 0.3s ease',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(212,175,55,0.25)';
                                e.currentTarget.style.transform = 'scale(1.05)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(212,175,55,0.15)';
                                e.currentTarget.style.transform = 'scale(1)';
                            }}>
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                        </div>
                        <div style={{
                            color: 'rgba(255,255,255,0.8)',
                            fontSize: '13px',
                            lineHeight: '1.8',
                        }}>
                            <div>G 98, Sumeru City Mall,</div>
                            <div style={{ marginTop: '8px' }}>Sudama Chowk, Mota Varachha,</div>
                            <div style={{ marginTop: '8px' }}>Surat, Gujarat 394101</div>
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="visit-us-item" style={{
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}>
                        <div className="visit-us-icon" style={{
                            width: '55px',
                            height: '55px',
                            borderRadius: '50%',
                            background: 'rgba(212,175,55,0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '10px',
                            transition: 'all 0.3s ease',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(212,175,55,0.25)';
                                e.currentTarget.style.transform = 'scale(1.05)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(212,175,55,0.15)';
                                e.currentTarget.style.transform = 'scale(1)';
                            }}>
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                            </svg>
                        </div>
                        <div style={{
                            color: 'rgba(255,255,255,0.8)',
                            fontSize: '13px',
                            lineHeight: '1.8',
                        }}>
                            <div>+91 96244 46000</div>
                            <div style={{ marginTop: '8px' }}>9 am - 10 pm, 7 days a week</div>
                        </div>
                    </div>

                    {/* Email */}
                    <div className="visit-us-item" style={{
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}>
                        <div className="visit-us-icon" style={{
                            width: '55px',
                            height: '55px',
                            borderRadius: '50%',
                            background: 'rgba(212,175,55,0.15)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '10px',
                            transition: 'all 0.3s ease',
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(212,175,55,0.25)';
                                e.currentTarget.style.transform = 'scale(1.05)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(212,175,55,0.15)';
                                e.currentTarget.style.transform = 'scale(1)';
                            }}>
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                            </svg>
                        </div>
                        <a
                            href="mailto:info@yogiimitation.com"
                            style={{
                                color: 'rgba(255,255,255,0.8)',
                                fontSize: '13px',
                                textDecoration: 'none',
                                transition: 'color 0.3s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = '#d4af37';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = 'rgba(255,255,255,0.8)';
                            }}
                        >
                            info@yogiimitation.com
                        </a>
                    </div>
                </div>

                <Link
                    to="/contact"
                    onClick={() => {
                        window.scrollTo({
                            top: 0,
                            behavior: 'smooth'
                        });
                    }}
                >
                    <button className="visit-us-button" style={{
                        padding: '12px 35px',
                        background: '#d4af37',
                        color: '#1a1a1a',
                        border: 'none',
                        borderRadius: '30px',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                    }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#c4a030';
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 8px 25px rgba(212,175,55,0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = '#d4af37';
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = 'none';
                        }}>
                        Get in Touch
                    </button>
                </Link>
            </div>

            <style>{`
    /* Mobile Responsive - screens up to 768px */
    @media (max-width: 768px) {
        .hero-section {
            padding: 40px 20px !important;
        }
        
        .about-story-grid {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
        }
        
        .about-story-image {
            height: 280px !important;
        }
        
        .about-story-image-badge {
            bottom: 15px !important;
            left: 15px !important;
            right: 15px !important;
            padding: 12px 20px !important;
            text-align: center !important;
        }
        
        .about-story-image-badge p {
            font-size: 13px !important;
        }
        
        .stats-container {
            justify-content: center !important;
            gap: 20px !important;
        }
        
        .stat-item {
            flex: 1 !important;
            min-width: 0 !important;
        }
        
        .values-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 15px !important;
        }
        
        .value-card {
            padding: 12px 4px !important;
            min-height: 140px !important;
            overflow: hidden !important;
            word-wrap: break-word !important;
            overflow-wrap: break-word !important;
            width: 100% !important;
            box-sizing: border-box !important;
        }
        
        .value-icon {
            width: 40px !important;
            height: 40px !important;
            flex-shrink: 0 !important;
            margin-bottom: 6px !important;
        }
        
        .value-title {
            font-size: 12px !important;
            word-wrap: break-word !important;
            overflow-wrap: break-word !important;
            margin-bottom: 4px !important;
        }
        
        .section-description {
            font-size: 10px !important;
            word-wrap: break-word !important;
            overflow-wrap: break-word !important;
            line-height: 1.2 !important;
        }
        
        .visit-us-section {
            padding: 30px 20px !important;
        }
        
        .visit-us-grid {
            flex-direction: column !important;
            gap: 20px !important;
            align-items: center !important;
        }
        
        .visit-us-item {
            flex: 1 1 100% !important;
            width: 100% !important;
            max-width: 300px !important;
        }
        
        .visit-us-icon {
            width: 50px !important;
            height: 50px !important;
        }
        
        .visit-us-icon svg {
            width: 22px !important;
            height: 22px !important;
        }
        
        .visit-us-button {
            width: 100% !important;
            padding: 12px 30px !important;
            font-size: 14px !important;
            max-width: 300px !important;
        }
        
        .about-page-container {
            padding: 0 8px !important;
        }
        
        .hero-title {
            font-size: 32px !important;
        }
        
        .hero-subtitle {
            font-size: 15px !important;
            padding: 0 15px !important;
        }
        
        .section-title {
            font-size: 26px !important;
        }
        
        .about-story-text h2 {
            font-size: 26px !important;
        }
        
        .about-story-text p {
            font-size: 14px !important;
        }
    }
    
    /* Small phones (up to 480px) */
    @media (max-width: 480px) {
        .about-story-image {
            height: 220px !important;
        }
        
        .hero-section {
            padding: 30px 15px !important;
        }
        
        .hero-title {
            font-size: 28px !important;
        }
        
        .about-story-text h2 {
            font-size: 22px !important;
        }
        
        .visit-us-section {
            padding: 25px 15px !important;
        }
        
        .stats-container {
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            gap: 8px !important;
            justify-content: space-between !important;
        }
        
        .stat-item {
            flex: 1 !important;
            min-width: 0 !important;
        }
        
        .stat-item div:first-child {
            font-size: 22px !important;
        }
        
        .stat-item div:last-child {
            font-size: 9px !important;
            white-space: normal !important;
        }
        
        .values-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 8px !important;
        }
        
        .value-card {
            padding: 10px 3px !important;
            min-height: 120px !important;
            overflow: hidden !important;
            word-wrap: break-word !important;
            overflow-wrap: break-word !important;
            width: 100% !important;
            box-sizing: border-box !important;
        }
        
        .value-icon {
            width: 35px !important;
            height: 35px !important;
            flex-shrink: 0 !important;
            margin-bottom: 4px !important;
        }
        
        .value-title {
            font-size: 10px !important;
            word-wrap: break-word !important;
            overflow-wrap: break-word !important;
            margin-bottom: 3px !important;
        }
        
        .section-description {
            font-size: 8px !important;
            word-wrap: break-word !important;
            overflow-wrap: break-word !important;
            line-height: 1.1 !important;
        }
        
        .visit-us-grid {
            flex-direction: column !important;
            gap: 15px !important;
            align-items: center !important;
        }
        
        .visit-us-item {
            flex: 1 1 100% !important;
            width: 100% !important;
            max-width: 280px !important;
        }
        
        .visit-us-icon {
            width: 45px !important;
            height: 45px !important;
        }
        
        .visit-us-icon svg {
            width: 20px !important;
            height: 20px !important;
        }
        
        .visit-us-button {
            width: 100% !important;
            padding: 12px 25px !important;
            font-size: 13px !important;
            max-width: 280px !important;
        }
        
        .about-page-container {
            padding: 0 6px !important;
        }
    }
    
    /* Fix horizontal scroll */
    .about-page-container {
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

export default AboutPage;