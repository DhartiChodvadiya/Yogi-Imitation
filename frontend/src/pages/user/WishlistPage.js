import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  IconButton,
  CircularProgress,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Delete, ShoppingCart } from '@mui/icons-material';
import api from '../../services/api';
import { useCart } from '../../context/CartContext';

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

export default WishlistPage;