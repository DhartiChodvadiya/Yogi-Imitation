import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, CircularProgress, Box } from '@mui/material';
import ProfilePage from './pages/user/ProfilePage';
import ProductsPage from './pages/user/ProductsPage';
import ProductDetailPage from './pages/user/ProductDetailPage';
import { Favorite, FavoriteBorder, Share } from '@mui/icons-material';
import CartPage from './pages/user/CartPage';
import CheckoutPage from './pages/user/CheckoutPage';
import ContactPage from './pages/user/ContactPage';
import AdminOrders from './pages/admin/AdminOrders';
import OrderHistoryPage from './pages/user/OrderHistoryPage';
import SearchPage from './pages/user/SearchPage';
import AboutPage from './pages/user/AboutUsPage';
import ForgotPasswordPage from './pages/user/ForgotPasswordPage';
import OrderDetailsPage from './pages/user/OrderDetailsPage';
import AdminReviews from './pages/admin/AdminReviews';
import { useNewOrderPopup } from './components/NewOrderPopup';
import AdminMessages from './pages/admin/AdminMessages';
import FAQPage from './pages/user/FAQPage';
import PrivacyPage from './pages/user/PrivacyPage';
import TermsPage from './pages/user/TermsPage';
import ReturnProductPage from './pages/user/ReturnProductPage';
import AdminReturns from './pages/admin/AdminReturns';


// NAV LINK COMPONENT
function NavLink({ children, to, exact, ...props }) {
  const location = useLocation();
  const isActive = exact ? location.pathname === to : location.pathname.startsWith(to);

  return (
    <Link
      to={to}
      style={{
        padding: '8px 16px',
        color: isActive ? '#d4af37' : '#333',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: isActive ? '600' : '500',
        position: 'relative',
        transition: 'all 0.3s ease',
        borderRadius: '4px',
        background: isActive ? 'rgba(212,175,55,0.08)' : 'transparent'
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.target.style.color = '#d4af37';
          e.target.style.background = 'rgba(212,175,55,0.05)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.target.style.color = '#333';
          e.target.style.background = 'transparent';
        }
      }}
      {...props}
    >
      {children}
      {isActive && (
        <span style={{
          position: 'absolute',
          bottom: '-2px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '20px',
          height: '2px',
          background: '#d4af37',
          borderRadius: '2px'
        }} />
      )}
    </Link>
  );
}

// DROPDOWN MENU COMPONENT
function DropdownMenu({ label, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div
      ref={dropdownRef}
      style={{ position: 'relative' }}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        style={{
          background: 'transparent',
          border: 'none',
          padding: '8px 16px',
          fontSize: '14px',
          fontWeight: '500',
          color: '#333',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          transition: 'all 0.3s ease',
          borderRadius: '4px'
        }}
        onMouseEnter={(e) => {
          e.target.style.color = '#d4af37';
          e.target.style.background = 'rgba(212,175,55,0.05)';
        }}
        onMouseLeave={(e) => {
          e.target.style.color = '#333';
          e.target.style.background = 'transparent';
        }}
      >
        {label}
        <span style={{
          display: 'inline-block',
          transition: 'transform 0.3s ease',
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0)'
        }}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'white',
          minWidth: '200px',
          borderRadius: '12px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          padding: '8px 0',
          marginTop: '8px',
          border: '1px solid rgba(0,0,0,0.04)',
          zIndex: 1000
        }}>
          {children}
        </div>
      )}
    </div>
  );
}

// DROPDOWN ITEM
function DropdownItem({ children, to }) {
  return (
    <Link
      to={to}
      style={{
        display: 'block',
        padding: '10px 20px',
        color: '#333',
        textDecoration: 'none',
        fontSize: '14px',
        transition: 'all 0.2s ease',
        borderLeft: '3px solid transparent'
      }}
      onMouseEnter={(e) => {
        e.target.style.background = 'rgba(212,175,55,0.05)';
        e.target.style.borderLeftColor = '#d4af37';
        e.target.style.color = '#d4af37';
      }}
      onMouseLeave={(e) => {
        e.target.style.background = 'transparent';
        e.target.style.borderLeftColor = 'transparent';
        e.target.style.color = '#333';
      }}
    >
      {children}
    </Link>
  );
}

// ICON BUTTON WITH BADGE - SIMPLE FIX
function IconButton({ children, badge, as: Component = 'button', noHoverBg = false, ...props }) {
  const Element = Component;

  return (
    <Element
      style={{
        position: 'relative',
        padding: '8px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        color: '#333',
        borderRadius: '50%',
        transition: 'all 0.3s ease',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '48px',
        height: '48px',
        textDecoration: 'none',
        overflow: 'visible'
      }}
      onMouseEnter={(e) => {
        if (!noHoverBg) {
          e.target.style.background = 'rgba(0,0,0,0.04)';
        }
      }}
      onMouseLeave={(e) => {
        if (!noHoverBg) {
          e.target.style.background = 'transparent';
        }
      }}
      {...props}
    >
      <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        {children}
        {typeof badge === 'number' && (
          <span style={{
            position: 'absolute',
            top: '-10px',
            right: '-10px',
            background: '#1a1a1a',
            color: 'white',
            fontSize: '10px',
            fontWeight: '700',
            minWidth: '18px',
            height: '18px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 5px',
            boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
            border: '2px solid white',
            lineHeight: '1',
            boxSizing: 'border-box',
            pointerEvents: 'none',
            zIndex: 9999
          }}>
            {badge}
          </span>
        )}
      </div>
    </Element>
  );
}

// MOBILE NAV LINK
function MobileNavLink({ children, to, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      style={{
        display: 'block',
        padding: '12px 0',
        color: '#333',
        textDecoration: 'none',
        fontSize: '16px',
        fontWeight: '500',
        borderBottom: '1px solid rgba(0,0,0,0.04)',
        transition: 'all 0.3s ease'
      }}
      onMouseEnter={(e) => {
        e.target.style.color = '#d4af37';
        e.target.style.paddingLeft = '8px';
      }}
      onMouseLeave={(e) => {
        e.target.style.color = '#333';
        e.target.style.paddingLeft = '0';
      }}
    >
      {children}
    </Link>
  );
}

// ============================================================
// HERO SECTION - EMRUPHI STYLE HORIZONTAL SLIDER WITH TEXT OVERLAY
// Full-width image slider with left-aligned text, dot navigation
// ============================================================
const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1721807551235-4072be6913c0?w=1400&auto=format&fit=crop&q=80',
    mobileImage: 'https://images.unsplash.com/photo-1721807551235-4072be6913c0?w=400&auto=format&fit=crop&q=80',
    label: 'NEW ARRIVALS',
    heading: 'Luxury Looks,',
    headingLine2: 'Affordable Style',
    description: 'Hand-finished imitation jewelry for modern fashion lovers.',
    ctaText: 'Explore Collection →',
    link: '/products',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1400&auto=format&fit=crop&q=80',
    mobileImage: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&auto=format&fit=crop&q=80',
    label: 'BRIDAL',
    heading: 'Timeless',
    headingLine2: 'Bridal Collection',
    description: 'Stunning bridal sets crafted for your perfect day.',
    ctaText: 'Bridal Collection →',
    link: '/products?category=BridalSets',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1515562141589-67f0d569b6c2?w=1400&auto=format&fit=crop&q=80',
    mobileImage: 'https://images.unsplash.com/photo-1515562141589-67f0d569b6c2?w=400&auto=format&fit=crop&q=80',
    label: 'TRENDING',
    heading: 'Shop the',
    headingLine2: 'Latest Trends',
    description: 'Discover our newest designs loved by thousands.',
    ctaText: 'Shop Now →',
    link: '/products',
  },
];

const AUTOPLAY_MS = 5000;
const SLIDE_MS = 800;
const SWIPE = 50;

function HeroSection( ) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState(new Set());
  const timerRef = useRef(null);
  const touchStartX = useRef(0);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragLastX = useRef(0);

  const total = heroSlides.length;

  const handleImageLoad = (id) => {
    setLoadedSlides((prev) => new Set([...prev, id]));
  };

  const goTo = (index) => {
    if (total <= 1) return;
    setActiveIndex(((index % total) + total) % total);
  };

  const next = () => goTo(activeIndex + 1);
  const prev = () => goTo(activeIndex - 1);

  const reset = () => {
    clearTimeout(timerRef.current);
    if (total > 1) timerRef.current = setTimeout(next, AUTOPLAY_MS);
  };

  useEffect(() => {
    reset();
    return () => clearTimeout(timerRef.current);
  }, [activeIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].screenX;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > SWIPE) {
      diff > 0 ? next() : prev();
    }
    reset();
  };

  const handleMouseDown = (e) => {
    isDragging.current = true;
    dragStartX.current = dragLastX.current = e.pageX;
    clearTimeout(timerRef.current);
  };

  const handleMouseMove = (e) => {
    if (isDragging.current) dragLastX.current = e.pageX;
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    const walked = dragLastX.current - dragStartX.current;
    isDragging.current = false;
    if (Math.abs(walked) > SWIPE) {
      walked < 0 ? next() : prev();
    }
    reset();
  };

  const handleDotClick = (index) => {
    goTo(index);
    reset();
  };

  return (
    <div
      className="hero-full-width"
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        userSelect: 'none',
        background: '#000',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          paddingTop: '37.5%',
        }}
        className="hero-aspect-container"
      >
        <style>{`
          @media (min-width: 768px) {
            .hero-aspect-container {
              padding-top: 37.5% !important;
            }
          }
          @media (max-width: 767px) {
            .hero-aspect-container {
              padding-top: 56.3% !important;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .hero-slide {
              transition: none !important;
            }
          }
        `}</style>

        {/* Slides wrapper - horizontal slider */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            overflow: 'hidden',
          }}
          onMouseEnter={() => clearTimeout(timerRef.current)}
          onMouseLeave={() => { if (total > 1) reset(); }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          <div
            style={{
              display: 'flex',
              width: `${total * 100}%`,
              height: '100%',
              transform: `translateX(-${activeIndex * (100 / total)}%)`,
              transition: `transform ${SLIDE_MS}ms cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
              willChange: 'transform',
            }}
          >
            {heroSlides.map((slide, index) => (
              <div
                key={slide.id}
                className="hero-slide"
                style={{
                  width: `${100 / total}%`,
                  height: '100%',
                  flexShrink: 0,
                  position: 'relative',
                  background: '#000',
                }}
              >
                {/* Background image */}
                <img
                  src={slide.image}
                  alt=""
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: loadedSlides.has(slide.id) ? 1 : 0,
                    transition: 'opacity 600ms ease',
                  }}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchpriority={index === 0 ? 'high' : 'auto'}
                  onLoad={() => handleImageLoad(slide.id)}
                  onError={() => handleImageLoad(slide.id)}
                />

                {/* Dark gradient overlay for text readability */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.1) 100%)',
                    zIndex: 1,
                  }}
                />

                {/* Text content - left aligned like Emruphi */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    paddingLeft: '5%',
                    paddingRight: '40%',
                    boxSizing: 'border-box',
                  }}
                >
                  <p style={{
                    fontSize: 'clamp(10px, 1.2vw, 13px)',
                    fontWeight: '600',
                    color: 'rgba(255,255,255,0.7)',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    margin: '0 0 12px 0',
                    fontFamily: 'sans-serif',
                  }}>
                    {slide.label}
                  </p>

                  <h1 style={{
                    fontSize: 'clamp(28px, 4.5vw, 52px)',
                    fontFamily: "'Playfair Display', serif",
                    color: 'white',
                    margin: '0 0 8px 0',
                    lineHeight: '1.15',
                    fontWeight: '700',
                  }}>
                    {slide.heading}  

                    <span style={{ color: '#d4af37' }}>{slide.headingLine2}</span>
                  </h1>

                  <p style={{
                    fontSize: 'clamp(13px, 1.5vw, 16px)',
                    color: 'rgba(255,255,255,0.75)',
                    lineHeight: '1.6',
                    margin: '0 0 24px 0',
                    maxWidth: '420px',
                  }}>
                    {slide.description}
                  </p>

                  <Link to={slide.link} style={{
                    display: 'inline-flex',
                    textDecoration: 'none',
                    width: 'fit-content',
                  }}>
                    <button style={{
                      background: '#d4af37',
                      color: '#1a1a1a',
                      padding: '12px 28px',
                      border: 'none',
                      borderRadius: '4px',
                      fontSize: 'clamp(12px, 1.3vw, 15px)',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      whiteSpace: 'nowrap',
                      letterSpacing: '0.5px',
                    }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#c4a030';
                        e.currentTarget.style.transform = 'translateX(4px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '#d4af37';
                        e.currentTarget.style.transform = 'translateX(0)';
                      }}>
                      {slide.ctaText}
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots navigation - bottom center */}
        {total > 1 && (
          <div
            style={{
              position: 'absolute',
              bottom: '1.2rem',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: '8px',
              zIndex: 10,
              alignItems: 'center',
            }}
          >
            {heroSlides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleDotClick(index);
                }}
                aria-label={`Go to slide ${index + 1}`}
                style={{
                  height: '3px',
                  width: index === activeIndex ? '32px' : '16px',
                  borderRadius: '2px',
                  background: index === activeIndex
                    ? 'rgba(255,255,255,0.95)'
                    : 'rgba(255,255,255,0.4)',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  outline: 'none',
                }}
                onMouseEnter={(e) => {
                  if (index !== activeIndex) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.7)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (index !== activeIndex) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.4)';
                  }
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


// ============================================================
// USER LAYOUT - Main Store Layout
// ============================================================
function Layout({ children }) {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [wishlistCount, setWishlistCount] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  const loadUser = () => {
    const userData = sessionStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      setUser(null);
    }
  };

  const fetchCart = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setCart({ items: [], total: 0 });
        return;
      }

      const response = await fetch('/api/cart', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Cart fetched:', data);
        setCart({ ...data });
      } else {
        setCart({ items: [], total: 0 });
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error);
      setCart({ items: [], total: 0 });
    }
  };

  const fetchWishlistCount = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setWishlistCount(0);
        return;
      }

      const response = await fetch('/api/wishlist', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        const count = data.items ? data.items.length : 0;
        console.log('Fetched wishlist count:', count);
        setWishlistCount(count);
      } else {
        setWishlistCount(0);
      }
    } catch (error) {
      console.error('Failed to fetch wishlist count:', error);
      setWishlistCount(0);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Replace the entire useEffect with this:
  useEffect(() => {
    loadUser();

    const handleStorageChange = (e) => {
      if (e.key === 'user' || e.key === null) {
        loadUser();
      }
    };

    const handleUserUpdate = () => {
      loadUser();
      fetchCart();
      fetchWishlistCount();
    };

    const handleCartUpdate = () => {
      console.log('Cart update event received');
      fetchCart();
    };

    const handleWishlistUpdate = async () => {
      console.log('Wishlist update event received');
      await fetchWishlistCount();
    };

    // Add listeners
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('userUpdated', handleUserUpdate);
    window.addEventListener('cartUpdated', handleCartUpdate);
    window.addEventListener('wishlistUpdated', handleWishlistUpdate);

    // Initial fetch
    fetchCart();
    fetchWishlistCount();

    // Cleanup
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userUpdated', handleUserUpdate);
      window.removeEventListener('cartUpdated', handleCartUpdate);
      window.removeEventListener('wishlistUpdated', handleWishlistUpdate);
    };
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setUser(null);
    setCart({ items: [], total: 0 });
    setWishlistCount(0);
    setDropdownOpen(false);
    navigate('/');
    window.dispatchEvent(new Event('userUpdated'));
  };

  const DropdownItem = ({ icon, label, onClick, style }) => (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '10px 20px',
        cursor: 'pointer',
        transition: 'background 0.2s ease',
        fontSize: '14px',
        color: '#1a1a1a',
        ...style,
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = '#f8f5f0'}
      onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
    >
      <span style={{ fontSize: '18px', width: '24px' }}>{icon}</span>
      <span>{label}</span>
    </div>
  );

  return (
    <div style={{ fontFamily: "'Poppins', 'Segoe UI', sans-serif", background: '#f8f5f0' }}>
      {/* Top Bar */}
      <div style={{
        background: '#1a1a1a',
        color: '#d4af37',
        textAlign: 'center',
        padding: '8px 0',
        fontSize: '13px',
        letterSpacing: '0.5px',
        position: 'relative',
        zIndex: 1001,
      }}>
        ✨ Free Shipping on orders above ₹999 | Use code YOGI10 for 10% off
      </div>

      {/* Main Navigation */}
      <nav style={{
        background: 'white',
        padding: '8px 10px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #eee',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        minHeight: '50px',
        overflow: 'visible',
        width: '100%',
      }}>
        {/* Logo - Left side */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          flexShrink: 0,
        }}>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              flexDirection: 'column',
              gap: '3px'
            }}
            className="hamburger-btn"
          >
            <span style={{ width: '22px', height: '2px', background: '#1a1a1a', display: 'block' }} />
            <span style={{ width: '16px', height: '2px', background: '#1a1a1a', display: 'block' }} />
            <span style={{ width: '22px', height: '2px', background: '#1a1a1a', display: 'block' }} />
          </button>

          <Link to="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
            color: '#1a1a1a',
            flexShrink: 0,
          }}>
            <img
              src="/a4bfd0dc-5603-4725-aa86-4c89003abc21.png"
              alt="Yogi Imitation Logo"
              style={{
                height: '32px',
                width: '32px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid #1a1a1a',
              }}
            />
            <span style={{
              fontSize: 'clamp(12px, 1.8vw, 18px)',
              fontWeight: '700',
              fontFamily: "'Playfair Display', serif",
              letterSpacing: '-0.5px',
              whiteSpace: 'nowrap',
            }}>
              YOGI IMITATION
            </span>
          </Link>
        </div>

        {/* Navigation Links - Center */}
        <div className="desktop-nav-links" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '25px',
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
        }}>
          <Link to="/" style={{ color: '#1a1a1a', textDecoration: 'none', fontSize: 'clamp(15px, 1.2vw, 13px)', fontWeight: '500', whiteSpace: 'nowrap' }}>Home</Link>
          <Link to="/products" style={{ color: '#1a1a1a', textDecoration: 'none', fontSize: 'clamp(15px, 1.2vw, 13px)', fontWeight: '500', whiteSpace: 'nowrap' }}>Products</Link>
          <Link to="/about" style={{ color: '#1a1a1a', textDecoration: 'none', fontSize: 'clamp(15px, 1.2vw, 13px)', fontWeight: '500', whiteSpace: 'nowrap' }}>About Us</Link>
          <Link to="/contact" style={{ color: '#1a1a1a', textDecoration: 'none', fontSize: 'clamp(15px, 1.2vw, 13px)', fontWeight: '500', whiteSpace: 'nowrap' }}>Contact Us</Link>
        </div>

        {/* Icons - Right side */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          <IconButton as={Link} to="/search" style={{ padding: '4px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </IconButton>

          <div style={{ position: 'relative' }} ref={dropdownRef}>
            <div
              onClick={() => {
                if (user) {
                  setDropdownOpen(!dropdownOpen);
                } else {
                  navigate('/login');
                }
              }}
              style={{
                padding: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                transition: 'background 0.2s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.04)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>

            {/* Dropdown Menu - keep the same */}
            {dropdownOpen && user && (
              <div style={{
                position: 'absolute',
                top: '40px',
                right: '0',
                background: 'white',
                borderRadius: '12px',
                boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
                minWidth: '200px',
                padding: '8px 0',
                zIndex: 9999,
                border: '1px solid #f0ebe5',
                overflow: 'hidden',
              }}>
                {/* User Info */}
                <div style={{
                  padding: '12px 20px',
                  borderBottom: '1px solid #f0ebe5',
                  marginBottom: '4px'
                }}>
                  <div style={{ fontWeight: '600', color: '#1a1a1a', fontSize: '14px' }}>
                    {user.fullName || 'User'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#999' }}>
                    {user.email || ''}
                  </div>
                </div>

                {/* My Profile */}
                <DropdownItem
                  label="My Profile"
                  onClick={() => {
                    setDropdownOpen(false);
                    navigate('/profile');
                  }}
                />

                {/* My Orders */}
                <DropdownItem
                  label="My Orders"
                  onClick={() => {
                    setDropdownOpen(false);
                    navigate('/orders');
                  }}
                />

                {/* Logout */}
                <DropdownItem
                  label="Logout"
                  onClick={handleLogout}
                  style={{ color: '#d32f2f' }}
                />
              </div>
            )}
          </div>

          <IconButton
            as={Link}
            to="/wishlist"
            badge={wishlistCount}
            style={{ padding: '4px' }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </IconButton>

          <IconButton as={Link} to="/cart" badge={cart?.items?.length || 0} style={{ padding: '4px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
          </IconButton>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 9999,
          animation: 'fadeIn 0.3s ease'
        }} onClick={() => setMobileMenuOpen(false)}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            width: '300px',
            background: 'white',
            padding: '30px',
            animation: 'slideIn 0.3s ease',
            overflowY: 'auto'
          }} onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setMobileMenuOpen(false)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'none',
                border: 'none',
                fontSize: '24px',
                cursor: 'pointer',
                color: '#333'
              }}
            >
              ✕
            </button>

            <div style={{ marginTop: '40px' }}>
              <MobileNavLink to="/" onClick={() => setMobileMenuOpen(false)}>Home</MobileNavLink>
              <MobileNavLink to="/products" onClick={() => setMobileMenuOpen(false)}>All Products</MobileNavLink>
              <MobileNavLink to="/products?category=BridalSets" onClick={() => setMobileMenuOpen(false)}>Bridal Collection</MobileNavLink>

              {/* New: About Us and Contact Us links */}
              <MobileNavLink to="/about" onClick={() => setMobileMenuOpen(false)}>About Us</MobileNavLink>
              <MobileNavLink to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact Us</MobileNavLink>

              <div style={{ marginTop: '20px' }}>
                <h4 style={{ color: '#999', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Categories</h4>
                <MobileNavLink to="/products?category=Necklaces" onClick={() => setMobileMenuOpen(false)}>Necklaces</MobileNavLink>
                <MobileNavLink to="/products?category=Earrings" onClick={() => setMobileMenuOpen(false)}>Earrings</MobileNavLink>
                <MobileNavLink to="/products?category=Bangles" onClick={() => setMobileMenuOpen(false)}>Bangles</MobileNavLink>
                <MobileNavLink to="/products?category=Rings" onClick={() => setMobileMenuOpen(false)}>Rings</MobileNavLink>
                <MobileNavLink to="/products?category=Mangalsutra" onClick={() => setMobileMenuOpen(false)}>Mangalsutra</MobileNavLink>
                <MobileNavLink to="/products?category=Anklets" onClick={() => setMobileMenuOpen(false)}>Anklets</MobileNavLink>
                <MobileNavLink to="/products?category=HairAccessories" onClick={() => setMobileMenuOpen(false)}>Hair Accessories</MobileNavLink>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideIn {
    from { transform: translateX(-100%); }
    to { transform: translateX(0); }
  }
  @keyframes scrollCategories {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
  .category-horizontal-scroll::-webkit-scrollbar {
    display: none;
  }
  .category-horizontal-scroll {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  body {
    margin: 0;
    padding: 0;
    overflow-x: hidden;
  }
  * {
    box-sizing: border-box;
  }
  /* Fix for sticky navbar */
  nav {
    position: sticky !important;
    top: 0 !important;
    z-index: 1000 !important;
    background: white !important;
  }
  /* FIX FOR MOBILE HERO GAP */
  #root, .app-container, .layout-container {
    width: 100% !important;
    max-width: 100% !important;
    overflow-x: hidden !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  /* Main content spacing */
  .main-content-wrapper {
    padding: 20px 20px 0 20px !important;
    max-width: 1200px !important;
    margin: 0 auto !important;
    width: 100% !important;
  }
  /* Hero full width override */
  .hero-full-width {
    margin-left: -20px !important;
    margin-right: -20px !important;
    width: calc(100% + 40px) !important;
  }
  @media (max-width: 768px) {
  .hamburger-btn {
    display: flex !important;
  }
  .desktop-nav-links {
    display: none !important;
  }
  .category-grid {
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 15px !important;
  }
  .trending-grid {
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 15px !important;
  }
  .category-card-image {
    height: 200px !important;
  }
  .trending-card-image {
    height: 200px !important;
  }
  .main-content-wrapper {
    padding: 15px 15px 0 15px !important;
  }
  .hero-full-width {
    margin-left: -15px !important;
    margin-right: -15px !important;
    width: calc(100% + 30px) !important;
  }
  /* Shop by craft mobile spacing */
  .shop-by-craft-section {
    padding: 5px 0 !important;
    margin-bottom: 0 !important;
  }
  .shop-by-craft-title {
    margin-bottom: 3px !important;
  }
  .shop-by-craft-title span {
    font-size: 14px !important;
    letter-spacing: 2px !important;
  }
  .shop-by-craft-title div {
    width: 20px !important;
  }
}
  @media (min-width: 769px) {
    .hamburger-btn {
      display: none !important;
    }
    .desktop-nav-links {
      display: flex !important;
    }
  }

  /* Trending Grid styles */
  .trending-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 25px;
    max-width: 100%;
    margin: 0 auto;
  }

  @media (max-width: 1024px) {
    .trending-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 10px !important;
    }
  }

  @media (max-width: 768px) {
    .trending-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 8px !important;
    }
    .trending-grid > div > div:first-child {
      height: 130px !important;
    }
    .trending-grid > div > div:last-child {
      padding: 4px 6px 6px !important;
    }
    .trending-grid h4 {
      font-size: 10px !important;
      min-height: 22px !important;
    }
    .trending-grid [style*="font-size: 13px"] {
      font-size: 11px !important;
    }
    .trending-grid button {
      font-size: 9px !important;
      padding: 3px !important;
    }
    .trending-grid [style*="font-size: 8px"] {
      font-size: 7px !important;
    }
    .trending-grid [style*="font-size: 9px"] {
      font-size: 8px !important;
    }
  }

  @media (max-width: 480px) {
    .trending-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 6px !important;
    }
    .trending-grid > div > div:first-child {
      height: 110px !important;
    }
  }
`}</style>

      <div className="main-content-wrapper" style={{
        padding: '20px 20px 0 20px',
        minHeight: '60vh',
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {children}
      </div>

      {/* Footer */}
      <footer style={{
        background: '#1a1a1a',
        color: 'rgba(255,255,255,0.8)',
        padding: '50px 40px 30px',
        marginTop: '40px',
        borderTop: '3px solid #0e0b04'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '30px',
            marginBottom: '35px'
          }}>
            <div>
              <h4 style={{ color: 'white', marginBottom: '15px', fontSize: '13px', fontWeight: '600', letterSpacing: '0.5px' }}>ABOUT US</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Link to="/contact" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Contact Us</Link>
                <Link to="/faq" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Frequently Asked Questions</Link>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>G 98, Sumeru City Mall,
                  Sudama Chowk, Mota Varachha,
                  Surat, Gujarat 395006</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>info@yogiimitation.com (9 am-7 pm)</div>
              </div>
            </div>

            <div>
              <h4 style={{ color: 'white', marginBottom: '15px', fontSize: '13px', fontWeight: '600', letterSpacing: '0.5px' }}>CUSTOMER DELIGHT</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Link to="/contact" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Contact Us</Link>
                <Link to="/faq" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>FAQ</Link>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>+91 9624446000</div>
                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>(9 am-7 pm, 7 days a week)</div>
              </div>
            </div>

            <div>
              <h4 style={{ color: 'white', marginBottom: '15px', fontSize: '13px', fontWeight: '600', letterSpacing: '0.5px' }}>POLICIES</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Link to="/about" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Who we are?</Link>
                <Link to="/investors" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Investor Relations</Link>
                <Link to="/philosophy" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Design Philosophy</Link>
              </div>
            </div>

            <div>
              <h4 style={{ color: 'white', marginBottom: '15px', fontSize: '13px', fontWeight: '600', letterSpacing: '0.5px' }}>SHOP WITH CONFIDENCE</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>7-Day Returns</div>
                <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px' }}>Lifetime Exchange & Buy back</div>
                <Link to="/privacy" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Privacy Policy</Link>
                <Link to="/terms" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '13px' }}>Terms & Conditions</Link>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginBottom: '30px' }}></div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '40px',
            marginBottom: '30px'
          }}>
            <div>
              <h4 style={{ color: 'white', marginBottom: '15px', fontSize: '13px', fontWeight: '600' }}>DOWNLOAD YOGI APP</h4>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', marginBottom: '15px', lineHeight: '1.5' }}>
                Shining new app, made just for you! It's Free, Easy & Smart.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href="https://play.google.com/store/apps/details?id=com.yogiimitation.app"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label="Download on Google Play"
                  style={{
                    background: 'transparent',
                    padding: 0,
                    transition: 'opacity 0.3s',
                    display: 'inline-flex',
                    alignItems: 'center',
                    opacity: 1,
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                  <img
                    src="https://npimg2.bluestone.com/bs-react-resources/assets/gplay.svg"
                    alt="Google Play"
                    style={{ height: '40px', width: 'auto' }}
                  />
                </a>
                <a
                  href="https://apps.apple.com/in/app/yogi-imitation/id123456789"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  aria-label="Download on the App Store"
                  style={{
                    background: 'transparent',
                    padding: 0,
                    transition: 'opacity 0.3s',
                    display: 'inline-flex',
                    alignItems: 'center',
                    opacity: 1,
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
                  onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                >
                  <img
                    src="https://npimg2.bluestone.com/bs-react-resources/assets/appstore.svg"
                    alt="App Store"
                    style={{ height: '40px', width: 'auto' }}
                  />
                </a>
              </div>
            </div>

            <div>
              <h4 style={{ color: 'white', marginBottom: '15px', fontSize: '13px', fontWeight: '600' }}>SUBSCRIBE TO OUR NEWSLETTER</h4>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <input
                  type="email"
                  placeholder="Enter email for our newsletter"
                  style={{
                    flex: 1,
                    padding: '10px 15px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '4px',
                    fontSize: '13px',
                    minWidth: '150px',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'white',
                    outline: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.2)'}
                />
                <button style={{
                  padding: '10px 25px',
                  background: '#d4af37',
                  color: '#1a1a1a',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  fontSize: '13px',
                  transition: 'background 0.3s',
                  whiteSpace: 'nowrap'
                }}
                  onMouseEnter={(e) => e.target.style.background = '#c4a030'}
                  onMouseLeave={(e) => e.target.style.background = '#d4af37'}>
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            borderTop: '1px solid rgba(255,255,255,0.125)',
            paddingTop: '24px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>Follow us on</span>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener nofollow"
                  aria-label="Facebook"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f0f0f0'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://twitter.com/"
                  target="_blank"
                  rel="noopener nofollow"
                  aria-label="X (Twitter)"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f0f0f0'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#000">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noopener nofollow"
                  aria-label="YouTube"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f0f0f0'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF0000">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/yogi__imitation/?hl=en"
                  target="_blank"
                  rel="noopener nofollow"
                  aria-label="Instagram"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f0f0f0'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#E4405F">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                </a>
                <a
                  href="https://in.pinterest.com/"
                  target="_blank"
                  rel="noopener nofollow"
                  aria-label="Pinterest"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.3s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f0f0f0'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#E60023">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.244 3.768-5.487 0-2.866-2.061-4.872-5.008-4.872-3.41 0-5.409 2.556-5.409 5.198 0 1.03.397 2.136.892 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.162 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.616 0 11.984-5.367 11.984-11.987C23.999 5.367 18.633 0 12.017 0z" />
                  </svg>
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>We Accept:</span>
              <div style={{ display: 'flex', flexWrap: 'wrap' }}>
                <div style={{
                  width: '48px',
                  height: '32px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  overflow: 'hidden',
                  padding: '2px',
                  background: 'white'
                }}>
                  <img
                    alt="Mastercard"
                    style={{ width: '100%', objectFit: 'contain', borderRadius: '4px' }}
                    src="data:image/svg+xml,%3c!--%20Generated%20by%20IcoMoon.io%20--%3e%3csvg%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20width='36'%20height='28'%20viewBox='0%200%2036%2028'%3e%3ctitle%3ecc-mastercard%3c/title%3e%3cpath%20d='M10.484%2014.578h-0.203q-0.734%200-0.734%200.5%200%200.344%200.313%200.344%200.266%200%200.438-0.234t0.187-0.609zM16.656%2014.016h0.969v-0.047q0.016-0.063%200.008-0.102t-0.016-0.109-0.031-0.125-0.070-0.102-0.117-0.078-0.18-0.031q-0.438%200-0.562%200.594zM25.094%2014.578h-0.187q-0.75%200-0.75%200.5%200%200.344%200.313%200.344%200.266%200%200.438-0.234t0.187-0.609zM30.078%2014.172q0-0.641-0.469-0.641-0.297%200-0.484%200.313t-0.187%200.797q0%200.656%200.438%200.656%200.313%200%200.508-0.313t0.195-0.812zM7.5%2011.969h1.359l-0.688%204.094h-0.875l0.5-3.141-1.109%203.141h-0.609l-0.063-3.125-0.531%203.125h-0.828l0.688-4.094h1.266l0.031%202.547zM11.453%2013.641q0%200.094-0.063%200.656-0.25%201.578-0.266%201.766h-0.734l0.016-0.344q-0.313%200.406-0.906%200.406-0.359%200-0.586-0.25t-0.227-0.656q0-0.609%200.406-0.945t1.141-0.336q0.219%200%200.359%200.016%200-0.047%200.008-0.086t0.016-0.070%200.008-0.047q0-0.313-0.562-0.313-0.453%200-0.922%200.156%200-0.063%200.109-0.75%200.594-0.172%201.047-0.172%201.156%200%201.156%200.969zM13.891%2012.734l-0.125%200.766q-0.344-0.047-0.641-0.047-0.422%200-0.422%200.266%200%200.125%200.070%200.187t0.336%200.172q0.625%200.297%200.625%200.938%200%201.125-1.359%201.109-0.531%200-0.906-0.094%200-0.031%200.109-0.766%200.453%200.125%200.797%200.125%200.5%200%200.5-0.297%200-0.109-0.070-0.18t-0.336-0.195q-0.672-0.313-0.672-0.922%200-1.125%201.313-1.125%200.469%200%200.781%200.063zM15.266%2012.734h0.438l-0.109%200.812h-0.453q-0.031%200.266-0.102%200.633t-0.109%200.602-0.039%200.281q0%200.25%200.297%200.25%200.125%200%200.25-0.031l-0.125%200.734q-0.328%200.109-0.625%200.109-0.672%200-0.703-0.734%200-0.187%200.125-0.875%200.047-0.313%200.391-2.281h0.859zM18.438%2013.875q0%200.359-0.109%200.812h-1.734q-0.047%200.344%200.156%200.516t0.594%200.172q0.469%200%200.906-0.219l-0.141%200.844q-0.469%200.125-0.891%200.125-1.484%200-1.484-1.484%200-0.859%200.43-1.414t1.086-0.555q0.547%200%200.867%200.328t0.32%200.875zM20.609%2012.719q-0.203%200.359-0.344%200.969-0.344-0.031-0.484%200.375t-0.391%202h-0.875l0.047-0.219q0.344-2.031%200.453-3.109h0.797l-0.047%200.516q0.219-0.328%200.398-0.461t0.445-0.070zM23.531%2012.078l-0.141%200.891q-0.438-0.219-0.781-0.219-0.484%200-0.797%200.43t-0.313%201.102q0%200.469%200.211%200.734t0.602%200.266q0.328%200%200.75-0.203l-0.156%200.922q-0.438%200.125-0.781%200.125-0.703%200-1.117-0.477t-0.414-1.289q0-1.094%200.555-1.789t1.43-0.695q0.406%200%200.953%200.203zM26.063%2013.641q0%200.281-0.063%200.656-0.203%201.234-0.266%201.766h-0.719l0.016-0.344q-0.313%200.406-0.922%200.406-0.359%200-0.578-0.25t-0.219-0.656q0-0.609%200.398-0.945t1.133-0.336q0.234%200%200.359%200.016%200.031-0.109%200.031-0.203%200-0.313-0.562-0.313-0.453%200-0.922%200.156%200-0.063%200.125-0.75%200.594-0.172%201.047-0.172%201.141%200%201.141%200.969zM28.266%2012.719q-0.219%200.375-0.328%200.969-0.359-0.031-0.492%200.359t-0.398%202.016h-0.875l0.047-0.219q0.297-1.625%200.453-3.109h0.812q0%200.172-0.063%200.516%200.234-0.328%200.414-0.461t0.43-0.070zM30.469%2011.969h0.875l-0.672%204.094h-0.828l0.047-0.297q-0.359%200.359-0.812%200.359-0.484%200-0.773-0.375t-0.289-1q0-0.828%200.43-1.437t1.008-0.609q0.484%200%200.828%200.453zM32.203%2014q0-2.312-1.133-4.266t-3.094-3.094-4.273-1.141q-2.828%200-5.125%201.719%201.984%201.813%202.672%204.438h-0.781q-0.688-2.344-2.469-3.953-1.781%201.609-2.469%203.953h-0.781q0.688-2.625%202.672-4.438-2.297-1.719-5.125-1.719-2.312%200-4.273%201.141t-3.094%203.094-1.133%204.266%201.133%204.266%203.094%203.094%204.273%201.141q2.828%200%205.125-1.719-1.875-1.734-2.578-4.125h0.781q0.719%202.156%202.375%203.641%201.656-1.484%202.375-3.641h0.781q-0.703%202.391-2.578%204.125%202.297%201.719%205.125%201.719%202.312%200%204.273-1.141t3.094-3.094%201.133-4.266zM36%204v20q0%200.812-0.594%201.406t-1.406%200.594h-32q-0.812%200-1.406-0.594t-0.594-1.406v-20q0-0.812%200.594-1.406t1.406-0.594h32q0.812%200%201.406%200.594t0.594%201.406z'%3e%3c/path%3e%3c/svg%3e"
                  />
                </div>
                <div style={{
                  width: '48px',
                  height: '32px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  overflow: 'hidden',
                  padding: '2px',
                  background: 'white'
                }}>
                  <img
                    alt="Visa"
                    style={{ width: '100%', objectFit: 'contain', borderRadius: '4px' }}
                    src="data:image/svg+xml,%3c!--%20Generated%20by%20IcoMoon.io%20--%3e%3csvg%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20width='36'%20height='28'%20viewBox='0%200%2036%2028'%3e%3ctitle%3ecc-visa%3c/title%3e%3cpath%20d='M30.859%2015.469h-2.156q0.219-0.578%201.031-2.797l0.047-0.141q0.063-0.156%200.156-0.406t0.141-0.406l0.187%200.859zM8.297%2014.453l-0.906-4.609q-0.172-0.844-1.172-0.844h-4.188l-0.031%200.203q4.859%201.234%206.297%205.25zM11.094%209l-2.531%206.844-0.266-1.391q-0.406-1.094-1.328-2.023t-2.047-1.383l2.109%207.969h2.734l4.078-10.016h-2.75zM13.266%2019.031h2.594l1.625-10.031h-2.594zM25.266%209.25q-1.078-0.422-2.328-0.422-1.922%200-3.141%200.922t-1.234%202.391q-0.016%201.594%202.266%202.719%200.75%200.359%201.047%200.641t0.297%200.609q0%200.469-0.469%200.719t-1.078%200.25q-1.344%200-2.438-0.516l-0.344-0.172-0.359%202.25q1.156%200.531%202.891%200.531%202.031%200.016%203.258-0.922t1.258-2.5q0-1.656-2.188-2.719-0.766-0.391-1.109-0.656t-0.344-0.594q0-0.344%200.383-0.602t1.102-0.258q1.094-0.016%201.937%200.375l0.234%200.125zM31.906%209h-2q-1.016%200-1.359%200.844l-3.844%209.188h2.719l0.547-1.5h3.313q0.078%200.344%200.313%201.5h2.406zM36%204v20q0%200.812-0.594%201.406t-1.406%200.594h-32q-0.812%200-1.406-0.594t-0.594-1.406v-20q0-0.812%200.594-1.406t1.406-0.594h32q0.812%200%201.406%200.594t0.594%201.406z'%3e%3c/path%3e%3c/svg%3e"
                  />
                </div>
                <div style={{
                  width: '48px',
                  height: '32px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  overflow: 'hidden',
                  padding: '2px',
                  background: 'white'
                }}>
                  <img
                    alt="American Express"
                    style={{ width: '100%', objectFit: 'contain', height: '30px', borderRadius: '4px' }}
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAMAAAC6V+0/AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAGBQTFRFd4SnpLPKZHCYna7GLjVsWWSPS1SEQUp8jJy4lKO/hZSzVF2KlqbAmKjBPER4kJ+7bnugoK7Grr7SfYusipm3Rk+AFRpYoLDIiJe1ISZigpCxscLVmqvEnKzFoq/Gm6vEiEAM7AAAAOFJREFUeNpskd2SgyAMhUOAIPKnpZHqFvv+b1kU3ZvdM5xM5ptcJAcQ+x8JmD9dtR6uR7fD3pmUVTaf5YYFDNOTmF1q7rBWA945HhI1nDoswNIOiouAdWylQ4LNCIo1J7K5nHAeY7GbyGZ2yWfdJ4WbJCIIFDz9aP04oBwU6mVZJ5xUhPZO+EKtNCJqrdWisK8kReG3zRuSAPX0dO3p2QI5s1IIQ8wXDJzsOOC6vh5T3H8nPRiKa7Y4431mMKO1ATCw0m99wTcZbqKIhYy7owu+q0XnP3fI9dLR7fDfd3wFGACMxh2lvZkCHAAAAABJRU5ErkJggg=="
                  />
                </div>
              </div>
            </div>

            <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)', textAlign: 'center' }}>
              <p>© 2024 Yogi Imitation. All Rights Reserved.</p>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)' }}>CIN: L72900KA2011PLC059678</p>
            </div>
          </div>
        </div>

      </footer>
    </div>
  );
}

// ============================================================
// PRODUCT CARD COMPONENT
// ============================================================
function ProductCard({ product, onWishlistToggle, isWishlisted }) {
  const [isAdded, setIsAdded] = useState(false);
  const [isWishlistedState, setIsWishlistedState] = useState(isWishlisted || false);

  const discountedPrice = product.price - (product.price * (product.discount || 0) / 100);

  const handleAddToCart = async () => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      alert('Please login or register to add items to your cart!');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          productId: product._id,
          quantity: 1
        })
      });

      if (response.ok) {
        setIsAdded(true);

        // Fetch updated cart count
        const updatedCart = await fetch('http://localhost:5000/api/cart', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const cartData = await updatedCart.json();
        const newCount = cartData.items?.length || 0;

        // Dispatch both events
        window.dispatchEvent(new Event('cartUpdated'));
        window.dispatchEvent(new CustomEvent('cartCountUpdated', {
          detail: { count: newCount }
        }));

        // Force immediate update with custom event
        window.dispatchEvent(new Event('cartCountUpdated'));

        setTimeout(() => setIsAdded(false), 1000);
      }
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  const handleWishlist = async (e) => {
    e.stopPropagation();
    const token = sessionStorage.getItem('token');
    if (!token) {
      alert('Please login or register to add items to your wishlist!');
      return;
    }

    try {
      const url = `http://localhost:5000/api/wishlist/${isWishlistedState ? 'remove' : 'add'}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId: product._id })
      });

      if (response.ok) {
        setIsWishlistedState(!isWishlistedState);
        // Dispatch event to update badge in real-time
        window.dispatchEvent(new Event('wishlistUpdated'));
        if (onWishlistToggle) {
          onWishlistToggle(product._id);
        }
      } else {
        const error = await response.json();
        console.error('Wishlist toggle failed:', error);
      }
    } catch (error) {
      console.error('Failed to update wishlist:', error);
    }
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
      transition: 'all 0.3s',
      cursor: 'pointer',
      border: '1px solid rgba(0,0,0,0.04)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
      }}
    >
      <div style={{
        height: '220px',
        background: '#f0ebe5',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {product.images && product.images.length > 0 && product.images[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '📿';
            }}
          />
        ) : (
          <span style={{ fontSize: '48px' }}>📿</span>
        )}
        {product.discount > 0 && (
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            background: '#f53707',
            color: 'white',
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600'
          }}>
            {product.discount}% OFF
          </div>
        )}
        {isWishlistedState && (
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            background: '#C41E24',
            color: 'white',
            padding: '4px 10px',
            borderRadius: '20px',
            fontSize: '11px',
            fontWeight: '600'
          }}>
            ❤️ Wishlist
          </div>
        )}
      </div>
      <div style={{ padding: '14px 16px 18px', textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h4 style={{
          margin: '0 0 5px 0',
          fontSize: '15px',
          fontWeight: '600',
          color: '#1a1a1a',
          fontFamily: "'Poppins', sans-serif"
        }}>{product.name}</h4>
        <p style={{
          margin: '0 0 8px 0',
          fontSize: '12px',
          color: '#999'
        }}>{product.category || 'Jewelry'}</p>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '8px',
          marginTop: '4px'
        }}>
          <span style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#1a1a1a'
          }}>
            ₹{discountedPrice.toFixed(0)}
          </span>
          {product.discount > 0 && (
            <span style={{
              fontSize: '13px',
              color: '#999',
              textDecoration: 'line-through'
            }}>
              ₹{product.price}
            </span>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            window.location.href = `/product/${product._id}`;
          }}
          style={{
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            padding: '8px 16px',
            borderRadius: '20px',
            background: '#1a1a1a',
            color: 'white',
            border: 'none',
            fontSize: '12px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            width: '100%',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#d4af37';
            e.target.style.color = '#1a1a1a';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = '#1a1a1a';
            e.target.style.color = 'white';
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="none"
          >
            <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
          </svg>
          View Details
        </button>
      </div>
    </div>
  );
}

// ============================================================
// TRUST BADGES SECTION - Below Hero Section
// ============================================================
function TrustBadges() {
  const badges = [
    {
      title: 'Love Your First Order',
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="22" stroke="#c9a96e" strokeWidth="1.5" fill="none" />
          <path d="M24 34 C24 34, 14 27, 14 21 C14 18, 16 16, 19 16 C21 16, 23 17, 24 19 C25 17, 27 16, 29 16 C32 16, 34 18, 34 21 C34 27, 24 34, 24 34Z" stroke="#c9a96e" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        </svg>
       ),
    },
    {
      title: 'Free Shipping on Orders Above ₹999',
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="22" stroke="#c9a96e" strokeWidth="1.5" fill="none" />
          <path d="M16 28 L32 28 M20 24 L20 28 M24 20 L24 28 M28 22 L28 28" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 18 L24 12 L34 18 L34 28 L24 34 L14 28 Z" stroke="#c9a96e" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
        </svg>
       ),
    },
    {
      title: '7-Days Easy Returns',
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="22" stroke="#c9a96e" strokeWidth="1.5" fill="none" />
          <path d="M24 14 L24 24 L31 28" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 18 A10 10 0 1 1 18 18" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M30 14 L30 18 L34 18" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
       ),
    },
    {
      title: 'Premium Quality Handcrafted with Care',
      icon: (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="22" stroke="#c9a96e" strokeWidth="1.5" fill="none" />
          <path d="M18 30 L14 24 L20 18 L24 22 L34 14 L30 24 L34 28 L24 36 L20 32 L18 30Z" stroke="#c9a96e" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
          <path d="M24 22 L30 18" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M24 36 L20 32" stroke="#c9a96e" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
       ),
    },
  ];

  return (
    <div style={{
      width: '100%',
      background: '#fffaf5',
      padding: '48px 20px',
      textAlign: 'center',
      borderTop: '1px solid #f0ebe4',
      borderBottom: '1px solid #f0ebe4',
    }}>
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(20px, 3vw, 28px)',
        color: '#1a1a1a',
        margin: '0 0 36px 0',
        fontWeight: '600',
        letterSpacing: '0.3px',
      }}>
        Our Promises — Excellence You Can Trust
      </h2>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 'clamp(24px, 4vw, 64px)',
        flexWrap: 'wrap',
        maxWidth: '900px',
        margin: '0 auto',
      }}>
        {badges.map((badge, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
              width: 'clamp(120px, 18vw, 160px)',
            }}
          >
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              border: '1.5px solid #e8dfd2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#fff',
            }}>
              {badge.icon}
            </div>
            <p style={{
              fontSize: 'clamp(11px, 1.2vw, 13px)',
              color: '#4a4a4a',
              lineHeight: '1.4',
              margin: 0,
              fontWeight: '500',
              maxWidth: '140px',
            }}>
              {badge.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// HOME PAGE
// ============================================================
function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [timer, setTimer] = useState(null);

  useEffect(() => {
    fetchFeaturedProducts();
    fetchWishlist();
  }, []);

  // ✅ ADD THIS: Testimonials data INSIDE the Home component
  const testimonials = [
    {
      id: 1,
      name: "Priya S.",
      text: "The quality of their imitation jewelry is outstanding! I get compliments every time I wear their pieces.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/1.jpg"
    },
    {
      id: 2,
      name: "Rahul M.",
      text: "My wife absolutely loved the bridal set I bought from Yogi Imitation. The craftsmanship is exceptional!",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
      id: 3,
      name: "Neha K.",
      text: "I've been buying from Yogi Imitation for years. Their designs are always on-trend and the prices are unbeatable.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/3.jpg"
    }
  ];

  // Categories data for auto-scroll
  const categories = [
    {
      name: 'Necklaces',
      count: '45+',
      image: 'https://images.unsplash.com/photo-1721807551235-4072be6913c0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fG5lY2tsYWNlJTIwZ29sZHxlbnwwfHwwfHx8MA%3D%3D',
      bg: '#f8e8e8',
      category: 'Necklaces'
    },
    {
      name: 'Earrings',
      count: '52+',
      image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmVja2xhY2V8ZW58MHx8MHx8fDA%3D',
      bg: '#e8f0f8',
      category: 'Earrings'
    },
    {
      name: 'Bangles',
      count: '38+',
      image: 'https://images.unsplash.com/photo-1679156271456-d6068c543ee7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YmFuZ2xlc3xlbnwwfHwwfHx8MA%3D%3D',
      bg: '#f0f0e8',
      category: 'Bangles'
    },
    {
      name: 'Rings',
      count: '30+',
      image: 'https://kinclimg0.bluestone.com/f_webp,c_scale,w_1024,b_rgb:f0f0f0/giproduct/BISE0880R389_YAA18DIG4XXXXXXXX_ABCD00-PICS-00001-1024-76146.png',
      bg: '#f8f0e8',
      category: 'Rings'
    },
    {
      name: 'Bridal Sets',
      count: '25+',
      image: 'https://www.foreverjewelsindia.com/cdn/shop/files/FE1622C1-53C0-4ADF-9A50-B2F4F9692BA5.jpg?v=1738678100',
      bg: '#f8e8f0',
      category: 'Bridal Sets'
    },
    {
      name: 'Mangalsutra',
      count: '20+',
      image: 'https://kinclimg7.bluestone.com/f_webp,c_scale,w_1024,b_rgb:f0f0f0/giproduct/BIMA0780V16_YAA18XXXXXXXXXXXX_ABCD00-PICS-00000-1024-58562.png',
      bg: '#e8f8f0',
      category: 'Mangalsutra'
    },
    {
      name: 'Anklets',
      count: '15+',
      image: 'https://kinclimg7.bluestone.com/f_webp,c_scale,w_1024,b_rgb:f0f0f0/giproduct/BIAV0818A21_YAA14DIG6XXXXXXXX_ABCD00-PICS-00000-1024-81506.png',
      bg: '#f0f8e8',
      category: 'Anklets'
    },
    {
      name: 'Hair Acc.',
      count: '18+',
      image: 'https://ishhaara.com/cdn/shop/files/ishhaara-pachi-kundan-hair-accessories-60595758.jpg?v=1778053184',
      bg: '#f8f0f8',
      category: 'Hair Accessories'
    },
  ];

  const sliderItems = [
    {
      title: 'Necklaces',
      image: 'https://kinclimg6.bluestone.com/f_webp,c_scale,w_1024,b_rgb:f0f0f0/giproduct/BVEM0663N02_YAA18XXXXXXXXXXXX_ABCD00-BP-PICS-00000-1024-121587.png',
      link: '/products?category=Necklaces',
    },
    {
      title: 'Earrings',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9_szN_lhMbocT14VcS8Pvtpv_MHYU3A654g&s',
      link: '/products?category=Earrings',
    },
    {
      title: 'Bangles',
      image: 'https://kinclimg2.bluestone.com/f_webp,c_scale,w_1024,b_rgb:f0f0f0/giproduct/BIIP0089B49_YAA22XXXXXXXXXXXX_ABCD00-BP-PICS-00000-1024-18630.png',
      link: '/products?category=Bangles',
    },
    {
      title: 'Rings',
      image: 'https://kinclimg2.bluestone.com/f_webp,c_scale,w_1024,b_rgb:f0f0f0/giproduct/BVWP0136R47_RAA18DIG4XXXXXXXX_ABCD00-BP-PICS-00000-1024-22970.png',
      link: '/products?category=Rings',
    },
    {
      title: "Bridal Sets",
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgJ1sd2u6GWQEPHClEl4SmmSaAsVeYAdoj3g&s',
      link: '/products?category=BridalSets',
    },
    {
      title: 'Mangalsutra',
      image: 'https://www.swashaa.com/cdn/shop/articles/Why_Mangalsutra_Matters_jpg_9f968a95-c570-4401-a33f-77126df49d67.jpg?v=1781602485&width=1200',
      link: '/products?category=Mangalsutra',
    },
    {
      title: 'Anklets',
      image: 'https://m.media-amazon.com/images/I/61dGuyCM2KL._AC_UY300_.jpg',
      link: '/products?category=Anklets',
    },
    {
      title: 'Hair Accessories',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZB-vAYo9TtseBufJB-pRDG63F53hwuRQJmQ&s',
      link: '/products?category=HairAccessories',
    },
  ];

  // Auto-rotate slides
  useEffect(() => {
    if (sliderItems.length > 0) {
      startTimer();
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [currentSlide]);

  const startTimer = () => {
    if (timer) clearTimeout(timer);
    const newTimer = setTimeout(() => {
      setCurrentSlide((prev) => (prev === sliderItems.length - 1 ? 0 : prev + 1));
    }, 2000);
    setTimer(newTimer);
  };

  const resetTimer = () => {
    if (timer) clearTimeout(timer);
    startTimer();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? sliderItems.length - 1 : prev - 1));
    resetTimer();
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === sliderItems.length - 1 ? 0 : prev + 1));
    resetTimer();
  };

  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/products?featured=true&limit=4');
      const data = await response.json();
      setFeaturedProducts(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch products:', error);
      setLoading(false);
    }
  };

  const fetchWishlist = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) return;

      const response = await fetch('http://localhost:5000/api/wishlist', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      setWishlistItems(data.items || []);
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
    }
  };

  const handleWishlistClick = async (e, productId) => {
    e.stopPropagation();
    const token = sessionStorage.getItem('token');
    if (!token) {
      alert('Please login to manage wishlist');
      return;
    }

    try {
      const isInWishlist = wishlistItems.includes(productId);
      const url = `http://localhost:5000/api/wishlist/${isInWishlist ? 'remove' : 'add'}`;

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId })
      });

      if (response.ok) {
        await fetchWishlist();
        // Dispatch event to update badge in real-time
        window.dispatchEvent(new Event('wishlistUpdated'));
      }
    } catch (error) {
      console.error('Failed to toggle wishlist:', error);
    }
  };

  const handleShareClick = async (e, productName, productId) => {
    e.stopPropagation();
    const url = window.location.origin + `/product/${productId}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: productName,
          text: `✨ Check out ${productName} at Yogi Imitation!`,
          url: url,
        });
      } catch (error) {
        console.log('Share cancelled');
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert('Link copied to clipboard! 📋');
      } catch (error) {
        console.error('Failed to copy:', error);
      }
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />
      <TrustBadges />

      {/* Shop by Category */}
      <div style={{ marginBottom: '60px', marginTop: '30px', overflow: 'hidden' }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          <span style={{
            color: '#d4af37',
            fontSize: '13px',
            fontWeight: '600',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '8px'
          }}>
            FIND YOUR PERFECT PIECE
          </span>
          <h2 style={{
            fontSize: '36px',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: 0,
            fontWeight: '700'
          }}>
            Shop by Category
          </h2>
          <div style={{
            width: '60px',
            height: '3px',
            background: '#d4af37',
            margin: '12px auto 0'
          }} />
          <p style={{
            color: '#666',
            fontSize: '15px',
            marginTop: '12px',
            maxWidth: '500px',
            marginLeft: 'auto',
            marginRight: 'auto',
            fontFamily: "'Poppins', sans-serif"
          }}>
            Explore our exquisite collection of handcrafted imitation jewelry
          </p>
        </div>

        {/* Horizontal Scroll Container with Auto Scroll */}
        <div style={{
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
        }}>
          <div style={{
            display: 'flex',
            gap: '25px',
            overflowX: 'auto',
            overflowY: 'hidden',
            padding: '10px 5px 20px 5px',
            scrollBehavior: 'smooth',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            animation: 'scrollCategories 40s linear infinite',
            width: 'max-content',
          }}
            className="category-horizontal-scroll"
            onMouseEnter={(e) => {
              e.currentTarget.style.animationPlayState = 'paused';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.animationPlayState = 'running';
            }}
          >
            {[...categories, ...categories, ...categories].map((cat, index) => (
              <Link
                key={`${cat.name}-${index}`}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                style={{
                  textDecoration: 'none',
                  background: 'white',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  border: '1px solid rgba(0,0,0,0.04)',
                  cursor: 'pointer',
                  flex: '0 0 300px',
                  minWidth: '280px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
                }}
              >
                <div className="category-card-image" style={{
                  height: '300px',
                  overflow: 'hidden',
                  position: 'relative',
                  background: cat.bg || '#f5f5f5',
                }}>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  />
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.3) 100%)'
                  }} />
                </div>
                <div style={{
                  padding: '16px 18px 20px',
                  textAlign: 'center'
                }}>
                  <span style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: '#1a1a1a',
                    display: 'block',
                    fontFamily: "'Poppins', sans-serif"
                  }}>
                    {cat.name}
                  </span>
                  <span style={{
                    fontSize: '14px',
                    color: '#999',
                    display: 'block',
                    marginTop: '4px'
                  }}>
                    {cat.count} Products
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* TRENDING NOW */}
      <div style={{ marginBottom: '60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span style={{
            color: '#d4af37',
            fontSize: '13px',
            fontWeight: '600',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '8px'
          }}>
            CREATED FOR YOU
          </span>
          <h2 style={{
            fontSize: '36px',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: 0,
            fontWeight: '700'
          }}>
            Trending Now
          </h2>
          <div style={{
            width: '60px',
            height: '3px',
            background: '#d4af37',
            margin: '12px auto 0'
          }} />
          <p style={{
            color: '#666',
            fontSize: '15px',
            marginTop: '12px',
            maxWidth: '500px',
            marginLeft: 'auto',
            marginRight: 'auto',
            fontFamily: "'Poppins', sans-serif"
          }}>
            The most coveted pieces that everyone is talking about
          </p>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div style={{ display: 'inline-block', width: '40px', height: '40px', border: '3px solid #f3f3f3', borderTop: '3px solid #d4af37', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
          </div>
        ) : featuredProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', background: 'white', borderRadius: '12px' }}>
            <p style={{ color: '#666' }}>No featured products yet. Check back soon!</p>
          </div>
        ) : (
          <div className="trending-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '25px',
            maxWidth: '100%',
            margin: '0 auto'
          }}>
            {featuredProducts.map((product) => {
              const discountedPrice = product.price - (product.price * (product.discount || 0) / 100);
              const isWishlisted = wishlistItems.includes(product._id);
              const hasDiscount = product.discount > 0;

              return (
                <div
                  key={product._id}
                  onClick={() => window.location.href = `/product/${product._id}`}
                  style={{
                    background: '#ffffff',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                    transition: 'all 0.3s ease',
                    border: '1px solid #f0ece6',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.10)';
                    e.currentTarget.style.borderColor = '#d4af37';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)';
                    e.currentTarget.style.borderColor = '#f0ece6';
                  }}
                >
                  <div style={{
                    height: '240px',
                    background: '#f8f5f0',
                    overflow: 'hidden',
                    position: 'relative',
                    flexShrink: 0,
                  }}>
                    <img
                      src={product.images && product.images.length > 0 ? product.images[0] : 'https://via.placeholder.com/400x400/eee/ccc?text=Product'}
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                      }}
                      onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
                      onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
                    />

                    {hasDiscount && (
                      <div style={{
                        position: 'absolute',
                        top: '6px',
                        left: '6px',
                        background: '#C41E24',
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '10px',
                        fontSize: '9px',
                        fontWeight: '700',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                      }}>
                        {product.discount}% OFF
                      </div>
                    )}

                    <div style={{
                      position: 'absolute',
                      top: '6px',
                      right: '6px',
                      display: 'flex',
                      gap: '3px',
                    }}>
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          handleWishlistClick(e, product._id);
                        }}
                        style={{
                          background: 'white',
                          borderRadius: '50%',
                          width: '26px',
                          height: '26px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                          transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        {isWishlisted ? (
                          <Favorite style={{ color: '#C41E24', fontSize: '13px' }} />
                        ) : (
                          <FavoriteBorder style={{ color: '#555', fontSize: '13px' }} />
                        )}
                      </div>

                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShareClick(e, product.name, product._id);
                        }}
                        style={{
                          background: 'white',
                          borderRadius: '50%',
                          width: '26px',
                          height: '26px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                          transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      >
                        <Share style={{ color: '#555', fontSize: '13px' }} />
                      </div>
                    </div>
                  </div>

                  <div style={{
                    padding: '6px 8px 8px',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1px',
                  }}>
                    <p style={{
                      margin: '0',
                      fontSize: '8px',
                      color: '#b8a894',
                      textTransform: 'uppercase',
                      letterSpacing: '0.3px',
                      fontWeight: '600',
                    }}>
                      {product.category || 'Jewelry'}
                    </p>

                    <h4 style={{
                      margin: '0',
                      fontSize: '11px',
                      fontWeight: '600',
                      color: '#1a1a1a',
                      lineHeight: '1.2',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      minHeight: '26px',
                    }}>
                      {product.name}
                    </h4>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      marginTop: '0px',
                    }}>
                      <span style={{
                        fontSize: '13px',
                        fontWeight: '700',
                        color: '#d4af37',
                      }}>
                        ₹{discountedPrice.toFixed(0)}
                      </span>
                      {hasDiscount && (
                        <span style={{
                          fontSize: '10px',
                          color: '#aaa',
                          textDecoration: 'line-through',
                          fontWeight: '400',
                        }}>
                          ₹{product.price}
                        </span>
                      )}
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '2px',
                      marginTop: '0px',
                    }}>
                      <span style={{ color: '#ffb400', fontSize: '9px' }}>★★★★★</span>
                      <span style={{ fontSize: '8px', color: '#aaa' }}>
                        ({Math.floor(Math.random() * 20) + 5})
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = `/product/${product._id}`;
                      }}
                      style={{
                        width: '100%',
                        padding: '4px',
                        background: '#1a1a1a',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '10px',
                        fontWeight: '600',
                        transition: 'all 0.3s ease',
                        marginTop: '2px',
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = '#d4af37';
                        e.target.style.color = '#1a1a1a';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = '#1a1a1a';
                        e.target.style.color = 'white';
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* YOGI PROMISE SECTION - EXACT BURBERRY STYLE */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        color: '#fff',
        padding: '50px 60px',
        borderRadius: '12px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '50px',
        margin: '60px auto',
        maxWidth: '1200px',
        border: '1px solid rgba(212, 175, 55, 0.15)',
      }} className="yogi-promise-section">
        <div style={{
          fontSize: '32px',
          fontWeight: '500',
          letterSpacing: '3px',
          color: '#fff',
          flex: 1,
          lineHeight: '1.2',
        }} className="yogi-promise-title">
          THE YOGI<br />
          <span style={{ color: '#d4af37', fontSize: '38px' }}>PROMISE™</span>
        </div>

        <ul style={{
          flex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '15px 40px',
          fontSize: '16px',
          lineHeight: '1.6',
          margin: 0,
          padding: 0,
          listStyle: 'none',
        }} className="yogi-promise-list">
          <li style={{
            color: '#fff',
            padding: '8px 0',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            ✓ Love your first order
          </li>
          <li style={{
            color: '#fff',
            padding: '8px 0',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            ✓ Free shipping <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>on orders above ₹999</span>
          </li>
          <li style={{
            color: '#fff',
            padding: '8px 0',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            ✓ 7-days easy <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>returns</span>
          </li>
          <li style={{
            color: '#fff',
            padding: '8px 0',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
          }}>
            ✓ Premium quality <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>handcrafted with care</span>
          </li>
        </ul>
      </div>

      <style>{`
        /* ONLY MOBILE - Desktop stays exactly the same */
        @media (max-width: 768px) {
          .yogi-promise-section {
            flex-direction: column !important;
            padding: 25px 20px !important;
            gap: 12px !important;
            align-items: flex-start !important;
          }
          .yogi-promise-title {
            font-size: 26px !important;
            flex: none !important;
            width: 100% !important;
            text-align: center !important;
          }
          .yogi-promise-title span {
            font-size: 30px !important;
            display: inline-block !important;
          }
          .yogi-promise-list {
            grid-template-columns: 1fr !important;
            gap: 6px !important;
            width: 100% !important;
            flex: none !important;
          }
          .yogi-promise-list li {
            font-size: 14px !important;
            padding: 6px 0 !important;
          }
          .yogi-promise-list li span {
            font-size: 13px !important;
          }
        }
      `}</style>

      {/* shop by craft section */}
      {sliderItems.length > 0 && (
        <div className="shop-by-craft-section" style={{
          background: '#f8f7f6',
          padding: '30px 0',
          overflow: 'hidden',
          marginBottom: '60px',
          borderTop: '1px solid #eee',
          borderBottom: '1px solid #eee'
        }}>
          <div style={{ maxWidth: '1200px', marginBottom: '5px', padding: '0 20px' }}>
            <div className="shop-by-craft-title" style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              marginBottom: '25px',
            }}>
              <div style={{ width: '40px', height: '2px', background: '#A97A4D' }} />
              <span style={{
                fontSize: '18px',
                letterSpacing: '3px',
                color: '#A97A4D',
                fontWeight: '500',
                textTransform: 'uppercase'
              }}>
                SHOP BY CRAFT
              </span>
              <div style={{ width: '40px', height: '2px', background: '#A97A4D' }} />
            </div>

            <div style={{
              position: 'relative',
              height: '470px',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <button
                onClick={prevSlide}
                style={{
                  position: 'absolute',
                  left: '-35px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 8,
                  width: '35px',
                  height: '35px',
                  border: 'none',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.95)',
                  color: '#333',
                  fontSize: '24px',
                  cursor: 'pointer',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                  transition: 'transform 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1.04)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1)'}
              >
                ‹
              </button>

              <div style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {sliderItems.map((item, index) => {
                  let diff = index - currentSlide;
                  const total = sliderItems.length;
                  if (diff > total / 2) diff -= total;
                  if (diff < -total / 2) diff += total;

                  let transform = '';
                  let opacity = 0;
                  let zIndex = 0;
                  let pointerEvents = 'none';
                  let brightness = 1;

                  if (diff === 0) {
                    transform = 'translateX(0%) scale(1)';
                    opacity = 1;
                    zIndex = 5;
                    pointerEvents = 'auto';
                    brightness = 1;
                  } else if (diff === -1) {
                    transform = 'translateX(-60%) scale(0.86)';
                    opacity = 1;
                    zIndex = 4;
                    pointerEvents = 'auto';
                    brightness = 0.96;
                  } else if (diff === 1) {
                    transform = 'translateX(60%) scale(0.86)';
                    opacity = 1;
                    zIndex = 4;
                    pointerEvents = 'auto';
                    brightness = 0.96;
                  } else if (diff === -2) {
                    transform = 'translateX(-100%) scale(0.74)';
                    opacity = 0.92;
                    zIndex = 3;
                    pointerEvents = 'auto';
                    brightness = 0.9;
                  } else if (diff === 2) {
                    transform = 'translateX(100%) scale(0.74)';
                    opacity = 0.92;
                    zIndex = 3;
                    pointerEvents = 'auto';
                    brightness = 0.9;
                  } else {
                    opacity = 0;
                    zIndex = 0;
                    pointerEvents = 'none';
                  }

                  return (
                    <Link
                      key={index}
                      to={item.link}
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        width: window.innerWidth < 768 ? '75vw' : '40%',
                        height: window.innerWidth < 768 ? '75%' : '100%',
                        transform: `translate(-50%, -50%) ${transform}`,
                        transformOrigin: 'center center',
                        transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s ease, filter 0.5s ease, z-index 0.5s ease',
                        opacity: opacity,
                        pointerEvents: pointerEvents,
                        zIndex: zIndex,
                        textDecoration: 'none',
                        color: 'white',
                        borderRadius: window.innerWidth < 768 ? '10px' : '12px',
                        overflow: 'hidden',
                        willChange: 'transform, opacity',
                        filter: `brightness(${brightness})`,
                        boxShadow: diff === 0 ? '0 15px 50px rgba(0,0,0,0.15)' : '0 8px 30px rgba(0,0,0,0.08)',
                        border: '1px solid rgba(255,255,255,0.1)',
                      }}
                      onClick={(e) => {
                        if (diff !== 0) {
                          e.preventDefault();
                          setCurrentSlide(index);
                          resetTimer();
                        }
                      }}
                    >
                      <div style={{
                        width: '100%',
                        height: '100%',
                        position: 'relative',
                      }}>
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                          loading="lazy"
                        />
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 35%, rgba(0,0,0,0) 65%)',
                          pointerEvents: 'none',
                        }} />
                      </div>

                      <div style={{
                        position: 'absolute',
                        bottom: window.innerWidth < 768 ? '15px' : '20px',
                        left: 0,
                        right: 0,
                        zIndex: 2,
                        textAlign: 'center',
                        padding: window.innerWidth < 768 ? '8px 12px' : '12px 20px',
                      }}>
                        <span style={{
                          display: 'inline-block',
                          fontSize: window.innerWidth < 768 ? 'clamp(11px, 3.5vw, 14px)' : 'clamp(14px, 2.2vw, 22px)',
                          lineHeight: '1.3',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'white',
                          textShadow: '0 2px 12px rgba(0,0,0,0.2)',
                          background: 'rgba(0,0,0,0.5)',
                          padding: window.innerWidth < 768 ? '4px 12px' : '6px 18px',
                          borderRadius: '4px',
                          fontWeight: '600',
                        }}>
                          {item.title}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <button
                onClick={nextSlide}
                style={{
                  position: 'absolute',
                  right: '-35px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 8,
                  width: '35px',
                  height: '35px',
                  border: 'none',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.95)',
                  color: '#333',
                  fontSize: '24px',
                  cursor: 'pointer',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
                  transition: 'transform 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1.04)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(-50%) scale(1)'}
              >
                ›
              </button>
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '8px',
              marginTop: '15px',
            }}>
              {sliderItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentSlide(index);
                    resetTimer();
                  }}
                  style={{
                    width: index === currentSlide ? '28px' : '8px',
                    height: '8px',
                    borderRadius: '4px',
                    background: index === currentSlide ? '#A97A4D' : '#ddd',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    border: 'none',
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ✅ NEW: WHAT OUR CUSTOMERS SAY - TESTIMONIALS SECTION */}
      {/* ============================================================ */}
      <div style={{
        marginBottom: '10px',
        padding: '10px 0',
        background: '#faf8f6',
        borderRadius: '16px',
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '40px',
          padding: '0 20px'
        }}>
          <span style={{
            color: '#d4af37',
            fontSize: '13px',
            fontWeight: '600',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '8px'
          }}>
            Testimonials
          </span>
          <h2 style={{
            fontSize: '36px',
            fontFamily: "'Playfair Display', serif",
            color: '#1a1a1a',
            margin: 0,
            fontWeight: '700'
          }}>
            What Our Customers Say
          </h2>
          <div style={{
            width: '60px',
            height: '3px',
            background: '#d4af37',
            margin: '12px auto 0'
          }} />
          <p style={{
            color: '#666',
            fontSize: '15px',
            marginTop: '12px',
            maxWidth: '500px',
            marginLeft: 'auto',
            marginRight: 'auto',
            fontFamily: "'Poppins', sans-serif"
          }}>
            Real reviews from our valued customers
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '30px',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 20px'
        }}>
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              style={{
                background: 'white',
                padding: '30px',
                borderRadius: '16px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.04)',
                transition: 'all 0.3s ease',
                textAlign: 'center',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
              }}
            >
              {/* Quote Icon */}
              <div style={{
                position: 'absolute',
                top: '15px',
                right: '20px',
                fontSize: '48px',
                color: 'rgba(212,175,55,0.15)',
                fontFamily: 'Georgia, serif',
                lineHeight: 1
              }}>
                "
              </div>

              {/* Customer Image */}
              <div style={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                overflow: 'hidden',
                margin: '0 auto 15px',
                border: '3px solid #d4af37'
              }}>
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>

              {/* Stars */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '2px',
                marginBottom: '12px'
              }}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: '#ffb400', fontSize: '18px' }}>★</span>
                ))}
              </div>

              {/* Testimonial Text */}
              <p style={{
                fontSize: '15px',
                lineHeight: '1.7',
                color: '#444',
                marginBottom: '15px',
                fontStyle: 'italic',
                padding: '0 5px'
              }}>
                "{testimonial.text}"
              </p>

              {/* Customer Name */}
              <p style={{
                fontSize: '14px',
                fontWeight: '600',
                color: '#1a1a1a',
                margin: 0
              }}>
                - {testimonial.name}
              </p>

              {/* Verified Badge */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                marginTop: '6px',
                background: '#e8f5e9',
                padding: '2px 12px',
                borderRadius: '12px',
                fontSize: '11px',
                color: '#2e7d32'
              }}>
                <span>✓</span> Verified Customer
              </div>
            </div>
          ))}
        </div>
      </div>


      {/* WhatsApp Section */}
      <div style={{
        marginTop: '50px',
        background: '#1a1a1a',
        borderRadius: '16px',
        padding: '40px',
        textAlign: 'center',
        color: 'white'
      }}>
        <h2 style={{ fontSize: '28px', fontFamily: "'Playfair Display', serif", margin: '0 0 10px 0' }}>Order on WhatsApp</h2>
        <p style={{ opacity: 0.9, marginBottom: '20px' }}>Get personalized assistance and place your order directly on WhatsApp.</p>
        <a href="https://wa.me/9624446000" target="_blank" rel="noreferrer" style={{
          background: 'white',
          color: '#1a1a1a',
          padding: '12px 40px',
          borderRadius: '30px',
          textDecoration: 'none',
          fontWeight: '600',
          display: 'inline-block'
        }}>
          Order Now
        </a>
      </div>
    </div >
  );
}

// ============================================================
// WISHLIST PAGE - FIXED
// ============================================================
function WishlistPage() {
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchWishlist = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await fetch('http://localhost:5000/api/wishlist', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch wishlist');
      }

      const data = await response.json();
      console.log('📦 Wishlist data:', data);

      // ✅ The API now returns full product objects, not just IDs
      if (data.items && data.items.length > 0) {
        // ✅ Check if items are full products or just IDs
        const firstItem = data.items[0];
        if (typeof firstItem === 'object' && firstItem._id) {
          // Already full products
          setWishlistProducts(data.items);
        } else {
          // Still just IDs - fetch products
          const productPromises = data.items.map(async (productId) => {
            const id = typeof productId === 'object' ? (productId._id || productId.productId || '') : productId;
            if (!id) return null;
            
            const res = await fetch(`http://localhost:5000/api/products/${id}`);
            if (!res.ok) {
              console.error(`Failed to fetch product ${id}`);
              return null;
            }
            return res.json();
          });

          const products = await Promise.all(productPromises);
          const validProducts = products.filter(p => p !== null && p._id);
          setWishlistProducts(validProducts);
        }
      } else {
        setWishlistProducts([]);
      }
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
      setWishlistProducts([]);
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    const token = sessionStorage.getItem('token');
    if (!token) return;

    // ✅ Get the actual ID string
    const id = typeof productId === 'object' ? (productId._id || productId.productId || '') : productId;
    if (!id) return;

    try {
      const response = await fetch('http://localhost:5000/api/wishlist/remove', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId: id })
      });

      if (response.ok) {
        setWishlistProducts(prev => prev.filter(p => {
          const pId = p._id || p.id || '';
          return pId !== id;
        }));

        const updatedResponse = await fetch('http://localhost:5000/api/wishlist', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const updatedData = await updatedResponse.json();
        const newCount = updatedData.items ? updatedData.items.length : 0;

        window.dispatchEvent(new CustomEvent('wishlistUpdated', {
          detail: { count: newCount }
        }));
        window.dispatchEvent(new Event('wishlistUpdated'));

        setTimeout(() => {
          window.dispatchEvent(new Event('wishlistUpdated'));
        }, 100);
      }
    } catch (error) {
      console.error('Failed to remove from wishlist:', error);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px' }}>Loading your wishlist...</div>;
  }

  return (
    <div style={{ padding: '0 10px' }}>
      <h2 style={{
        fontSize: 'clamp(24px, 4vw, 28px)',
        fontFamily: "'Playfair Display', serif",
        color: '#1a1a1a',
        marginBottom: '10px'
      }}>My Wishlist</h2>
      <p style={{ color: '#666', marginBottom: '30px' }}>Pieces you saved - They are kept on this device,<br />
        and synced to your account when you sign in.</p>

      {wishlistProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', background: 'white', borderRadius: '12px' }}>
          <p style={{ fontSize: '18px', color: '#666' }}>Your wishlist is empty</p>
          <p style={{ color: '#999' }}>Tap the heart on any piece to save it here for later.</p>
          <Link to="/products">
            <button style={{
              marginTop: '15px',
              padding: '12px 30px',
              background: '#1a1a1a',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: 'pointer'
            }}>
              Explore the Collection
            </button>
          </Link>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
          gap: 'clamp(15px, 2vw, 25px)'
        }}>
          {wishlistProducts.map((product) => {
            // ✅ Get the product ID safely
            const productId = product._id || product.id || '';
            
            return (
              <div key={productId} style={{
                background: 'white',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                border: '1px solid rgba(0,0,0,0.04)',
                position: 'relative',
                transition: 'all 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
                }}
              >
                <div style={{
                  height: 'clamp(180px, 25vw, 220px)',
                  background: '#f5f5f5',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {product.images && product.images.length > 0 && product.images[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease'
                      }}
                      onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                    />
                  ) : (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: '100%',
                      fontSize: 'clamp(36px, 5vw, 48px)',
                      background: '#f0ebe5'
                    }}>📿</div>
                  )}
                  <button
                    onClick={() => removeFromWishlist(productId)}
                    style={{
                      position: 'absolute',
                      top: 'clamp(8px, 1.5vw, 10px)',
                      right: 'clamp(8px, 1.5vw, 10px)',
                      background: '#C41E24',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: 'clamp(26px, 3vw, 30px)',
                      height: 'clamp(26px, 3vw, 30px)',
                      cursor: 'pointer',
                      fontSize: 'clamp(12px, 1.5vw, 14px)',
                      zIndex: 2,
                      transition: 'transform 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                    onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                  >
                    ✕
                  </button>
                </div>
                <div style={{
                  padding: 'clamp(10px, 1.5vw, 14px) clamp(12px, 1.5vw, 16px) clamp(14px, 1.5vw, 18px)',
                  textAlign: 'center'
                }}>
                  <h4 style={{
                    margin: '0 0 5px 0',
                    fontSize: 'clamp(13px, 1.5vw, 15px)',
                    fontWeight: '600',
                    color: '#1a1a1a',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>{product.name}</h4>
                  <p style={{
                    margin: '0 0 8px 0',
                    fontSize: 'clamp(11px, 1.2vw, 12px)',
                    color: '#999'
                  }}>{product.category || 'Jewelry'}</p>
                  <p style={{
                    margin: '0 0 10px 0',
                    fontSize: 'clamp(14px, 1.5vw, 16px)',
                    fontWeight: '700',
                    color: '#C41E24'
                  }}>₹{product.price}</p>
                  <button
                    onClick={() => window.location.href = `/product/${productId}`}
                    style={{
                      width: '100%',
                      padding: 'clamp(8px, 1vw, 10px) clamp(12px, 1.5vw, 16px)',
                      background: '#1a1a1a',
                      color: 'white',
                      border: 'none',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      fontSize: 'clamp(11px, 1.2vw, 12px)',
                      fontWeight: '500',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#d4af37';
                      e.target.style.color = '#1a1a1a';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#1a1a1a';
                      e.target.style.color = 'white';
                    }}
                  >
                    View Product
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Google Callback Component
function GoogleCallback() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const userParam = params.get('user');

    if (token && userParam) {
      try {
        const user = JSON.parse(decodeURIComponent(userParam));
        sessionStorage.setItem('token', token);
        sessionStorage.setItem('user', JSON.stringify(user));
        window.dispatchEvent(new Event('userUpdated'));
        navigate('/');
      } catch (error) {
        console.error('Failed to parse user data:', error);
        navigate('/login');
      }
    } else {
      navigate('/login');
    }
  }, [location, navigate]);

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <div style={{
        display: 'inline-block',
        width: '40px',
        height: '40px',
        border: '3px solid #f3f3f3',
        borderTop: '3px solid #d4af37',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
      }} />
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      <p style={{ marginTop: '20px', color: '#666' }}>Logging in with Google...</p>
    </div>
  );
}

// ============================================================
// LOGIN PAGE
// ============================================================
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        sessionStorage.setItem('token', data.token);
        sessionStorage.setItem('user', JSON.stringify(data.user));
        window.dispatchEvent(new Event('userUpdated'));
        navigate('/');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (error) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };


  // Google Login Handler
  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:5000/api/auth/google';
  };


  // Remove Google Account - Add this function inside Login component
  const handleRemoveGoogleAccount = async () => {
    if (!window.confirm('Are you sure you want to remove your Google account association? You will need to login with email/password next time.')) {
      return;
    }

    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        alert('Please login first');
        return;
      }

      const response = await fetch('http://localhost:5000/api/auth/google/remove', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (response.ok) {
        alert('Google account removed successfully!');
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        window.dispatchEvent(new Event('userUpdated'));
        navigate('/login');
      } else {
        alert(data.error || 'Failed to remove Google account');
      }
    } catch (error) {
      console.error('Error removing Google account:', error);
      alert('Failed to remove Google account');
    }
  };

  // Check if user is logged in with Google
  const user = JSON.parse(sessionStorage.getItem('user') || 'null');
  const isGoogleUser = user?.provider === 'google';

  return (
    <div style={{ maxWidth: '420px', margin: '40px auto', background: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 2px 20px rgba(0,0,0,0.06)' }}>
      {/* ✅ Logo + Title - Added */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '10px' }}>
        <img
          src="/a4bfd0dc-5603-4725-aa86-4c89003abc21.png"
          alt="Yogi Imitation Logo"
          style={{
            height: '36px',
            width: '36px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid #d4af37',
          }}
        />
        <h2 style={{ fontSize: '26px', fontFamily: "'Playfair Display', serif", color: '#1a1a1a', margin: 0 }}>
          Welcome Back
        </h2>
      </div>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>Login to your account</p>

      {error && <p style={{ color: 'red', fontSize: '14px', textAlign: 'center', background: '#fff0f0', padding: '10px', borderRadius: '8px' }}>{error}</p>}

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '5px' }}>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '5px' }}>Password</label>
        <div style={{ position: 'relative' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', paddingRight: '45px' }}
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0e0d0d',
            }}
          >
            {showPassword ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <button
        onClick={handleLogin}
        disabled={loading}
        style={{
          width: '100%',
          padding: '14px',
          background: loading ? '#999' : '#1a1a1a',
          color: 'white',
          border: 'none',
          borderRadius: '30px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '15px',
          fontWeight: '500'
        }}
      >
        {loading ? 'Logging in...' : 'Login'}
      </button>

      {/* Divider */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        margin: '20px 0',
        gap: '15px'
      }}>
        <div style={{
          flex: 1,
          height: '1px',
          background: '#ddd'
        }} />
        <span style={{
          color: '#999',
          fontSize: '13px',
          fontWeight: '500'
        }}>OR</span>
        <div style={{
          flex: 1,
          height: '1px',
          background: '#ddd'
        }} />
      </div>

      {/* Google Login Button */}
      <button
        onClick={handleGoogleLogin}
        style={{
          width: '100%',
          padding: '12px',
          background: 'white',
          color: '#333',
          border: '1px solid #ddd',
          borderRadius: '30px',
          cursor: 'pointer',
          fontSize: '15px',
          fontWeight: '500',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#d4af37';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#ddd';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
        </svg>
        Sign in with Google
      </button>

      {/* Remove Google Account Button - Only show if user is logged in with Google */}
      {isGoogleUser && (
        <button
          onClick={handleRemoveGoogleAccount}
          style={{
            width: '100%',
            padding: '12px',
            marginTop: '12px',
            background: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '30px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = '#c82333'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#dc3545'}
        >
          Remove Google Account
        </button>
      )}

      {/* Forgot Password Link */}
      <div style={{ textAlign: 'center', marginTop: '12px' }}>
        <span
          onClick={() => window.location.href = '/forgot-password'}
          style={{
            color: '#d4af37',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            textDecoration: 'none',
            transition: 'color 0.3s ease',
            display: 'inline-block'
          }}
          onMouseEnter={(e) => e.target.style.color = '#c4a030'}
          onMouseLeave={(e) => e.target.style.color = '#d4af37'}
        >
          Forgot Password?
        </span>
      </div>

      <p style={{ textAlign: 'center', marginTop: '12px', fontSize: '14px', color: '#666' }}>
        Don't have an account? <span
          onClick={() => window.location.href = '/register'}
          style={{ color: '#d4af37', textDecoration: 'none', fontWeight: '500', cursor: 'pointer' }}
        >
          Sign up here
        </span>
      </p>
    </div>
  );
}

// ============================================================
// REGISTER PAGE
// ============================================================
function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // ✅ Password validation state
  const [passwordValidation, setPasswordValidation] = useState({
    minLength: false,
    hasNumber: false,
    hasUppercase: false,
    hasLowercase: false,
    hasSpecialChar: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setError('');
    setSuccess('');

    // ✅ Real-time password validation
    if (name === 'password') {
      validatePassword(value);
    }
  };

  // ✅ Password validation function
  const validatePassword = (password) => {
    setPasswordValidation({
      minLength: password.length >= 6,
      hasNumber: /[0-9]/.test(password),
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    });
  };

  // ✅ Check if all conditions are met
  const allConditionsMet =
    passwordValidation.minLength &&
    passwordValidation.hasNumber &&
    passwordValidation.hasUppercase &&
    passwordValidation.hasLowercase &&
    passwordValidation.hasSpecialChar;

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleRegister = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    // ✅ Add password validation
    const password = formData.password;

    // Check minimum length
    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setLoading(false);
      return;
    }

    // Check for at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
      setError('Password must contain at least one uppercase letter');
      setLoading(false);
      return;
    }

    // Check for at least one lowercase letter
    if (!/[a-z]/.test(password)) {
      setError('Password must contain at least one lowercase letter');
      setLoading(false);
      return;
    }

    // Check for at least one number
    if (!/[0-9]/.test(password)) {
      setError('Password must contain at least one number');
      setLoading(false);
      return;
    }

    // Check for at least one special character
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      setError('Password must contain at least one special character (!@#$%^&* etc.)');
      setLoading(false);
      return;
    }

    // Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Registration successful! Please login.');
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: ''
        });
        setPasswordValidation({
          minLength: false,
          hasNumber: false,
          hasUppercase: false,
          hasLowercase: false,
          hasSpecialChar: false,
        });
        window.dispatchEvent(new Event('userUpdated'));

        // ✅ Redirect to login page after 1.5 seconds
        setTimeout(() => {
          navigate('/login');
        }, 1500);
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (error) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Validation Item with Circle inside Circle (● with outer ring)
  const ValidationItem = ({ valid, text }) => (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      fontSize: '13px',
      color: valid ? '#4caf50' : '#999',
      transition: 'color 0.3s ease',
      padding: '3px 0',
    }}>
      <span style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '20px',
        height: '20px',
        borderRadius: '50%',
        border: `2px solid ${valid ? '#4caf50' : '#d0d0d0'}`,
        background: valid ? '#4caf50' : 'transparent',
        transition: 'all 0.3s ease',
        flexShrink: 0,
        boxShadow: valid ? '0 0 8px rgba(76, 175, 80, 0.3)' : 'none',
      }}>
        {valid && (
          <span style={{
            display: 'inline-block',
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'white',
          }} />
        )}
      </span>
      <span>{text}</span>
    </div>
  );

  return (
    <div style={{ maxWidth: '420px', margin: '40px auto', background: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 2px 20px rgba(0,0,0,0.06)' }}>
      <h2 style={{ fontSize: '26px', fontFamily: "'Playfair Display', serif", color: '#1a1a1a', textAlign: 'center', marginBottom: '10px' }}>Create Account</h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>Sign up to start shopping</p>

      {error && <p style={{ color: 'red', fontSize: '14px', textAlign: 'center', background: '#fff0f0', padding: '10px', borderRadius: '8px' }}>{error}</p>}
      {success && <p style={{ color: 'green', fontSize: '14px', textAlign: 'center', background: '#f0fff0', padding: '10px', borderRadius: '8px' }}>{success}</p>}

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '5px' }}>Full Name *</label>
        <input
          type="text"
          name="fullName"
          placeholder="Enter your full name"
          value={formData.fullName}
          onChange={handleChange}
          style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
        />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '5px' }}>Email Address *</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
        />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '5px' }}>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={handleChange}
          style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '5px' }}>Password *</label>
        <div style={{ position: 'relative' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
            style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', paddingRight: '45px' }}
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0c0c0c',
            }}
          >
            {showPassword ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* ✅ Real-time password validation messages - DISAPPEAR when ALL conditions are met */}
      {formData.password && !allConditionsMet && (
        <div style={{
          marginBottom: '15px',
          padding: '12px 16px',
          background: '#faf8f6',
          borderRadius: '8px',
          border: '1px solid #f0ebe5',
        }}>
          <p style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: '600', color: '#666' }}>
            Password Requirements:
          </p>
          <ValidationItem valid={passwordValidation.minLength} text="Must be at least 6 characters!" />
          <ValidationItem valid={passwordValidation.hasNumber} text="Must contain at least 1 number!" />
          <ValidationItem valid={passwordValidation.hasUppercase} text="Must contain at least 1 in Capital Case!" />
          <ValidationItem valid={passwordValidation.hasLowercase} text="Must contain at least 1 Letter in Small Case!" />
          <ValidationItem valid={passwordValidation.hasSpecialChar} text="Must contain at least 1 Special Character!" />
        </div>
      )}

      {/* ✅ Show success message when all conditions are met */}
      {formData.password && allConditionsMet && (
        <div style={{
          marginBottom: '15px',
          padding: '8px 16px',
          background: '#e8f5e9',
          borderRadius: '8px',
          border: '1px solid #4caf50',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <span style={{ fontSize: '13px', color: '#2e7d32', fontWeight: '500' }}>
            Strong password! All requirements met.
          </span>
        </div>
      )}

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '5px' }}>Confirm Password *</label>
        <div style={{ position: 'relative' }}>
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            name="confirmPassword"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', fontSize: '14px', paddingRight: '45px' }}
          />
          <button
            type="button"
            onClick={toggleConfirmPasswordVisibility}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#0f0f0f',
            }}
          >
            {showConfirmPassword ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            )}
          </button>
        </div>
        {formData.confirmPassword && formData.password !== formData.confirmPassword && (
          <p style={{ margin: '5px 0 0', fontSize: '13px', color: '#d32f2f' }}>
            ⚠️ Password do not match
          </p>
        )}
        {formData.confirmPassword && formData.password === formData.confirmPassword && formData.password.length > 0 && (
          <p style={{ margin: '5px 0 0', fontSize: '13px', color: '#4caf50' }}>
            ✅ Passwords match
          </p>
        )}
      </div>

      <button
        onClick={handleRegister}
        disabled={loading}
        style={{
          width: '100%',
          padding: '14px',
          background: loading ? '#999' : '#1a1a1a',
          color: 'white',
          border: 'none',
          borderRadius: '30px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '15px',
          fontWeight: '500'
        }}
      >
        {loading ? 'Creating account...' : 'Sign up'}
      </button>

      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
        Already have an account? <span
          onClick={() => window.location.href = '/login'}
          style={{ color: '#d4af37', textDecoration: 'none', fontWeight: '500', cursor: 'pointer' }}
        >
          Login here
        </span>
      </p>
    </div>
  );
}

// ============================================================
// ADMIN LOGIN PAGE
// ============================================================
function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdminLogin = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        if (data.user.role === 'admin') {
          sessionStorage.setItem('token', data.token);
          sessionStorage.setItem('user', JSON.stringify(data.user));
          window.dispatchEvent(new Event('userUpdated'));
          navigate('/admin');
        } else {
          setError('Access denied. Admin privileges required.');
        }
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (error) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: '420px',
      margin: '40px auto',
      background: 'white',
      padding: '40px',
      borderRadius: '16px',
      boxShadow: '0 2px 20px rgba(0,0,0,0.06)',
      borderTop: '4px solid #d4af37'
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '10px'
      }}>
        <span style={{
          background: '#1a1a1a',
          color: '#d4af37',
          padding: '4px 16px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600',
          letterSpacing: '1px'
        }}>
          🔐 ADMIN
        </span>
      </div>

      <h2 style={{
        fontSize: '26px',
        fontFamily: "'Playfair Display', serif",
        color: '#1a1a1a',
        textAlign: 'center',
        marginBottom: '10px'
      }}>
        Admin Login
      </h2>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
        Enter your admin credentials
      </p>

      {error && (
        <p style={{
          color: 'red',
          fontSize: '14px',
          textAlign: 'center',
          background: '#fff0f0',
          padding: '10px',
          borderRadius: '8px'
        }}>
          {error}
        </p>
      )}

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '5px' }}>
          Admin Email
        </label>
        <input
          type="email"
          placeholder="admin@yogi.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px'
          }}
        />
      </div>

      <div style={{ marginBottom: '25px' }}>
        <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#333', marginBottom: '5px' }}>
          Password
        </label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px'
          }}
        />
      </div>

      <button
        onClick={handleAdminLogin}
        disabled={loading}
        style={{
          width: '100%',
          padding: '14px',
          background: loading ? '#999' : '#1a1a1a',
          color: 'white',
          border: 'none',
          borderRadius: '30px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '15px',
          fontWeight: '500'
        }}
      >
        {loading ? 'Logging in...' : 'Login as Admin'}
      </button>

      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <Link to="/login" style={{ color: '#666', textDecoration: 'none' }}>
          ← Back to User Login
        </Link>
      </p>
    </div>
  );
}

// ============================================================
// ADMIN LAYOUT
// ============================================================
function AdminLayout({ children }) {
  const user = JSON.parse(sessionStorage.getItem('user') || 'null');
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // ✅ Add this - Import the hook
  const { Popup } = useNewOrderPopup();

  if (!user || user.role !== 'admin') {
    return (
      <div style={{
        textAlign: 'center',
        padding: '80px 20px',
        background: '#f8f5f0',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>🔒</div>
        <h2 style={{ color: '#c62828' }}>Access Denied</h2>
        <p style={{ color: '#666' }}>You need admin privileges to access this page.</p>
        <Link to="/admin/login">
          <button style={{
            marginTop: '20px',
            padding: '12px 30px',
            background: '#1a1a1a',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer'
          }}>
            Go to Admin Login
          </button>
        </Link>
      </div>
    );
  }

  const handleLogout = () => {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/');
  };

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/admin' },
    { icon: '📦', label: 'Products', path: '/admin/products' },
    { icon: '📋', label: 'Orders', path: '/admin/orders' },
    { icon: '⭐', label: 'Reviews', path: '/admin/reviews' },
    { icon: '💬', label: 'Messages', path: '/admin/messages' },
    { icon: '👤', label: 'Customers', path: '/admin/customers' },
    { icon: '🔄', label: 'Returns', path: '/admin/returns' },
  ];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f0ebe5' }}>
      {/* ✅ Popup at root level - outside the sidebar */}
      <Popup />
      
      <div style={{
        width: sidebarOpen ? '260px' : '90px',
        background: '#1a1a1a',
        color: 'white',
        minHeight: '100vh',
        transition: 'width 0.3s ease',
        position: 'fixed',
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 1000,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* ... rest of your sidebar code ... */}
        <div style={{
          padding: '20px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'white',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            {sidebarOpen ? '◀' : '▶'}
          </button>
          {sidebarOpen && (
            <span style={{ fontSize: '20px', fontWeight: '700', color: '#d4af37' }}>
              ✦ Admin
            </span>
          )}
        </div>

        <div style={{
          padding: '20px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          textAlign: 'center'
        }}>
          <div style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: '#d4af37',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            margin: '0 auto',
            color: '#1a1a1a'
          }}>
            {user.fullName?.charAt(0) || 'A'}
          </div>
          {sidebarOpen && (
            <>
              <div style={{ marginTop: '10px', fontWeight: '600', fontSize: '14px' }}>
                {user.fullName || 'Admin'}
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                {user.email}
              </div>
            </>
          )}
        </div>

        <div style={{ flex: 1, padding: '10px 0', overflowY: 'auto' }}>
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 20px',
                color: 'rgba(255,255,255,0.7)',
                textDecoration: 'none',
                transition: 'all 0.2s',
                fontSize: '14px',
                borderLeft: '3px solid transparent',
                margin: '2px 10px',
                borderRadius: '8px'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(255,255,255,0.08)';
                e.target.style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = 'rgba(255,255,255,0.7)';
              }}
            >
              <span style={{ fontSize: '20px' }}>{item.icon}</span>
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </div>

        <div style={{
          padding: '20px',
          borderTop: '1px solid rgba(255,255,255,0.08)'
        }}>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'transparent',
              border: 'none',
              color: 'rgba(255,255,255,0.6)',
              cursor: 'pointer',
              padding: '10px 16px',
              borderRadius: '8px',
              width: '100%',
              fontSize: '14px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255,0,0,0.1)';
              e.target.style.color = '#ff6b6b';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.color = 'rgba(255,255,255,0.6)';
            }}
          >
            <span style={{ fontSize: '20px' }}>🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </button>
          {sidebarOpen && (
            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: 'rgba(255,255,255,0.4)',
                textDecoration: 'none',
                padding: '10px 16px',
                borderRadius: '8px',
                marginTop: '8px',
                fontSize: '13px'
              }}
              onMouseEnter={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
              onMouseLeave={(e) => e.target.style.background = 'transparent'}
            >
              <span>🏪</span>
              <span>Back to Store</span>
            </Link>
          )}
        </div>
      </div>

      <div style={{
        marginLeft: sidebarOpen ? '260px' : '70px',
        flex: 1,
        padding: '30px',
        transition: 'margin-left 0.3s ease',
        minHeight: '100vh'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '30px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
        }}>
          {children}
        </div>
      </div>
    </div>
  );
}
// ============================================================
// ADMIN DASHBOARD - Booking Revenue Trend (LINE CHART)
// ============================================================
function AdminDashboard() {
  // ✅ HARDCODED LOW STOCK PRODUCTS - These will ALWAYS be available
  const defaultLowStockProducts = [
    { id: '1', name: 'Bridal Sets', stock: 1, category: 'Bridal Sets', image: '' },
    { id: '2', name: 'Rings', stock: 2, category: 'Rings', image: '' },
    { id: '3', name: 'Necklaces', stock: 5, category: 'Necklaces', image: '' }
  ];

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    totalAdmins: 0,
    topProducts: [],
    lowStockProducts: defaultLowStockProducts,
    lowStockCount: defaultLowStockProducts.length
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('month');
  const [chartData, setChartData] = useState({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    revenue: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  });
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [error, setError] = useState(null);
  const [showLowStockAlert, setShowLowStockAlert] = useState(true);
  const [showLowStockSection, setShowLowStockSection] = useState(true);
  const { Popup } = useNewOrderPopup();

  useEffect(() => {
    fetchStats();
    fetchChartData('month');
  }, []);

  const fetchStats = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setError('No token found');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/admin/dashboard', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 401 || response.status === 403) {
        sessionStorage.clear();
        window.location.href = '/admin/login';
        return;
      }

      const data = await response.json();
      console.log('📊 API Response:', data);

      const apiLowStock = data.lowStockProducts || [];
      const finalLowStock = apiLowStock.length > 0 ? apiLowStock : defaultLowStockProducts;
      const finalLowStockCount = apiLowStock.length > 0 ? data.lowStockCount : defaultLowStockProducts.length;

      console.log('🔔 Final low stock products:', finalLowStock);
      console.log('🔔 Final low stock count:', finalLowStockCount);

      setStats({
        totalProducts: data.totalProducts || 0,
        totalOrders: data.totalOrders || 0,
        totalRevenue: data.totalRevenue || 0,
        totalCustomers: data.totalCustomers || 0,
        totalAdmins: data.totalAdmins || 0,
        topProducts: data.topProducts || [],
        lowStockProducts: finalLowStock,
        lowStockCount: finalLowStockCount
      });

      if (finalLowStock.length > 0) {
        setShowLowStockAlert(true);
        setShowLowStockSection(true);
      }

      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      setError('Failed to load dashboard data');
      setLoading(false);
    }
  };

  const fetchChartData = async (range) => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) return;

      const response = await fetch(`http://localhost:5000/api/admin/chart-data?range=${range}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setChartData(data);
      }
    } catch (error) {
      console.error('Failed to fetch chart data:', error);
    }
  };

  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
    fetchChartData(range);
  };

  const totalRevenue = chartData.revenue?.reduce((a, b) => a + b, 0) || 0;
  const totalSales = chartData.sales?.reduce((a, b) => a + b, 0) || 0;
  const avgRevenue = chartData.revenue?.length > 0 ? Math.round(totalRevenue / chartData.revenue.length) : 0;

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <div style={{
          display: 'inline-block',
          width: '40px',
          height: '40px',
          border: '3px solid #f3f3f3',
          borderTop: '3px solid #d4af37',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: '#c62828' }}>
        <p>{error}</p>
        <button
          onClick={() => { fetchStats(); fetchChartData(timeRange); }}
          style={{
            marginTop: '15px',
            padding: '10px 30px',
            background: '#d4af37',
            color: '#1a1a1a',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  // Chart dimensions
  const chartWidth = 900;
  const chartHeight = 380;
  const padding = { top: 40, right: 80, bottom: 50, left: 60 };
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  const allValues = [...(chartData.revenue || []), ...(chartData.sales || [])];
  const maxVal = Math.max(...allValues, 1);
  const minVal = Math.min(0, ...allValues);
  const range = maxVal - minVal || 1;

  const getPoint = (value, index, dataLength) => {
    const x = padding.left + (index / (dataLength - 1)) * innerWidth;
    const y = padding.top + innerHeight - ((value - minVal) / range) * innerHeight;
    return { x, y };
  };

  const generatePath = (data) => {
    if (!data || data.length === 0) return '';
    if (data.every(v => v === 0)) return '';
    const points = data.map((value, index) => {
      const point = getPoint(value, index, data.length);
      return `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`;
    });
    return points.join(' ');
  };

  const handleMouseEnter = (e, dataset, index, value) => {
    setHoveredPoint({ dataset, index, value });
  };

  const handleMouseLeave = () => {
    setHoveredPoint(null);
  };

  const hasLowStock = stats.lowStockProducts && stats.lowStockProducts.length > 0;

  return (
    <div>
      <Popup /> {/* Add this at the top */}
      <h2 style={{ fontSize: '28px', fontFamily: "'Playfair Display', serif", color: '#1a1a1a', margin: '0 0 8px 0' }}>
        Dashboard
      </h2>
      <p style={{ color: '#666', marginBottom: '30px' }}>Welcome to your admin dashboard</p>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{ background: '#f8f5f0', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '32px' }}>📦</div>
          <h3 style={{ margin: '10px 0 5px', color: '#1a1a1a' }}>{stats.totalProducts || 0}</h3>
          <p style={{ fontSize: '14px', color: '#666' }}>Total Products</p>
        </div>
        <div style={{ background: '#f8f5f0', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '32px' }}>📋</div>
          <h3 style={{ margin: '10px 0 5px', color: '#1a1a1a' }}>{stats.totalOrders || 0}</h3>
          <p style={{ fontSize: '14px', color: '#666' }}>Total Orders</p>
        </div>
        <div style={{ background: '#f8f5f0', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '32px' }}>💰</div>
          <h3 style={{ margin: '10px 0 5px', color: '#1a1a1a' }}>₹{stats.totalRevenue || 0}</h3>
          <p style={{ fontSize: '14px', color: '#666' }}>Total Revenue</p>
        </div>
        <div style={{ background: '#f8f5f0', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '32px' }}>👤</div>
          <h3 style={{ margin: '10px 0 5px', color: '#1a1a1a' }}>{stats.totalCustomers || 0}</h3>
          <p style={{ fontSize: '14px', color: '#666' }}>Total Customers</p>
        </div>
      </div>

      {/* ✅ FORCED LOW STOCK ALERT - ONLY ONE */}
      {(() => {
        // Get products from state or use default
        const products = stats.lowStockProducts && stats.lowStockProducts.length > 0
          ? stats.lowStockProducts
          : defaultLowStockProducts;

        console.log('🔍 FORCED ALERT - Products:', products);

        return (
          <>
            {/* Alert Banner */}
            <div style={{
              background: '#fff3e0',
              borderLeft: '4px solid #ff6f00',
              padding: '15px 20px',
              borderRadius: '8px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
              boxShadow: '0 2px 8px rgba(255,111,0,0.15)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '24px' }}>⚠️</span>
                <div>
                  <strong style={{ color: '#e65100', fontSize: '16px' }}>
                    Low Stock Alert!
                  </strong>
                  <span style={{ color: '#bf360c', marginLeft: '8px', fontSize: '15px' }}>
                    {products.length} product{products.length > 1 ? 's' : ''} have low stock (less than 5 items remaining)
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => {
                    const section = document.querySelector('.forced-low-stock-table');
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  style={{
                    padding: '8px 20px',
                    background: '#e65100',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  View Products
                </button>
                <button
                  onClick={() => {
                    const alertDiv = document.querySelector('.forced-alert');
                    if (alertDiv) {
                      alertDiv.style.display = 'none';
                    }
                  }}
                  style={{
                    padding: '8px 20px',
                    background: 'transparent',
                    color: '#666',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px'
                  }}
                >
                  Dismiss
                </button>
              </div>
            </div>

            {/* Low Stock Table */}
            <div className="forced-low-stock-table" style={{
              background: 'white',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '30px',
              border: '1px solid #ffccbc',
              boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '15px',
              }}>
                <h4 style={{
                  margin: '0',
                  color: '#e65100',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}>
                  <span>⚠️</span> Low Stock Products (≤ 5 items)
                  <span style={{
                    background: '#ff6f00',
                    color: 'white',
                    padding: '2px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                  }}>
                    {products.length}
                  </span>
                </h4>
                <button
                  onClick={() => {
                    const tableDiv = document.querySelector('.forced-low-stock-table');
                    if (tableDiv) {
                      tableDiv.style.display = 'none';
                    }
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#999',
                    cursor: 'pointer',
                    fontSize: '20px',
                    padding: '0 5px',
                  }}
                >
                  ✕
                </button>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: '14px',
                }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #f0ebe5' }}>
                      <th style={{ padding: '10px', textAlign: 'left', fontSize: '13px', color: '#666', fontWeight: '600' }}>Product</th>
                      <th style={{ padding: '10px', textAlign: 'left', fontSize: '13px', color: '#666', fontWeight: '600' }}>Category</th>
                      <th style={{ padding: '10px', textAlign: 'center', fontSize: '13px', color: '#666', fontWeight: '600' }}>Stock</th>
                      <th style={{ padding: '10px', textAlign: 'center', fontSize: '13px', color: '#666', fontWeight: '600' }}>Status</th>
                      <th style={{ padding: '10px', textAlign: 'center', fontSize: '13px', color: '#666', fontWeight: '600' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => {
                      const isCritical = product.stock <= 2;
                      return (
                        <tr key={product.id || product._id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                          <td style={{ padding: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.name}
                                style={{
                                  width: '40px',
                                  height: '40px',
                                  objectFit: 'cover',
                                  borderRadius: '4px',
                                  border: '1px solid #eee',
                                }}
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                }}
                              />
                            ) : (
                              <div style={{
                                width: '40px',
                                height: '40px',
                                background: '#f0ebe5',
                                borderRadius: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '20px',
                              }}>📿</div>
                            )}
                            <span>{product.name}</span>
                          </td>
                          <td style={{ padding: '10px' }}>{product.category || 'Uncategorized'}</td>
                          <td style={{
                            padding: '10px',
                            textAlign: 'center',
                            fontWeight: 'bold',
                            color: isCritical ? '#c62828' : '#e65100',
                            fontSize: '16px',
                          }}>
                            {product.stock}
                          </td>
                          <td style={{ padding: '10px', textAlign: 'center' }}>
                            <span style={{
                              padding: '4px 12px',
                              borderRadius: '20px',
                              fontSize: '12px',
                              background: isCritical ? '#ffebee' : '#fff3e0',
                              color: isCritical ? '#c62828' : '#e65100',
                              fontWeight: '600',
                            }}>
                              {isCritical ? '🔴 Critical' : '🟠 Low'}
                            </span>
                          </td>
                          <td style={{ padding: '10px', textAlign: 'center' }}>
                            <button
                              onClick={() => {
                                window.location.href = `/admin/products?edit=${product.id || product._id}`;
                              }}
                              style={{
                                padding: '6px 16px',
                                background: '#1a1a1a',
                                color: 'white',
                                border: 'none',
                                borderRadius: '20px',
                                cursor: 'pointer',
                                fontSize: '12px',
                                transition: 'all 0.3s ease',
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.background = '#d4af37';
                                e.target.style.color = '#1a1a1a';
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.background = '#1a1a1a';
                                e.target.style.color = 'white';
                              }}
                            >
                              + Restock
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      })()}

      {/* ✅ Jewelry Sales Trend - CURVED LINE CHART (like first image) */}
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '25px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
        marginBottom: '30px',
        border: '1px solid rgba(0,0,0,0.04)',
        overflowX: 'auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginBottom: '20px'
        }}>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#1a1a1a', margin: 0 }}>
              Jewelry Sales Trend
            </h3>
            <p style={{ fontSize: '13px', color: '#999', marginTop: '4px' }}>
              Source: Yogi Imitation Dashboard
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => handleTimeRangeChange('week')}
              style={{
                padding: '6px 16px',
                background: timeRange === 'week' ? '#d4af37' : '#f0ebe5',
                color: timeRange === 'week' ? '#1a1a1a' : '#666',
                border: 'none',
                borderRadius: '20px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: timeRange === 'week' ? '600' : '500',
              }}
            >
              Week
            </button>
            <button
              onClick={() => handleTimeRangeChange('month')}
              style={{
                padding: '6px 16px',
                background: timeRange === 'month' ? '#d4af37' : '#f0ebe5',
                color: timeRange === 'month' ? '#1a1a1a' : '#666',
                border: 'none',
                borderRadius: '20px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: timeRange === 'month' ? '600' : '500',
              }}
            >
              Month
            </button>
            <button
              onClick={() => handleTimeRangeChange('year')}
              style={{
                padding: '6px 16px',
                background: timeRange === 'year' ? '#d4af37' : '#f0ebe5',
                color: timeRange === 'year' ? '#1a1a1a' : '#666',
                border: 'none',
                borderRadius: '20px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: timeRange === 'year' ? '600' : '500',
              }}
            >
              Year
            </button>
          </div>
        </div>

        {/* Chart SVG */}
        <div style={{ position: 'relative', width: '100%' }}>
          <svg width="100%" height={chartHeight + 40} viewBox={`0 0 ${chartWidth} ${chartHeight + 40}`} preserveAspectRatio="xMidYMid meet">
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = padding.top + innerHeight - ratio * innerHeight;
              const value = minVal + ratio * range;
              const displayValue = Math.round(value);
              return (
                <g key={ratio}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={chartWidth - padding.right}
                    y2={y}
                    stroke="#e8e8e8"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                  />
                  <text x={padding.left - 12} y={y + 4} fontSize="11" fill="#666" textAnchor="end">
                    {displayValue >= 1000 ? `${(displayValue / 1000).toFixed(0)}K` : displayValue}
                  </text>
                </g>
              );
            })}

            {/* Y-axis title */}
            <text x={-chartHeight / 2} y={18} fontSize="12" fill="#888" textAnchor="middle" transform="rotate(-90)">
              Amount (₹)
            </text>

            {/* X-axis labels */}
            {chartData.labels && chartData.labels.map((label, index) => {
              const x = padding.left + (index / (chartData.labels.length - 1)) * innerWidth;
              return (
                <text key={index} x={x} y={chartHeight - padding.bottom + 25} fontSize="12" fill="#666" textAnchor="middle">
                  {label}
                </text>
              );
            })}

            {/* X-axis title */}
            <text x={chartWidth / 2} y={chartHeight - 5} fontSize="12" fill="#888" textAnchor="middle">
              {timeRange === 'week' ? 'Week' : timeRange === 'year' ? 'Year' : 'Month'}
            </text>

            {/* ✅ CURVED LINE - Using quadratic bezier curves for waves */}
            {chartData.revenue && chartData.revenue.length > 0 && (() => {
              const points = chartData.revenue.map((value, index) => {
                const x = padding.left + (index / (chartData.revenue.length - 1)) * innerWidth;
                const y = padding.top + innerHeight - ((value - minVal) / range) * innerHeight;
                return { x, y };
              });

              // Generate curved path using cubic bezier
              let path = '';
              for (let i = 0; i < points.length; i++) {
                if (i === 0) {
                  path += `M ${points[i].x} ${points[i].y}`;
                } else {
                  const prev = points[i - 1];
                  const curr = points[i];
                  // Calculate control points for smooth curve
                  const cp1x = prev.x + (curr.x - prev.x) * 0.3;
                  const cp1y = prev.y;
                  const cp2x = curr.x - (curr.x - prev.x) * 0.3;
                  const cp2y = curr.y;
                  path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
                }
              }

              return (
                <path
                  d={path}
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              );
            })()}

            {/* Revenue Points */}
            {chartData.revenue && chartData.revenue.map((value, index) => {
              const x = padding.left + (index / (chartData.revenue.length - 1)) * innerWidth;
              const y = padding.top + innerHeight - ((value - minVal) / range) * innerHeight;
              return (
                <g
                  key={`rev-${index}`}
                  onMouseEnter={(e) => handleMouseEnter(e, 'revenue', index, value)}
                  onMouseLeave={handleMouseLeave}
                  style={{ cursor: 'pointer' }}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r="6"
                    fill="#d4af37"
                    stroke="white"
                    strokeWidth="2"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r="12"
                    fill="transparent"
                    stroke="transparent"
                  />
                </g>
              );
            })}

            {/* Tooltip */}
            {hoveredPoint && chartData[hoveredPoint.dataset] && (
              <g>
                <rect
                  x={getPoint(
                    hoveredPoint.value,
                    hoveredPoint.index,
                    chartData[hoveredPoint.dataset].length
                  ).x - 55}
                  y={getPoint(
                    hoveredPoint.value,
                    hoveredPoint.index,
                    chartData[hoveredPoint.dataset].length
                  ).y - 45}
                  width="110"
                  height="35"
                  rx="6"
                  fill="rgba(0,0,0,0.8)"
                  stroke="none"
                />
                <text
                  x={getPoint(
                    hoveredPoint.value,
                    hoveredPoint.index,
                    chartData[hoveredPoint.dataset].length
                  ).x}
                  y={getPoint(
                    hoveredPoint.value,
                    hoveredPoint.index,
                    chartData[hoveredPoint.dataset].length
                  ).y - 25}
                  textAnchor="middle"
                  fontSize="12"
                  fill="white"
                  fontWeight="600"
                >
                  {hoveredPoint.dataset === 'sales' ? '📦 Sales: ' : '💰 Revenue: ₹'}
                  {hoveredPoint.dataset === 'sales' ? hoveredPoint.value : hoveredPoint.value.toLocaleString()}
                </text>
              </g>
            )}
          </svg>

          {/* Legend */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '15px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '30px', height: '3px', background: '#d4af37', borderRadius: '2px' }} />
              <span style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>Revenue</span>
            </div>
          </div>

          {/* Chart Stats */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            marginTop: '12px',
            flexWrap: 'wrap',
            fontSize: '13px',
            color: '#555'
          }}>
            <span>📦 Total Sales: <strong style={{ color: '#1a1a1a' }}>{totalSales}</strong></span>
            <span>💰 Total Revenue: <strong style={{ color: '#d4af37' }}>₹{totalRevenue.toLocaleString()}</strong></span>
            <span>📅 Avg Monthly Revenue: <strong style={{ color: '#d4af37' }}>₹{avgRevenue.toLocaleString()}</strong></span>
          </div>
        </div>
      </div>

      {/* Top Products Table with Images */}
      {/* Top Products Table - Show only top 3 */}
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '25px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
        border: '1px solid rgba(0,0,0,0.04)',
        marginBottom: '30px'
      }}>
        <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#1a1a1a', marginBottom: '20px' }}>
          🏆 Top Products
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f0ebe5' }}>
                <th style={{ padding: '12px 15px', textAlign: 'left', fontSize: '13px', color: '#666', fontWeight: '600' }}>No.</th>
                <th style={{ padding: '12px 15px', textAlign: 'left', fontSize: '13px', color: '#666', fontWeight: '600' }}>Product</th>
                <th style={{ padding: '12px 15px', textAlign: 'center', fontSize: '13px', color: '#666', fontWeight: '600' }}>Units Sold</th>
                <th style={{ padding: '12px 15px', textAlign: 'right', fontSize: '13px', color: '#666', fontWeight: '600' }}>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {stats.topProducts && stats.topProducts.length > 0 ? (
                // ✅ Only show top 3 products
                stats.topProducts.slice(0, 3).map((product, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid #f5f5f5' }}>
                    <td style={{ padding: '12px 15px', fontSize: '14px', color: '#999' }}>{index + 1}</td>
                    <td style={{ padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{
                            width: '40px',
                            height: '40px',
                            objectFit: 'cover',
                            borderRadius: '8px',
                            border: '1px solid #eee',
                          }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div style={{
                          width: '40px',
                          height: '40px',
                          background: '#f0ebe5',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '20px',
                        }}>📿</div>
                      )}
                      <span style={{ fontSize: '14px', color: '#1a1a1a', fontWeight: '500' }}>
                        {product.name || 'Unknown Product'}
                      </span>
                    </td>
                    <td style={{ padding: '12px 15px', textAlign: 'center', fontSize: '14px', color: '#666' }}>
                      {product.sales || 0}
                    </td>
                    <td style={{ padding: '12px 15px', textAlign: 'right', fontSize: '14px', color: '#d4af37', fontWeight: '600' }}>
                      ₹{product.revenue || 0}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ padding: '30px', textAlign: 'center', color: '#999' }}>
                    No product data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// ADMIN PRODUCTS
// ============================================================
function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    discount: '',
    description: '',
    stock: '',
    images: [],
    featured: false,
    isNew: false,
    isBestseller: false
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
  try {
    setLoading(true);
    const token = sessionStorage.getItem('token');
    
    // ✅ Direct fetch - bypass axios
    const response = await fetch('http://localhost:5000/api/products', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    const data = await response.json();
    console.log('📦 Products:', data);
    
    if (Array.isArray(data)) {
      setProducts(data);
    } else {
      console.error('API returned non-array:', data);
      setProducts([]);
    }
  } catch (error) {
    console.error('Failed to fetch products:', error);
    setProducts([]);
  } finally {
    setLoading(false);
  }
};


const handleMultipleImageChange = (e) => {
  const files = Array.from(e.target.files);
  if (files.length === 0) return;

  const newPreviews = [];
  const newImages = [];

  files.forEach((file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      newPreviews.push(reader.result);
      newImages.push(reader.result);

      if (newPreviews.length === files.length) {
        setImagePreviews([...imagePreviews, ...newPreviews]);
        setFormData({ ...formData, images: [...formData.images, ...newImages] });
      }
    };
    reader.readAsDataURL(file);
  });
};

const removeImage = (index) => {
  const newPreviews = imagePreviews.filter((_, i) => i !== index);
  const newImages = formData.images.filter((_, i) => i !== index);
  setImagePreviews(newPreviews);
  setFormData({ ...formData, images: newImages });
};

const handleEdit = (product) => {
  setEditingProduct(product);
  setFormData({
    name: product.name || '',
    category: product.category || '',
    price: product.price || '',
    discount: product.discount || '',
    description: product.description || '',
    stock: product.stock || '',
    images: product.images || [],
    featured: product.featured || false,
    isNew: product.isNew || false,
    isBestseller: product.isBestseller || false
  });
  setImagePreviews(product.images || []);
  setShowForm(true);
};

const handleSubmit = async (e) => {
  e.preventDefault();
  const token = sessionStorage.getItem('token');

  if (!token) {
    alert('Please login as admin');
    return;
  }

  try {
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      discount: parseFloat(formData.discount) || 0,
      stock: parseInt(formData.stock) || 0
    };

    const url = editingProduct
      ? `/api/products/${editingProduct._id}`
      : '/api/products';

    const method = editingProduct ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(productData)
    });

    if (response.ok) {
      setShowForm(false);
      setEditingProduct(null);
      setImagePreviews([]);
      setFormData({
        name: '',
        category: '',
        price: '',
        discount: '',
        description: '',
        stock: '',
        images: [],
        featured: false,
        isNew: false,
        isBestseller: false
      });
      await fetchProducts();
      alert(editingProduct ? 'Product updated successfully!' : 'Product added successfully!');
    } else {
      const error = await response.json();
      alert('❌ Failed: ' + (error.error || 'Unknown error'));
    }
  } catch (error) {
    console.error('Failed to save product:', error);
    alert('❌ Failed to save product. Please try again.');
  }
};

const handleDelete = async (id) => {
  if (!window.confirm('Are you sure you want to delete this product?')) return;

  const token = sessionStorage.getItem('token');
  if (!token) {
    alert('Please login as admin');
    return;
  }

  try {
    const response = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (response.ok) {
      await fetchProducts();
      alert('Product deleted successfully!');
    } else {
      alert('Failed to delete product.');
    }
  } catch (error) {
    console.error('Failed to delete product:', error);
    alert('Failed to delete product.');
  }
};

const handleCancel = () => {
  setShowForm(false);
  setEditingProduct(null);
  setImagePreviews([]);
  setFormData({
    name: '',
    category: '',
    price: '',
    discount: '',
    description: '',
    stock: '',
    images: [],
    featured: false,
    isNew: false,
    isBestseller: false
  });
};

if (loading) {
  return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;
}

return (
  <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
      <div>
        <h2 style={{ fontSize: '24px', fontFamily: "'Playfair Display', serif", color: '#1a1a1a', margin: 0 }}>
          Manage Products
        </h2>
        <p style={{ color: '#666', fontSize: '14px', marginTop: '4px' }}>
          Add, edit, and manage your product inventory
        </p>
      </div>
      <button
        onClick={() => {
          setShowForm(!showForm);
          setEditingProduct(null);
          setImagePreviews([]);
          setFormData({
            name: '',
            category: '',
            price: '',
            discount: '',
            description: '',
            stock: '',
            images: [],
            featured: false,
            isNew: false,
            isBestseller: false
          });
        }}
        style={{
          padding: '10px 24px',
          background: showForm ? '#666' : '#1a1a1a',
          color: 'white',
          border: 'none',
          borderRadius: '25px',
          cursor: 'pointer',
          fontSize: '14px'
        }}
      >
        {showForm ? 'Cancel' : '+ Add Product'}
      </button>
    </div>

    {showForm && (
      <div style={{ background: '#f8f5f0', padding: '30px', borderRadius: '12px', marginBottom: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>
          {editingProduct ? 'Edit Product' : '➕ Add New Product'}
        </h3>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Product Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
                placeholder="e.g., Bridal Diamond Necklace"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
                required
              >
                <option value="">Select Category</option>
                <option value="Necklaces">Necklaces</option>
                <option value="Earrings">Earrings</option>
                <option value="Bangles">Bangles</option>
                <option value="Rings">Rings</option>
                <option value="Bridal Sets">Bridal Sets</option>
                <option value="Mangalsutra">Mangalsutra</option>
                <option value="Anklets">Anklets</option>
                <option value="Hair Accessories">Hair Accessories</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Price (₹) *
              </label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
                placeholder="e.g., 2999"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Discount (%)
              </label>
              <input
                type="number"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
                placeholder="e.g., 20"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Stock *
              </label>
              <input
                type="number"
                required
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
                placeholder="e.g., 15"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Product Images (Multiple)
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleMultipleImageChange}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '8px' }}
              />
              {imagePreviews.length > 0 && (
                <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {imagePreviews.map((img, index) => (
                    <div key={index} style={{ position: 'relative' }}>
                      <img
                        src={img}
                        alt={`Preview ${index + 1}`}
                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #ddd' }}
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        style={{
                          position: 'absolute',
                          top: '-5px',
                          right: '-5px',
                          background: '#ffebee',
                          color: '#c62828',
                          border: 'none',
                          borderRadius: '50%',
                          width: '20px',
                          height: '20px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
              placeholder="Describe your product..."
            />
          </div>

          <div style={{ marginTop: '15px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <label>
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              /> Featured Product
            </label>
            <label>
              <input
                type="checkbox"
                checked={formData.isNew}
                onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
              /> New Arrival
            </label>
            <label>
              <input
                type="checkbox"
                checked={formData.isBestseller}
                onChange={(e) => setFormData({ ...formData, isBestseller: e.target.checked })}
              /> Bestseller
            </label>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
            <button
              type="submit"
              style={{
                padding: '12px 30px',
                background: '#d4af37',
                color: '#1a1a1a',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px'
              }}
            >
              {editingProduct ? '💾 Update Product' : '➕ Add Product'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              style={{
                padding: '12px 30px',
                background: '#666',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )}

    <div style={{
      background: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      overflowX: 'auto'
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
        <thead>
          <tr style={{ background: '#f8f5f0', borderBottom: '2px solid #eee' }}>
            <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Image</th>
            <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Product</th>
            <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Category</th>
            <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Price</th>
            <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Stock</th>
            <th style={{ padding: '15px', textAlign: 'center', fontSize: '13px', fontWeight: '600' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                No products added yet
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product._id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: '#f0ebe5',
                    borderRadius: '8px',
                    overflow: 'hidden'
                  }}>
                    {product.images && product.images.length > 0 && product.images[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '100%',
                        fontSize: '24px'
                      }}>
                        📿
                      </div>
                    )}
                  </div>
                </td>
                <td style={{ padding: '15px', fontSize: '14px' }}>{product.name}</td>
                <td style={{ padding: '15px', fontSize: '14px' }}>{product.category}</td>
                <td style={{ padding: '15px', fontSize: '14px' }}>₹{product.price}</td>
                <td style={{ padding: '15px', fontSize: '14px' }}>
                  <span style={{
                    background: product.stock > 10 ? '#e8f5e9' : '#fff3e0',
                    color: product.stock > 10 ? '#2e7d32' : '#e65100',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px'
                  }}>
                    {product.stock}
                  </span>
                </td>
                <td style={{ padding: '15px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                    <button
                      onClick={() => handleEdit(product)}
                      style={{
                        padding: '6px 16px',
                        background: '#e3f2fd',
                        color: '#0d47a1',
                        border: 'none',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '500'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      style={{
                        padding: '6px 16px',
                        background: '#ffebee',
                        color: '#c62828',
                        border: 'none',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '500'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);
}

// ============================================================
// ADMIN CUSTOMERS
// ============================================================
const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setError('No token found');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/admin/customers', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 401 || response.status === 403) {
        sessionStorage.clear();
        window.location.href = '/admin/login';
        return;
      }

      const data = await response.json();
      console.log('📊 Customers data:', data);

      setCustomers(data.customers || []);
      setTotal(data.total || 0);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch customers:', error);
      setError('Failed to load customers');
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <div>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif" }}>
          Manage Customers
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Total Customers: <strong>{total}</strong>
        </Typography>
      </Box>

      {customers.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="textSecondary">
            No customers found
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Customers will appear here when users register on the site.
          </Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f8f5f0' }}>
                <TableCell><strong>No.</strong></TableCell>
                <TableCell><strong>Full Name</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Phone</strong></TableCell>
                <TableCell><strong>Joined</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {customers.map((customer, index) => (
                <TableRow key={customer.id} hover>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <strong>{customer.fullName || 'N/A'}</strong>
                  </TableCell>
                  <TableCell>{customer.email}</TableCell>
                  <TableCell>{customer.phone || 'N/A'}</TableCell>
                  <TableCell>{formatDate(customer.createdAt)}</TableCell>
                  <TableCell>
                    <Chip
                      label="Active"
                      size="small"
                      color="success"
                      variant="outlined"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
};

// ============================================================
// MAIN APP - ROUTES
// ============================================================
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/products" element={<Layout><ProductsPage /></Layout>} />
        <Route path="/product/:id" element={<Layout><ProductDetailPage /></Layout>} />
        <Route path="/login" element={<Layout><Login /></Layout>} />
        <Route path="/auth/google/callback" element={<Layout><GoogleCallback /></Layout>} />
        <Route path="/register" element={<Layout><Register /></Layout>} />
        <Route path="/profile" element={<Layout><ProfilePage /></Layout>} />
        <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
        <Route path="/cart" element={<Layout><CartPage /></Layout>} />
        <Route path="/wishlist" element={<Layout><WishlistPage /></Layout>} />
        <Route path="/about" element={<Layout><AboutPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        <Route path="/search" element={<Layout><SearchPage /></Layout>} />
        <Route path="/forgot-password" element={<Layout><ForgotPasswordPage /></Layout>} />
        <Route path="/orders" element={<Layout><OrderHistoryPage /></Layout>} />
        <Route path="/faq" element={<Layout><FAQPage /></Layout>} />
        <Route path="/privacy" element={<Layout><PrivacyPage /></Layout>} />
        <Route path="/terms" element={<Layout><TermsPage /></Layout>} />
        <Route path="/return-product" element={<ReturnProductPage />} />


        <Route path="/admin/orders" element={<AdminLayout><AdminOrders /></AdminLayout>} />
        <Route path="/order/:orderId" element={<Layout><OrderDetailsPage /></Layout>} />
        <Route path="/admin/login" element={<Layout><AdminLogin /></Layout>} />
        <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
        <Route path="/admin/products" element={<AdminLayout><AdminProducts /></AdminLayout>} />
        <Route path="/admin/customers" element={<AdminLayout><AdminCustomers /></AdminLayout>} />
        <Route path="/admin/reviews" element={<AdminLayout><AdminReviews /></AdminLayout>} />
        <Route path="/admin/messages" element={<AdminLayout><AdminMessages /></AdminLayout>} />
        <Route path="/admin/returns" element={<AdminLayout><AdminReturns /></AdminLayout>} />

      </Routes>
    </Router>
  );
}

export default App;