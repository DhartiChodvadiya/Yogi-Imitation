// frontend/src/pages/user/ProductsPage.js

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Favorite,
  FavoriteBorder,
  Share,
  Visibility,
  FilterList,
  Close,
  Search,
  Tune,
  ExpandMore,
  Check
} from '@mui/icons-material';
import { productAPI, wishlistAPI, categoryAPI } from '../../services/api';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const [categories, setCategories] = useState([]);

  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const [showFilters, setShowFilters] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);

  // Price ranges
  const priceRanges = [
    { label: 'Below ₹1,000', value: '0-1000' },
    { label: '₹1,000 - ₹2,000', value: '1000-2000' },
    { label: '₹2,000 - ₹5,000', value: '2000-5000' },
    { label: '₹5,000 - ₹10,000', value: '5000-10000' },
    { label: '₹10,000 and Above', value: '10000-999999' },
  ];

  const sortOptions = [
    { value: 'popular', label: 'Popular' },
    { value: 'newest', label: 'What\'s New' },
    { value: 'low_to_high', label: 'Price: Low to High' },
    { value: 'high_to_low', label: 'Price: High to Low' },
    { value: 'discount', label: 'Discount' },
  ];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromUrl = params.get('category');
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    }

    fetchProducts();
    fetchCategories();
    fetchWishlist();
  }, [location.search]);

  useEffect(() => {
    applyFilters();
  }, [products, searchTerm, selectedCategory, sortBy, priceRange, selectedCategoryFilter]);

  const fetchProducts = async () => {
  console.time('⏱️ fetchProducts');
  try {
    setLoading(true);
    console.time('⏱️ API call');
    const response = await productAPI.getAll();
    console.timeEnd('⏱️ API call');
    
    console.log('✅ Products loaded:', response.data);
    console.time('⏱️ setProducts');
    setProducts(response.data);
    console.timeEnd('⏱️ setProducts');
  } catch (error) {
    console.error('❌ Error fetching products:', error);
  } finally {
    setLoading(false);
    console.timeEnd('⏱️ fetchProducts');
  }
};

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      setCategories(response.data || []);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
      setCategories([
        { name: 'Necklaces' },
        { name: 'Earrings' },
        { name: 'Bangles' },
        { name: 'Rings' },
        { name: 'Bridal Sets' },
        { name: 'Mangalsutra' },
        { name: 'Anklets' },
        { name: 'Hair Accessories' }
      ]);
    }
  };

  const fetchWishlist = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) return;

      const response = await wishlistAPI.get();
      setWishlist(response.data.items || []);
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
    }
  };

  const applyFilters = () => {
    let result = [...products];

    if (searchTerm) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedCategory) {
      result = result.filter(product => product.category === selectedCategory);
    }

    if (priceRange) {
      const [min, max] = priceRange.split('-').map(Number);
      result = result.filter(product => {
        const price = product.price;
        return price >= min && price <= max;
      });
    }

    if (sortBy === 'low_to_high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high_to_low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'popular') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === 'discount') {
      result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }

    setFilteredProducts(result);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    applyFilters();
  };

  const handleProductClick = (productId) => {
    window.location.href = `/product/${productId}`;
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

      if (isInWishlist) {
        await wishlistAPI.remove(productId);
        setWishlist(wishlist.filter(id => id !== productId));
      } else {
        await wishlistAPI.add(productId);
        setWishlist([...wishlist, productId]);
      }

      window.dispatchEvent(new Event('wishlistUpdated'));
    } catch (error) {
      console.error('Failed to toggle wishlist:', error);
    }
  };

  const handleShare = async (e, productName, productId) => {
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

  const handleViewDetails = (e, productId) => {
    e.stopPropagation();
    window.location.href = `/product/${productId}`;
  };

  // Get unique categories for filter
  const uniqueCategories = [...new Set(products.map(p => p.category).filter(Boolean))];

  // Get active filter count
  const getActiveFilterCount = () => {
    let count = 0;
    if (selectedCategory) count++;
    if (priceRange) count++;
    if (searchTerm) count++;
    return count;
  };

  // Get current sort label
  const getCurrentSortLabel = () => {
    const option = sortOptions.find(opt => opt.value === sortBy);
    return option ? option.label : 'Popular';
  };

  // Get current category label
  const getCurrentCategoryLabel = () => {
    return selectedCategory || 'All';
  };

  if (loading) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: '1400px',
      width: '100%',
      boxSizing: 'border-box',
      paddingTop: '0',
      marginTop: '-10px',
    }}>
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(26px, 4vw, 32px)',
        marginBottom: '2px',
        marginTop: '0',
        fontWeight: 700,
        color: '#1a1a1a'
      }}>
        Our Products
      </h2>
      <p style={{
        color: '#666',
        marginBottom: '15px',
        marginTop: '2px',
        fontSize: 'clamp(14px, 2vw, 16px)'
      }}>
        Explore our exquisite collection of handcrafted imitation jewelry
      </p>

      {/* Main layout - Sidebar + Products */}
      <div style={{
        display: 'flex',
        gap: '30px',
        alignItems: 'flex-start',
        position: 'relative',
      }}>

        {/* RIGHT - Products */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Search Bar - Mobile */}
          <div style={{
            display: 'none',
            marginBottom: '15px',
          }} className="mobile-search">
            <div style={{
              display: 'flex',
              border: '1px solid #ddd',
              borderRadius: '8px',
              overflow: 'hidden',
              background: 'white',
            }}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  flex: 1,
                  padding: '10px 14px',
                  border: 'none',
                  outline: 'none',
                  fontSize: '14px',
                }}
              />
              <button
                onClick={handleSearch}
                style={{
                  padding: '10px 16px',
                  background: '#1a1a1a',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <Search style={{ fontSize: '20px' }} />
              </button>
            </div>
          </div>

          {/* Filter & Sort Bar - Mobile/Desktop */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            marginBottom: '20px',
            padding: '12px 16px',
            background: '#f8f5f0',
            borderRadius: '8px',
            gap: '10px',
          }}>
            <span style={{ fontSize: '14px', color: '#666' }}>
              {filteredProducts.length} products found
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              {/* Desktop Search Bar - Moved here beside filters */}
              <div className="desktop-search-bar" style={{
                display: 'block',
                height: '30px',
                width: '250px',
              }}>
                <div style={{
                  display: 'flex',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  background: 'white',
                }}>
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '6px 12px',
                      border: 'none',
                      outline: 'none',
                      fontSize: '13px',
                      background: 'transparent',
                      minWidth: '0',
                      height: '30px',
                      width: '160px',
                    }}
                  />
                  <button
                    onClick={handleSearch}
                    style={{
                      padding: '6px 12px',
                      background: '#1a1a1a',
                      color: 'white',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s ease',
                      margin: '0',
                      flexShrink: 0,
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
                    <Search style={{ fontSize: '16px' }} />
                  </button>
                </div>
              </div>

              {/* Category Dropdown - Mobile Only */}
<div className="mobile-category-dropdown" style={{ position: 'relative' }}>
  <button
    onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
    style={{
      padding: '6px 12px',
      background: 'white',
      color: '#1a1a1a',
      border: '1px solid #ddd',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '13px',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontWeight: 500,
      minWidth: '80px',
      justifyContent: 'space-between',
      height: '36px',
    }}
  >
    <span>{getCurrentCategoryLabel()}</span>
    <ExpandMore style={{
      fontSize: '16px',
      transform: showCategoryDropdown ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 0.3s ease'
    }} />
  </button>

                {showCategoryDropdown && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    marginTop: '8px',
                    background: 'white',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                    minWidth: '180px',
                    zIndex: 100,
                    overflow: 'hidden',
                    maxHeight: '300px',
                    overflowY: 'auto',
                  }}>
                    <div
                      onClick={() => {
                        setSelectedCategory('');
                        setShowCategoryDropdown(false);
                        navigate('/products');
                      }}
                      style={{
                        padding: '10px 16px',
                        cursor: 'pointer',
                        fontSize: '13px',
                        color: !selectedCategory ? '#d4af37' : '#333',
                        background: !selectedCategory ? '#f8f5f0' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'background 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#f8f5f0';
                      }}
                      onMouseLeave={(e) => {
                        if (selectedCategory) {
                          e.currentTarget.style.background = 'transparent';
                        }
                      }}
                    >
                      All
                      {!selectedCategory && (
                        <Check style={{ fontSize: '16px', color: '#d4af37' }} />
                      )}
                    </div>
                    {uniqueCategories.map((cat) => (
                      <div
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setShowCategoryDropdown(false);
                          navigate(`/products?category=${encodeURIComponent(cat)}`);
                        }}
                        style={{
                          padding: '10px 16px',
                          cursor: 'pointer',
                          fontSize: '13px',
                          color: selectedCategory === cat ? '#d4af37' : '#333',
                          background: selectedCategory === cat ? '#f8f5f0' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          transition: 'background 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = '#f8f5f0';
                        }}
                        onMouseLeave={(e) => {
                          if (selectedCategory !== cat) {
                            e.currentTarget.style.background = 'transparent';
                          }
                        }}
                      >
                        {cat}
                        {selectedCategory === cat && (
                          <Check style={{ fontSize: '16px', color: '#d4af37' }} />
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Filter Button - Mobile & Desktop */}
              <button
                onClick={() => setShowFilters(true)}
                style={{
                  padding: '8px 16px',
                  background: '#1a1a1a',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontWeight: 500,
                }}
              >
                <Tune style={{ fontSize: '18px' }} />
                Filters
                {getActiveFilterCount() > 0 && (
                  <span style={{
                    background: '#d4af37',
                    color: '#1a1a1a',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    fontWeight: 'bold',
                  }}>
                    {getActiveFilterCount()}
                  </span>
                )}
              </button>

              {/* Sort Dropdown */}
<div style={{ position: 'relative' }}>
  <button
    onClick={() => setShowSortDropdown(!showSortDropdown)}
    style={{
      padding: '8px 12px',
      background: 'white',
      color: '#1a1a1a',
      border: '1px solid #ddd',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '13px',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      fontWeight: 500,
      minWidth: '120px',
      maxWidth: '150px',
      justifyContent: 'space-between',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
    }}
  >
    <span style={{
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
      flex: 1,
    }}>
      Sort: {getCurrentSortLabel()}
    </span>
    <ExpandMore style={{
      fontSize: '18px',
      flexShrink: 0,
      transform: showSortDropdown ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 0.3s ease'
    }} />
  </button>

  {showSortDropdown && (
    <div style={{
      position: 'absolute',
      top: '100%',
      right: 0,
      marginTop: '8px',
      background: 'white',
      border: '1px solid #ddd',
      borderRadius: '8px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
      minWidth: '200px',
      zIndex: 100,
      overflow: 'hidden',
    }}>
      {sortOptions.map((option) => (
        <div
          key={option.value}
          onClick={() => {
            setSortBy(option.value);
            setShowSortDropdown(false);
          }}
          style={{
            padding: '10px 16px',
            cursor: 'pointer',
            fontSize: '13px',
            color: sortBy === option.value ? '#d4af37' : '#333',
            background: sortBy === option.value ? '#f8f5f0' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            transition: 'background 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#f8f5f0';
          }}
          onMouseLeave={(e) => {
            if (sortBy !== option.value) {
              e.currentTarget.style.background = 'transparent';
            }
          }}
        >
          {option.label}
          {sortBy === option.value && (
            <Check style={{ fontSize: '16px', color: '#d4af37' }} />
          )}
        </div>
      ))}
    </div>
  )}
</div>
            </div>
          </div>

          {/* Category Chips - Mobile Quick Filter (Hidden now since we have dropdown) */}
          <div style={{
            display: 'none',
            marginBottom: '15px',
            gap: '8px',
            flexWrap: 'wrap',
          }} className="mobile-category-chips">
            <button
              onClick={() => {
                setSelectedCategory('');
                navigate('/products');
              }}
              style={{
                padding: '6px 14px',
                borderRadius: '20px',
                border: selectedCategory === '' ? '2px solid #d4af37' : '1px solid #ddd',
                background: selectedCategory === '' ? '#d4af37' : 'white',
                color: selectedCategory === '' ? 'white' : '#666',
                fontSize: '12px',
                cursor: 'pointer',
                fontWeight: selectedCategory === '' ? '600' : '400',
              }}
            >
              All
            </button>
            {uniqueCategories.slice(0, 6).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  navigate(`/products?category=${encodeURIComponent(cat)}`);
                }}
                style={{
                  padding: '6px 14px',
                  borderRadius: '20px',
                  border: selectedCategory === cat ? '2px solid #d4af37' : '1px solid #ddd',
                  background: selectedCategory === cat ? '#d4af37' : 'white',
                  color: selectedCategory === cat ? 'white' : '#666',
                  fontSize: '12px',
                  cursor: 'pointer',
                  fontWeight: selectedCategory === cat ? '600' : '400',
                  whiteSpace: 'nowrap',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products Grid - COMPACT DESIGN */}
          <div
            className="product-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              width: '100%',
            }}
          >
            {filteredProducts.length === 0 ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '60px 20px' }}>
                <p style={{ fontSize: '20px', color: '#666' }}>No products found</p>
                <p style={{ color: '#999', marginTop: '10px' }}>Try adjusting your filters</p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('');
                    setPriceRange('');
                    setSortBy('popular');
                    navigate('/products');
                  }}
                  style={{
                    marginTop: '15px',
                    padding: '10px 30px',
                    background: '#1a1a1a',
                    color: 'white',
                    border: 'none',
                    borderRadius: '25px',
                    cursor: 'pointer',
                  }}
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              filteredProducts.map((product) => {
                const discountedPrice = product.price - (product.price * (product.discount || 0) / 100);
                const isWishlisted = wishlist.includes(product._id);
                const hasDiscount = product.discount > 0;

                return (
                  <div
                    key={product._id}
                    onClick={() => handleProductClick(product._id)}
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
                    {/* Product Image Container - COMPACT */}
                    <div
                      style={{
                        height: '280px',
                        background: '#f8f5f0',
                        overflow: 'hidden',
                        position: 'relative',
                        flexShrink: 0,
                      }}
                    >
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
                          onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
                          onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
                        />
                      ) : (
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: '100%',
                            fontSize: '40px',
                            opacity: 0.3,
                          }}
                        >
                          📿
                        </div>
                      )}

                      {/* Discount Badge - COMPACT */}
                      {hasDiscount && (
                        <div
                          style={{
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
                          }}
                        >
                          {product.discount}% OFF
                        </div>
                      )}

                      {/* Wishlist & Share Icons - COMPACT */}
                      <div
                        style={{
                          position: 'absolute',
                          top: '6px',
                          right: '6px',
                          display: 'flex',
                          gap: '4px',
                        }}
                      >
                        <div
                          onClick={(e) => handleWishlistToggle(e, product._id)}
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
                          onClick={(e) => handleShare(e, product.name, product._id)}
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

                    {/* Product Info - COMPACT */}
                    <div style={{
                      padding: '6px 8px 8px',
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1px',
                    }}>
                      {/* Category */}
                      <p
                        style={{
                          margin: '0',
                          fontSize: '8px',
                          color: '#b8a894',
                          textTransform: 'uppercase',
                          letterSpacing: '0.3px',
                          fontWeight: '600',
                        }}
                      >
                        {product.category || 'Jewelry'}
                      </p>

                      {/* Product Name */}
                      <h4
                        style={{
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
                        }}
                      >
                        {product.name}
                      </h4>

                      {/* Price */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        marginTop: '0px',
                      }}>
                        <span
                          style={{
                            fontSize: '13px',
                            fontWeight: '700',
                            color: '#d4af37',
                          }}
                        >
                          ₹{discountedPrice.toFixed(0)}
                        </span>
                        {hasDiscount && (
                          <span
                            style={{
                              fontSize: '10px',
                              color: '#aaa',
                              textDecoration: 'line-through',
                              fontWeight: '400',
                            }}
                          >
                            ₹{product.price}
                          </span>
                        )}
                      </div>

                      {/* Rating - COMPACT */}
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

                      {/* View Details Button - COMPACT */}
                      <button
                        onClick={(e) => handleViewDetails(e, product._id)}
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
              })
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Overlay/Drawer */}
      {showFilters && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'flex-end',
            animation: 'fadeIn 0.3s ease',
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowFilters(false);
          }}
        >
          <div
            style={{
              width: '85%',
              maxWidth: '380px',
              height: '100%',
              backgroundColor: 'white',
              padding: '20px',
              overflowY: 'auto',
              animation: 'slideIn 0.3s ease',
              boxShadow: '-4px 0 20px rgba(0,0,0,0.1)',
            }}
          >
            {/* Mobile Filter Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
              paddingBottom: '12px',
              borderBottom: '2px solid #d4af37',
            }}>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '700' }}>Filters</h3>
              <button
                onClick={() => setShowFilters(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px',
                }}
              >
                <Close style={{ fontSize: '24px' }} />
              </button>
            </div>

            {/* Filter Content */}
            <FilterSidebarContent />
          </div>
        </div>
      )}

      {/* Filter Sidebar Content - Shared between desktop and mobile */}
      <div style={{ display: 'none' }}>
        <div id="filter-sidebar-content">
          <FilterSidebarContent />
        </div>
      </div>

      <style>{`
  @media (max-width: 1024px) {
    .product-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 10px !important;
    }
  }
  @media (max-width: 768px) {
    .desktop-filters {
      display: none !important;
    }
    .mobile-search {
      display: block !important;
    }
    /* Hide desktop search on mobile */
    .desktop-search-bar {
      display: none !important;
    }
    .mobile-category-chips {
      display: none !important;
    }
    .mobile-category-dropdown {
      display: block !important;
    }
    /* Make filter bar controls stay in one row on mobile */
    .filter-controls {
      flex-wrap: nowrap !important;
      gap: 3px !important;
    }
    /* Make all buttons smaller on mobile */
    .filter-controls button {
      font-size: 9px !important;
      padding: 4px 8px !important;
      white-space: nowrap !important;
      min-width: auto !important;
      max-width: none !important;
    }
    /* Make category dropdown button smaller */
    .mobile-category-dropdown button {
      font-size: 9px !important;
      padding: 4px 8px !important;
      min-width: 40px !important;
      max-width: none !important;
    }
    /* Make Sort button fit properly */
    .filter-controls .sort-button {
      min-width: 80px !important;
      padding: 4px 8px !important;
    }
    .product-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 8px !important;
    }
    .product-grid > div > div:first-child {
      height: 130px !important;
    }
    .product-grid > div > div:last-child {
      padding: 4px 6px 6px !important;
    }
    .product-grid h4 {
      font-size: 10px !important;
      min-height: 22px !important;
    }
    .product-grid [style*="font-size: 13px"] {
      font-size: 11px !important;
    }
    .product-grid button {
      font-size: 9px !important;
      padding: 3px !important;
    }
    .product-grid [style*="font-size: 8px"] {
      font-size: 7px !important;
    }
    .product-grid [style*="font-size: 9px"] {
      font-size: 8px !important;
    }
  }
  @media (max-width: 480px) {
    .product-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 6px !important;
    }
    .product-grid > div > div:first-child {
      height: 170px !important;
    }
    /* Further reduce button sizes for very small screens */
    .filter-controls button {
      font-size: 8px !important;
      padding: 3px 5px !important;
    }
    .mobile-category-dropdown button {
      font-size: 8px !important;
      padding: 3px 5px !important;
      min-width: 30px !important;
    }
    .filter-controls {
      gap: 2px !important;
    }
  }
  @media (min-width: 769px) {
    .mobile-category-dropdown {
      display: none !important;
    }
    /* Hide mobile search on desktop */
    .mobile-search {
      display: none !important;
    }
    /* Show desktop search bar */
    .desktop-search-bar {
      display: block !important;
    }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideIn {
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
  }
`}</style>
    </div>
  );

  // Filter Sidebar Component
  function FilterSidebarContent() {
    return (
      <>
        {/* Search - Desktop */}
        <div style={{ marginBottom: '25px' }} className="desktop-search">
          <div style={{
            display: 'flex',
            border: '1px solid #ddd',
            borderRadius: '8px',
            overflow: 'hidden',
            background: 'white',
          }}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                flex: 1,
                padding: '10px 14px',
                border: 'none',
                outline: 'none',
                fontSize: '14px',
                background: 'transparent',
              }}
            />
            <button
              onClick={handleSearch}
              style={{
                padding: '8px 16px',
                background: '#1a1a1a',
                color: 'white',
                border: 'none',
                borderRadius: '0 4px 4px 0',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease',
                margin: '0',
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
              <Search style={{ fontSize: '20px' }} />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div>
          <h4 style={{
            fontSize: '16px',
            fontWeight: '700',
            marginBottom: '15px',
            color: '#1a1a1a',
            borderBottom: '2px solid #d4af37',
            paddingBottom: '8px',
          }}>
            Filters
          </h4>

          {/* Price Filter */}
          <div style={{ marginBottom: '20px' }}>
            <h5 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#333' }}>
              Price
            </h5>
            {priceRanges.map((range) => (
              <div
                key={range.value}
                onClick={() => {
                  setPriceRange(priceRange === range.value ? '' : range.value);
                  if (window.innerWidth <= 768) {
                    setTimeout(() => setShowFilters(false), 300);
                  }
                }}
                style={{
                  padding: '6px 0',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: priceRange === range.value ? '#d4af37' : '#666',
                  fontWeight: priceRange === range.value ? '600' : '400',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span style={{
                  display: 'inline-block',
                  width: '16px',
                  height: '16px',
                  border: '2px solid',
                  borderColor: priceRange === range.value ? '#d4af37' : '#ccc',
                  borderRadius: '4px',
                  background: priceRange === range.value ? '#d4af37' : 'transparent',
                  position: 'relative',
                }}>
                  {priceRange === range.value && (
                    <span style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      color: 'white',
                      fontSize: '10px',
                    }}>✓</span>
                  )}
                </span>
                {range.label}
              </div>
            ))}
          </div>

          {/* Category Filter */}
          <div style={{ marginBottom: '20px' }}>
            <h5 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#333' }}>
              Category
            </h5>
            <div
              onClick={() => {
                setSelectedCategory('');
                navigate('/products');
                if (window.innerWidth <= 768) {
                  setTimeout(() => setShowFilters(false), 300);
                }
              }}
              style={{
                padding: '6px 0',
                cursor: 'pointer',
                fontSize: '13px',
                color: !selectedCategory ? '#d4af37' : '#666',
                fontWeight: !selectedCategory ? '600' : '400',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span style={{
                display: 'inline-block',
                width: '16px',
                height: '16px',
                border: '2px solid',
                borderColor: !selectedCategory ? '#d4af37' : '#ccc',
                borderRadius: '4px',
                background: !selectedCategory ? '#d4af37' : 'transparent',
                position: 'relative',
              }}>
                {!selectedCategory && (
                  <span style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    color: 'white',
                    fontSize: '10px',
                  }}>✓</span>
                )}
              </span>
              All Categories
            </div>
            {uniqueCategories.map((cat) => (
              <div
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  navigate(`/products?category=${encodeURIComponent(cat)}`);
                  if (window.innerWidth <= 768) {
                    setTimeout(() => setShowFilters(false), 300);
                  }
                }}
                style={{
                  padding: '6px 0',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: selectedCategory === cat ? '#d4af37' : '#666',
                  fontWeight: selectedCategory === cat ? '600' : '400',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span style={{
                  display: 'inline-block',
                  width: '16px',
                  height: '16px',
                  border: '2px solid',
                  borderColor: selectedCategory === cat ? '#d4af37' : '#ccc',
                  borderRadius: '4px',
                  background: selectedCategory === cat ? '#d4af37' : 'transparent',
                  position: 'relative',
                }}>
                  {selectedCategory === cat && (
                    <span style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      color: 'white',
                      fontSize: '10px',
                    }}>✓</span>
                  )}
                </span>
                {cat}
              </div>
            ))}
          </div>

          {/* Clear Filters Button */}
          {(selectedCategory || priceRange || searchTerm) && (
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
                setPriceRange('');
                setSortBy('popular');
                navigate('/products');
                if (window.innerWidth <= 768) {
                  setTimeout(() => setShowFilters(false), 300);
                }
              }}
              style={{
                width: '100%',
                padding: '10px',
                background: '#f5f0eb',
                border: '1px solid #ddd',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '13px',
                color: '#333',
                marginTop: '10px',
                fontWeight: 500,
              }}
            >
              Clear All Filters
            </button>
          )}
        </div>
      </>
    );
  }
};

export default ProductsPage;