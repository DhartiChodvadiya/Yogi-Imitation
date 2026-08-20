// frontend/src/pages/user/SearchPage.js

import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Favorite, FavoriteBorder } from '@mui/icons-material';

function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [popularSearches, setPopularSearches] = useState([
    'Necklaces', 'Earrings', 'Bridal Sets', 'Mangalsutra', 
     'Rings', 'Anklets'
  ]);
  const searchInputRef = useRef(null);

  const location = useLocation();

  // Get search query from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('q');
    if (query) {
      setSearchQuery(query);
    }
  }, [location]);

  // Focus search input on load
  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        setRecentSearches([]);
      }
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    fetchWishlist();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts([]);
    }
  }, [searchQuery, products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('❌ Error fetching products:', error);
    } finally {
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
      setWishlist(data.items || []);
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Save to recent searches
      const updated = [searchQuery.trim(), ...recentSearches.filter(s => s !== searchQuery.trim())].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setFilteredProducts([]);
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  const handleRecentSearchClick = (query) => {
    setSearchQuery(query);
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  const handleRemoveRecentSearch = (query) => {
    const updated = recentSearches.filter(s => s !== query);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  const handleWishlistToggle = async (e, productId) => {
    e.stopPropagation();
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        alert('Please login to manage wishlist');
        return;
      }

      const isInWishlist = wishlist.includes(productId);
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
        if (isInWishlist) {
          setWishlist(wishlist.filter(id => id !== productId));
        } else {
          setWishlist([...wishlist, productId]);
        }
      }
    } catch (error) {
      console.error('Failed to toggle wishlist:', error);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
      {/* Search Bar */}
      <div style={{
        marginBottom: '40px',
      }}>
        <h1 style={{
          fontSize: 'clamp(28px, 3vw, 36px)',
          fontFamily: "'Playfair Display', serif",
          color: '#1a1a1a',
          marginBottom: '20px',
        }}>
          <span style={{ color: '#d4af37' }}>Search</span> Products
        </h1>

        <form onSubmit={handleSearch} style={{
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          background: 'white',
          borderRadius: '50px',
          padding: '4px 4px 4px 20px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
          border: '2px solid transparent',
          transition: 'all 0.3s ease',
        }}
        onFocus={(e) => e.currentTarget.style.borderColor = '#d4af37'}
        onBlur={(e) => e.currentTarget.style.borderColor = 'transparent'}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" style={{ flexShrink: 0 }}>
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for jewelry, collections, categories..."
            style={{
              flex: 1,
              padding: '14px 0',
              border: 'none',
              outline: 'none',
              fontSize: '16px',
              background: 'transparent',
              color: '#1a1a1a',
              minWidth: '100px',
            }}
          />
          
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#999',
                padding: '4px',
                fontSize: '18px',
              }}
            >
              ✕
            </button>
          )}

          <button
            type="submit"
            style={{
              padding: '12px 32px',
              background: '#d4af37',
              color: '#1a1a1a',
              border: 'none',
              borderRadius: '50px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#c4a030';
              e.target.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = '#d4af37';
              e.target.style.transform = 'scale(1)';
            }}
          >
            Search
          </button>
        </form>
      </div>

      {/* Search Results */}
      {searchQuery && (
        <div style={{ marginBottom: '30px' }}>
          <p style={{ color: '#666', fontSize: '15px' }}>
            {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'} for "{searchQuery}"
          </p>
        </div>
      )}

      {/* No Results */}
      {searchQuery && filteredProducts.length === 0 && !loading && (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          background: 'white',
          borderRadius: '16px',
        }}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>🔍</div>
          <h3 style={{ color: '#1a1a1a', marginBottom: '10px' }}>No products found</h3>
          <p style={{ color: '#666' }}>
            We couldn't find any products matching "{searchQuery}".<br />
            Try adjusting your search terms or browse our categories below.
          </p>
          <Link to="/products" style={{
            display: 'inline-block',
            marginTop: '20px',
            padding: '12px 30px',
            background: '#d4af37',
            color: '#1a1a1a',
            textDecoration: 'none',
            borderRadius: '30px',
            fontWeight: '500',
          }}>
            Browse All Products
          </Link>
        </div>
      )}

      {/* Results Grid */}
{searchQuery && filteredProducts.length > 0 && (
  <div style={{
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
    gap: '20px',
    marginBottom: '40px',
  }}>
          {filteredProducts.map((product) => {
            const discountedPrice = product.price - (product.price * (product.discount || 0) / 100);
            const isWishlisted = wishlist.includes(product._id);

            return (
              <Link
                key={product._id}
                to={`/product/${product._id}`}
                style={{
                  textDecoration: 'none',
                  background: 'white',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                  transition: 'all 0.3s ease',
                  border: '1px solid rgba(0,0,0,0.04)',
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
                  overflow: 'hidden',
                  position: 'relative',
                }}>
                  {product.images && product.images[0] ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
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
                      fontSize: '48px',
                    }}>
                      📿
                    </div>
                  )}
                  {product.discount > 0 && (
                    <div style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      background: '#d4af37',
                      color: 'white',
                      padding: '4px 10px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600',
                    }}>
                      {product.discount}% OFF
                    </div>
                  )}
                  
                  {/* Wishlist Icon */}
                  <div
                    onClick={(e) => handleWishlistToggle(e, product._id)}
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      background: 'white',
                      borderRadius: '50%',
                      width: '36px',
                      height: '36px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#f5f0eb';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'white';
                    }}
                  >
                    {isWishlisted ? (
                      <Favorite style={{ color: '#C41E24', fontSize: '18px' }} />
                    ) : (
                      <FavoriteBorder style={{ color: '#333', fontSize: '18px' }} />
                    )}
                  </div>
                </div>

                <div style={{ padding: '14px 16px 18px' }}>
                  <h4 style={{
                    margin: '0 0 5px 0',
                    fontSize: '15px',
                    fontWeight: '600',
                    color: '#1a1a1a',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}>
                    {product.name}
                  </h4>
                  <p style={{
                    margin: '0 0 8px 0',
                    fontSize: '12px',
                    color: '#999',
                  }}>
                    {product.category}
                  </p>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginBottom: '8px',
                  }}>
                    <span style={{
                      fontSize: '18px',
                      fontWeight: '700',
                      color: '#1a1a1a',
                    }}>
                      ₹{discountedPrice.toFixed(0)}
                    </span>
                    {product.discount > 0 && (
                      <span style={{
                        fontSize: '13px',
                        color: '#999',
                        textDecoration: 'line-through',
                      }}>
                        ₹{product.price}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Recent Searches */}
      {!searchQuery && recentSearches.length > 0 && (
        <div style={{ marginBottom: '40px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '15px',
          }}>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#1a1a1a',
              margin: 0,
            }}>
              Recent Searches
            </h3>
            <button
              onClick={() => {
                setRecentSearches([]);
                localStorage.removeItem('recentSearches');
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#999',
                cursor: 'pointer',
                fontSize: '13px',
                textDecoration: 'underline',
              }}
            >
              Clear All
            </button>
          </div>
          <div style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
          }}>
            {recentSearches.map((query, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#f5f5f5',
                  padding: '8px 12px 8px 16px',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#e8e0d8';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#f5f5f5';
                }}
              >
                <span
                  onClick={() => handleRecentSearchClick(query)}
                  style={{
                    color: '#1a1a1a',
                    fontSize: '14px',
                  }}
                >
                  {query}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveRecentSearch(query);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#999',
                    fontSize: '14px',
                    padding: '0 4px',
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Popular Searches */}
      {!searchQuery && (
        <div style={{ marginBottom: '40px' }}>
          <h3 style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#1a1a1a',
            marginBottom: '15px',
          }}>
            Popular Searches
          </h3>
          <div style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
          }}>
            {popularSearches.map((query, index) => (
              <span
                key={index}
                onClick={() => {
                  setSearchQuery(query);
                  const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
                  setRecentSearches(updated);
                  localStorage.setItem('recentSearches', JSON.stringify(updated));
                }}
                style={{
                  background: 'white',
                  padding: '8px 18px',
                  borderRadius: '20px',
                  border: '1px solid #eee',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: '#666',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#d4af37';
                  e.currentTarget.style.color = '#d4af37';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#eee';
                  e.currentTarget.style.color = '#666';
                }}
              >
                {query}
              </span>
            ))}
          </div>
        </div>
      )}

     {/* Browse Categories */}
{!searchQuery && (
  <div style={{ marginBottom: '40px' }}>
    <h3 style={{
      fontSize: '16px',
      fontWeight: '600',
      color: '#1a1a1a',
      marginBottom: '15px',
    }}>
      Browse By Categories
    </h3>
    <div style={{
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap',
    }}>
      {['Rings', 'Hair Accessories', 'Bangles', 'Necklaces', 'Bridal Sets', 'Mangalsutra', 'Anklets', 'Earrings'].map((category, index) => (
        <Link
          key={index}
          to={`/products?category=${encodeURIComponent(category)}`}
          style={{
            background: 'white',
            padding: '8px 18px',
            borderRadius: '20px',
            border: '1px solid #eee',
            cursor: 'pointer',
            fontSize: '14px',
            color: '#666',
            textDecoration: 'none',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#d4af37';
            e.currentTarget.style.color = '#d4af37';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = '#eee';
            e.currentTarget.style.color = '#666';
          }}
        >
          {category}
        </Link>
      ))}
    </div>
  </div>
)}

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 992px) {
          .search-results-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .search-results-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 15px !important;
          }
          .search-form {
            flex-wrap: wrap;
            padding: 12px 16px !important;
          }
          .search-form button[type="submit"] {
            width: 100%;
          }
        }
        @media (max-width: 480px) {
          .search-results-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 10px !important;
          }
        }
      `}</style>
    </div>
  );
}

export default SearchPage;