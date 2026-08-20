// frontend/src/pages/user/ProductDetailPage.js
import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  TextField,
  Rating,
  Chip,
  Divider,
  Stack,
  IconButton,
  CircularProgress,
  Alert,
  Snackbar,
  Container,
  Paper,
} from '@mui/material';
import {
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Share,
  Remove,
  Add,
  ArrowBack,
  LocalShipping,
  Replay,
  Security,
  ChevronLeft,
  ChevronRight,
} from '@mui/icons-material';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productAPI, wishlistAPI, cartAPI } from '../../services/api';
import ProductReviews from '../../components/products/ProductReviews';
import api from '../../services/api';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [mainImage, setMainImage] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
    window.scrollTo(0, 0);
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        throw new Error('Product not found');
      }

      const data = await response.json();
      setProduct(data);
      setMainImage(data.images?.[0] || '/placeholder.jpg');
      setCurrentIndex(0);

      await checkWishlistStatus();
      await fetchRelatedProducts(data.category);
      await fetchReviews();
    } catch (error) {
      console.error('Failed to fetch product:', error);
      setError('Product not found. Please go back and try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/products/${id}/reviews`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      if (response.ok) {
        const data = await response.json();
        setReviews(data || []);
      } else {
        setReviews([]);
      }
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
      setReviews([]);
    }
  };

  const checkWishlistStatus = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setIsWishlisted(false);
        return;
      }

      const response = await wishlistAPI.get();
      if (response && response.items) {
        setIsWishlisted(response.items.includes(id));
      } else {
        setIsWishlisted(false);
      }
    } catch (error) {
      console.error('Failed to check wishlist:', error);
      setIsWishlisted(false);
    }
  };

  const fetchRelatedProducts = async (category) => {
    try {
      const response = await fetch(`http://localhost:5000/api/products?category=${category}&limit=4`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      if (response.ok) {
        const data = await response.json();
        const filtered = data.filter(p => p._id !== id);
        
        // Fetch reviews for each related product
        const productsWithReviews = await Promise.all(
          filtered.slice(0, 4).map(async (product) => {
            try {
              const reviewsResponse = await fetch(`http://localhost:5000/api/products/${product._id}/reviews`, {
                method: 'GET',
                headers: {
                  'Content-Type': 'application/json',
                }
              });
              if (reviewsResponse.ok) {
                const reviewsData = await reviewsResponse.json();
                return {
                  ...product,
                  reviews: reviewsData || [],
                  rating: product.rating || 0,
                  reviewCount: reviewsData?.length || 0,
                };
              }
              return {
                ...product,
                reviews: [],
                rating: product.rating || 0,
                reviewCount: 0,
              };
            } catch (error) {
              console.error(`Failed to fetch reviews for product ${product._id}:`, error);
              return {
                ...product,
                reviews: [],
                rating: product.rating || 0,
                reviewCount: 0,
              };
            }
          })
        );
        
        setRelatedProducts(productsWithReviews);
      }
    } catch (error) {
      console.error('Failed to fetch related products:', error);
    }
  };

  const handleAddToCart = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setSnackbar({
          open: true,
          message: 'Please login to add items to cart',
          severity: 'warning',
        });
        return;
      }

      await cartAPI.add(id, quantity);
      window.dispatchEvent(new Event('cartUpdated'));
      setSnackbar({
        open: true,
        message: 'Added to cart successfully! 🎉',
        severity: 'success',
      });
    } catch (error) {
      console.error('Failed to add to cart:', error);
      setSnackbar({
        open: true,
        message: 'Failed to add to cart',
        severity: 'error',
      });
    }
  };

  const handleWishlistToggle = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setSnackbar({
          open: true,
          message: 'Please login to manage wishlist',
          severity: 'warning',
        });
        return;
      }

      let response;
      if (isWishlisted) {
        response = await fetch('http://localhost:5000/api/wishlist/remove', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ productId: id })
        });
      } else {
        response = await fetch('http://localhost:5000/api/wishlist/add', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ productId: id })
        });
      }

      if (response.ok) {
        setIsWishlisted(!isWishlisted);
        window.dispatchEvent(new Event('wishlistUpdated'));
        setSnackbar({
          open: true,
          message: isWishlisted ? 'Removed from wishlist 💔' : 'Added to wishlist ❤️',
          severity: isWishlisted ? 'info' : 'success',
        });
      } else {
        throw new Error('Failed to update wishlist');
      }
    } catch (error) {
      console.error('Failed to toggle wishlist:', error);
      setSnackbar({
        open: true,
        message: 'Failed to update wishlist. Please try again.',
        severity: 'error',
      });
    }
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 10)) {
      setQuantity(newQuantity);
    }
  };

  const getTotalPrice = () => {
    if (!product) return 0;
    const unitPrice = product.price - (product.price * (product.discount || 0) / 100);
    return unitPrice * quantity;
  };

  const getUnitPrice = () => {
    if (!product) return 0;
    return product.price - (product.price * (product.discount || 0) / 100);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.name,
        text: `✨ Check out ${product?.name} at Yogi Imitation!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setSnackbar({
        open: true,
        message: 'Link copied to clipboard! 📋',
        severity: 'success',
      });
    }
  };

  const handleReviewAdded = () => {
    fetchReviews();
    fetchProduct();
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh" flexDirection="column">
        <CircularProgress size={60} sx={{ color: '#d4af37' }} />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
          Loading exquisite piece...
        </Typography>
      </Box>
    );
  }

  if (error || !product) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h4" gutterBottom color="error" sx={{ fontFamily: "'Playfair Display', serif" }}>
          ✨ Product Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          The piece you're looking for has been sold or is no longer available.
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/products')}
          startIcon={<ArrowBack />}
          sx={{
            background: '#1a1a1a',
            px: 4,
            py: 1.5,
            '&:hover': { background: '#d4af37', color: '#1a1a1a' },
          }}
        >
          Continue Shopping
        </Button>
      </Box>
    );
  }

  const totalPrice = getTotalPrice();
  const unitPrice = getUnitPrice();

  return (
    <Container maxWidth="lg" sx={{ 
      py: 1,
      pb: 0,
      px: { xs: 1.5, sm: 2, md: 3 },
    }}>
      
      {/* Breadcrumb */}
      <Box mb={4}>
        <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
          <span style={{ color: '#d4af37' }}>›</span>
          <Link to="/products" style={{ color: 'inherit', textDecoration: 'none' }}>Products</Link>
          <span style={{ color: '#d4af37' }}>›</span>
          <span style={{ color: '#d4af37', fontWeight: 500 }}>{product.name}</span>
        </Typography>
      </Box>

      {/* Product Image and Details */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: { xs: 2, md: 4 },
          alignItems: 'flex-start',
        }}
      >
        {/* LEFT - Product Image */}
        <Box
          sx={{
            flex: { xs: '0 0 100%', md: '0 0 50%' },
            width: { xs: '100%', md: '50%' },
            position: { md: 'sticky' },
            top: 20,
          }}
        >
          <Box sx={{ position: 'relative' }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                overflow: 'hidden',
                position: 'relative',
                border: '1px solid #f0ebe5',
                bgcolor: '#faf8f6',
                height: { xs: 300, sm: 400, md: 500 },
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Box
                component="img"
                src={mainImage}
                alt={product.name}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.5s ease',
                  '&:hover': { transform: 'scale(1.02)' },
                }}
              />
              {product.discount > 0 && (
                <Chip
                  label={`${product.discount}% OFF`}
                  color="error"
                  size="medium"
                  sx={{
                    position: 'absolute',
                    top: 20,
                    left: 20,
                    fontWeight: 700,
                    fontSize: '14px',
                    px: 2,
                    py: 1,
                    zIndex: 10,
                  }}
                />
              )}

              {/* Left & Right Arrow Buttons */}
              {product.images && product.images.length > 1 && (
                <>
                  <Box
                    onClick={() => {
                      const newIndex = (currentIndex - 1 + product.images.length) % product.images.length;
                      setCurrentIndex(newIndex);
                      setMainImage(product.images[newIndex]);
                    }}
                    sx={{
                      position: 'absolute',
                      left: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: { xs: 36, md: 44 },
                      height: { xs: 36, md: 44 },
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.9)',
                      color: '#1a1a1a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 10,
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                      '&:hover': { background: 'rgba(255,255,255,1)', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' },
                    }}
                  >
                    <ChevronLeft sx={{ fontSize: { xs: 20, md: 24 } }} />
                  </Box>
                  <Box
                    onClick={() => {
                      const newIndex = (currentIndex + 1) % product.images.length;
                      setCurrentIndex(newIndex);
                      setMainImage(product.images[newIndex]);
                    }}
                    sx={{
                      position: 'absolute',
                      right: 12,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: { xs: 36, md: 44 },
                      height: { xs: 36, md: 44 },
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.9)',
                      color: '#1a1a1a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 10,
                      transition: 'all 0.3s ease',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                      '&:hover': { background: 'rgba(255,255,255,1)', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' },
                    }}
                  >
                    <ChevronRight sx={{ fontSize: { xs: 20, md: 24 } }} />
                  </Box>
                </>
              )}
            </Paper>

            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <Stack direction="row" spacing={1.5} sx={{ mt: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                {product.images.map((img, index) => (
                  <Card
                    key={index}
                    sx={{
                      width: { xs: 50, sm: 70 },
                      height: { xs: 50, sm: 70 },
                      cursor: 'pointer',
                      border: currentIndex === index ? '2px solid #d4af37' : '2px solid transparent',
                      borderRadius: 2,
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                      '&:hover': { borderColor: '#d4af37', transform: 'scale(1.05)' },
                    }}
                    onClick={() => {
                      setCurrentIndex(index);
                      setMainImage(img);
                    }}
                  >
                    <CardMedia
                      component="img"
                      image={img}
                      alt={`${product.name} ${index + 1}`}
                      sx={{ height: '100%', objectFit: 'cover' }}
                    />
                  </Card>
                ))}
              </Stack>
            )}
          </Box>
        </Box>

        {/* RIGHT - Product Details */}
        <Box
          sx={{
            flex: { xs: '0 0 100%', md: '0 0 50%' },
            width: { xs: '100%', md: '50%' },
          }}
        >
          <Chip
            label={product.category}
            size="small"
            sx={{
              bgcolor: '#f0ebe5',
              color: '#1a1a1a',
              fontWeight: 600,
              mb: 1,
              letterSpacing: '0.5px',
            }}
          />

          <Typography
            variant="h3"
            gutterBottom
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              color: '#1a1a1a',
              fontSize: { xs: '24px', sm: '30px', md: '36px' },
            }}
          >
            {product.name}
          </Typography>

          <Box display="flex" alignItems="center" gap={2} mb={2} flexWrap="wrap">
            <Rating value={product.rating || 0} precision={0.5} readOnly sx={{ color: '#d4af37' }} />
            <Typography variant="caption" color="text.secondary">
              ({reviews?.length || 0} reviews)
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={2} mb={1} flexWrap="wrap">
            <Typography
              sx={{
                fontWeight: 700,
                color: '#d4af37',
                fontFamily: "'Poppins', 'Segoe UI', Arial, sans-serif",
                fontSize: { xs: '28px', sm: '34px', md: '40px' },
                lineHeight: 1.2,
                letterSpacing: '0.5px',
              }}
            >
              &#8377;{totalPrice.toFixed(0)}
            </Typography>
            {quantity > 1 && (
              <Typography variant="body2" color="text.secondary" sx={{ opacity: 0.7 }}>
                &#8377;{unitPrice.toFixed(0)} × {quantity}
              </Typography>
            )}
            {product.discount > 0 && (
              <Typography
                variant="h6"
                color="text.secondary"
                sx={{ textDecoration: 'line-through', opacity: 0.6 }}
              >
                &#8377;{product.price * quantity}
              </Typography>
            )}
          </Box>
          {product.discount > 0 && (
            <Chip
              label={`Save ${Math.round((product.discount / (product.discount + 100)) * 100)}%`}
              size="small"
              sx={{ bgcolor: '#e8f5e9', color: '#2e7d32', fontWeight: 600, mb: 2 }}
            />
          )}

          <Typography
            variant="body1"
            sx={{
              mt: 2,
              color: '#555',
              lineHeight: 1.8,
              fontSize: { xs: '14px', md: '15px' },
            }}
          >
            {product.description || 'A stunning piece from our exclusive collection, crafted with precision and elegance. Perfect for any occasion.'}
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Box mb={3}>
            <Box display="flex" alignItems="center" gap={1}>
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  bgcolor: product.stock > 0 ? '#4CAF50' : '#f44336',
                  animation: product.stock > 0 ? 'pulse 1.5s infinite' : 'none',
                }}
              />
              <Typography variant="body2" fontWeight={600}>
                {product.stock > 0 ? (
                  <span style={{ color: '#2e7d32' }}>✓ In Stock</span>
                ) : (
                  <span style={{ color: '#c62828' }}>✗ Out of Stock</span>
                )}
              </Typography>
              {product.stock > 0 && (
                <Typography variant="caption" color="text.secondary">
                  ({product.stock} units available)
                </Typography>
              )}
            </Box>
          </Box>

          {product.stock > 0 && (
            <Box display="flex" alignItems="center" gap={3} mb={3} flexWrap="wrap">
              <Typography variant="body2" fontWeight={600}>
                Quantity:
              </Typography>
              <Box display="flex" alignItems="center">
                <IconButton
                  size="small"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  sx={{
                    border: '1px solid #ddd',
                    borderRadius: 1,
                    width: 36,
                    height: 36,
                    '&:hover': { borderColor: '#d4af37', bgcolor: 'transparent' },
                  }}
                >
                  <Remove fontSize="small" />
                </IconButton>
                <TextField
                  value={quantity}
                  size="small"
                  inputProps={{
                    readOnly: true,
                    style: { textAlign: 'center', width: 50, fontWeight: 600 },
                  }}
                  variant="outlined"
                  sx={{
                    mx: 1,
                    '& .MuiOutlinedInput-root': { borderRadius: 1 },
                  }}
                />
                <IconButton
                  size="small"
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stock}
                  sx={{
                    border: '1px solid #ddd',
                    borderRadius: 1,
                    width: 36,
                    height: 36,
                    '&:hover': { borderColor: '#d4af37', bgcolor: 'transparent' },
                  }}
                >
                  <Add fontSize="small" />
                </IconButton>
              </Box>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color: '#d4af37',
                  bgcolor: '#faf8f6',
                  px: 2,
                  py: 0.5,
                  borderRadius: 1,
                }}
              >
                Total: ₹{totalPrice.toFixed(0)}
              </Typography>
            </Box>
          )}

          {/* BUTTONS - New Layout */}
          <Box sx={{ mt: 3 }}>
            {/* Row: Add to Cart + Wishlist + Share */}
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                width: '100%',
              }}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCart />}
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                sx={{
                  flex: 1,
                  bgcolor: '#1a1a1a',
                  py: { xs: 1.5, md: 1.5 },
                  borderRadius: 2,
                  fontWeight: 600,
                  fontSize: { xs: '14px', md: '15px' },
                  minWidth: 0,
                  '&:hover': {
                    bgcolor: '#d4af37',
                    color: '#1a1a1a',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 25px rgba(212,175,55,0.3)',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                Add to Cart
              </Button>

              <IconButton
                size="large"
                onClick={handleWishlistToggle}
                sx={{
                  border: '1px solid #ddd',
                  borderRadius: 2,
                  width: { xs: 48, sm: 56 },
                  height: { xs: 48, sm: 56 },
                  minWidth: { xs: 48, sm: 56 },
                  color: isWishlisted ? '#C41E24' : '#333',
                  flexShrink: 0,
                  '&:hover': {
                    borderColor: '#C41E24',
                    bgcolor: isWishlisted ? '#ffebee' : '#faf8f6',
                  },
                  transition: 'all 0.3s ease',
                }}
              >
                {isWishlisted ? <Favorite /> : <FavoriteBorder />}
              </IconButton>

              <IconButton
                size="large"
                onClick={handleShare}
                sx={{
                  border: '1px solid #ddd',
                  borderRadius: 2,
                  width: { xs: 48, sm: 56 },
                  height: { xs: 48, sm: 56 },
                  minWidth: { xs: 48, sm: 56 },
                  flexShrink: 0,
                  '&:hover': {
                    borderColor: '#d4af37',
                    bgcolor: '#faf8f6',
                  },
                }}
              >
                <Share />
              </IconButton>
            </Box>

            {/* Buy Now Button - Full width */}
            <Button
              fullWidth
              variant="outlined"
              size="large"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              sx={{
                mt: 2,
                py: { xs: 1.5, md: 1.5 },
                borderRadius: 2,
                borderColor: '#d4af37',
                color: '#d4af37',
                fontWeight: 600,
                fontSize: { xs: '14px', md: '15px' },
                '&:hover': {
                  bgcolor: '#d4af37',
                  color: '#fff',
                  borderColor: '#d4af37',
                },
                transition: 'all 0.3s ease',
              }}
            >
              Buy Now
            </Button>
          </Box>

          <Box
            sx={{
              mt: 3,
              p: { xs: 1.5, sm: 2 },
              bgcolor: '#faf8f6',
              borderRadius: 2,
              display: 'flex',
              justifyContent: 'space-around',
              alignItems: 'center',
              flexWrap: 'nowrap',
              gap: { xs: 0.5, sm: 2 },
              overflow: 'visible',
              width: '100%',
            }}
          >
            <Box display="flex" alignItems="center" gap={0.5} sx={{ flex: 1, justifyContent: 'center' }}>
              <LocalShipping sx={{ color: '#d4af37', fontSize: { xs: '16px', sm: '20px' } }} />
              <Typography variant="caption" color="text.secondary" sx={{ 
                fontSize: { xs: '9px', sm: '12px' },
                whiteSpace: 'nowrap',
                textAlign: 'center',
              }}>
                Free Shipping
              </Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={0.5} sx={{ flex: 1, justifyContent: 'center' }}>
              <Replay sx={{ color: '#d4af37', fontSize: { xs: '16px', sm: '20px' } }} />
              <Typography variant="caption" color="text.secondary" sx={{ 
                fontSize: { xs: '9px', sm: '12px' },
                whiteSpace: 'nowrap',
                textAlign: 'center',
              }}>
                30-Day Returns
              </Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={0.5} sx={{ flex: 1, justifyContent: 'center' }}>
              <Security sx={{ color: '#d4af37', fontSize: { xs: '16px', sm: '20px' } }} />
              <Typography variant="caption" color="text.secondary" sx={{ 
                fontSize: { xs: '9px', sm: '12px' },
                whiteSpace: 'nowrap',
                textAlign: 'center',
              }}>
                Secure Checkout
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Product Reviews */}
      <ProductReviews
        productId={product._id}
        reviews={reviews}
        onReviewAdded={handleReviewAdded}
      />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <Box sx={{ mt: 8 }}>
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              mb: 3,
              position: 'relative',
              '&:after': {
                content: '""',
                position: 'absolute',
                bottom: -10,
                left: 0,
                width: 60,
                height: 3,
                bgcolor: '#d4af37',
              },
              fontSize: { xs: '22px', sm: '28px', md: '34px' },
            }}
          >
            You May Also Like
          </Typography>
          
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr 1fr',
                sm: '1fr 1fr 1fr',
                md: '1fr 1fr 1fr 1fr'
              },
              gap: { xs: 1.5, sm: 2, md: 3 },
              width: '110%',
            }}
          >
            {relatedProducts.map((related) => {
              const discountedPrice = related.price - (related.price * (related.discount || 0) / 100);
              const hasDiscount = related.discount > 0;
              const rating = related.rating || 0;
              const reviewCount = related.reviewCount || related.reviews?.length || 0;

              // Generate star rating based on actual rating
              const fullStars = Math.floor(rating);
              const halfStar = rating % 1 >= 0.5 ? 1 : 0;
              const emptyStars = 5 - fullStars - halfStar;
              const starString = '★'.repeat(fullStars) + (halfStar ? '½' : '') + '☆'.repeat(emptyStars);

              return (
                <Card
                  key={related._id}
                  sx={{
                    cursor: 'pointer',
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                      borderColor: '#d4af37',
                    },
                    overflow: 'hidden',
                    border: '1px solid #f0ece6',
                    display: 'flex',
                    flexDirection: 'column',
                    bgcolor: '#ffffff',
                    height: '100%',
                  }}
                  onClick={() => {
                    window.location.href = `/product/${related._id}`;
                  }}
                >
                  <Box sx={{ 
                    position: 'relative',
                    height: { xs: 180, sm: 200, md: 220 },
                    width: '100%',
                    overflow: 'hidden',
                    bgcolor: '#faf8f6',
                    flexShrink: 0,
                  }}>
                    <CardMedia
                      component="img"
                      image={related.images?.[0] || '/placeholder.jpg'}
                      alt={related.name}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                        '&:hover': { transform: 'scale(1.05)' },
                      }}
                    />
                    {hasDiscount && (
                      <Chip
                        label={`${related.discount}% OFF`}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 6,
                          left: 6,
                          bgcolor: '#C41E24',
                          color: 'white',
                          fontWeight: 700,
                          fontSize: { xs: '8px', sm: '10px' },
                          height: { xs: 18, sm: 22 },
                          '& .MuiChip-label': { 
                            px: { xs: 0.5, sm: 1 }, 
                            fontSize: { xs: '8px', sm: '10px' } 
                          },
                        }}
                      />
                    )}
                  </Box>

                  <CardContent sx={{ 
                    p: { xs: 1.2, sm: 2 },
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.3,
                  }}>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: '#b8a894',
                        textTransform: 'uppercase',
                        letterSpacing: '0.3px',
                        fontWeight: 600,
                        fontSize: { xs: '8px', sm: '11px' },
                      }}
                    >
                      {related.category || 'Jewelry'}
                    </Typography>

                    <Typography 
                      variant="subtitle1" 
                      sx={{ 
                        fontWeight: 600,
                        fontSize: { xs: '12px', sm: '15px', md: '16px' },
                        lineHeight: 1.2,
                        minHeight: { xs: '28px', sm: '40px' },
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        color: '#1a1a1a',
                      }}
                    >
                      {related.name}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.3 }}>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 700,
                          color: '#d4af37',
                          fontSize: { xs: '14px', sm: '18px', md: '20px' },
                        }}
                      >
                        ₹{discountedPrice.toFixed(0)}
                      </Typography>
                      {hasDiscount && (
                        <Typography 
                          variant="body2" 
                          sx={{ 
                            textDecoration: 'line-through',
                            color: '#aaa',
                            fontSize: { xs: '9px', sm: '13px' },
                          }}
                        >
                          ₹{related.price}
                        </Typography>
                      )}
                    </Box>

                    {/* Real Rating Display */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3, mt: 0.3 }}>
                      <Typography sx={{ 
                        color: '#ffb400', 
                        fontSize: { xs: '9px', sm: '13px', md: '14px' },
                        letterSpacing: 0.5,
                      }}>
                        {starString}
                      </Typography>
                      <Typography variant="caption" sx={{ 
                        color: '#aaa', 
                        fontSize: { xs: '7px', sm: '11px' } 
                      }}>
                        ({reviewCount})
                      </Typography>
                    </Box>

                    <Button
                      variant="contained"
                      fullWidth
                      size="small"
                      sx={{
                        mt: 1,
                        bgcolor: '#1a1a1a',
                        color: 'white',
                        fontWeight: 600,
                        fontSize: { xs: '9px', sm: '13px' },
                        py: { xs: 0.5, sm: 1.5 },
                        borderRadius: 2,
                        '&:hover': {
                          bgcolor: '#d4af37',
                          color: '#1a1a1a',
                        },
                        textTransform: 'none',
                        minHeight: { xs: 28, sm: 40 },
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = `/product/${related._id}`;
                      }}
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </Box>
        </Box>
      )}
      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{
            borderRadius: 2,
            fontWeight: 500,
            boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(0.8); }
            100% { opacity: 1; transform: scale(1); }
          }
          @media (max-width: 480px) {
          .product-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 6px !important;
          }
          .product-grid > div > div:first-child {
            height: 150px !important;
          }
        }
        `}
      </style>
    </Container>
  );
};

export default ProductDetailPage;
