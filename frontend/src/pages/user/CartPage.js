// frontend/src/pages/user/CartPage.js

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  IconButton,
  Stack,
  Divider,
  Grid,
  useMediaQuery,
  useTheme,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { Delete, Add, Remove, ShoppingCart, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // ✅ Calculate discounted total
  const calculateDiscountedTotal = (items) => {
    if (!items || items.length === 0) return 0;
    
    let total = 0;
    items.forEach(item => {
      const discount = item.discount || 0;
      const price = item.price || 0;
      const finalPrice = item.finalPrice || (price - (price * (discount / 100)));
      total += finalPrice * (item.quantity || 1);
    });
    return total;
  };

  const fetchCart = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setCart({ items: [], total: 0 });
        setLoading(false);
        return;
      }

      const response = await fetch('/api/cart', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCart(data);
      } else {
        setCart({ items: [], total: 0 });
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error);
      setCart({ items: [], total: 0 });
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    try {
      const token = sessionStorage.getItem('token');
      if (!token) return;

      const response = await fetch('/api/cart/update', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ productId, quantity })
      });

      if (response.ok) {
        await fetchCart();
        window.dispatchEvent(new Event('userUpdated'));
      }
    } catch (error) {
      console.error('Failed to update quantity:', error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) return;

      const response = await fetch(`/api/cart/remove/${productId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        await fetchCart();
        window.dispatchEvent(new Event('userUpdated'));
      }
    } catch (error) {
      console.error('Failed to remove from cart:', error);
    }
  };

  const clearCart = async () => {
    if (!window.confirm('Are you sure you want to clear your cart?')) return;

    try {
      const token = sessionStorage.getItem('token');
      if (!token) return;

      const response = await fetch('/api/cart/clear', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        await fetchCart();
        window.dispatchEvent(new Event('userUpdated'));
      }
    } catch (error) {
      console.error('Failed to clear cart:', error);
    }
  };

  const handleCheckout = () => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      alert('Please login to proceed to checkout!');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ✅ Calculate discounted total
  const discountedTotal = calculateDiscountedTotal(cart.items);
  const originalTotal = cart.total || 0;
  const discountAmount = originalTotal - discountedTotal;

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <Typography>Loading your cart...</Typography>
      </Box>
    );
  }

  if (!cart?.items?.length) {
    return (
      <center>
        <Box textAlign="center" sx={{ py: 12 }}>
          <ShoppingCart sx={{ fontSize: 80, color: '#e0d5c8', mb: 3 }} />
          <Typography variant="h5" gutterBottom sx={{ color: '#1a1a1a' }}>
            Your Cart is Empty
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Looks like you haven't added any products to your cart yet.
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/products')}
            sx={{
              background: '#1a1a1a',
              '&:hover': { background: '#d4af37', color: '#1a1a1a' },
              px: 5,
              py: 1.5,
              borderRadius: 30,
              fontWeight: 600,
            }}
          >
            Continue Shopping
          </Button>
        </Box>
      </center>
    );
  }

  return (
    <Box sx={{ 
      px: { xs: 1, sm: 2 }, 
      py: { xs: 2, sm: 4 }, 
      width: '100%',
      maxWidth: '100%',
    }}>
      <Typography
        variant="h5"
        sx={{
          fontWeight: 700,
          color: '#1a1a1a',
          mb: { xs: 2, sm: 3 },
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          fontSize: { xs: '1.25rem', sm: '1.5rem' },
        }}
      >
        Cart Items
        <Box
          component="span"
          sx={{
            bgcolor: '#f0ebe5',
            color: '#1a1a1a',
            borderRadius: '50%',
            width: { xs: 24, sm: 28 },
            height: { xs: 24, sm: 28 },
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: { xs: '12px', sm: '14px' },
            fontWeight: 600,
          }}
        >
          {cart.items.length}
        </Box>
      </Typography>

      {/* ✅ FULL WIDTH - EXPANDED */}
      <Grid container spacing={isMobile ? 2 : 5} sx={{ width: '100%', margin: 0 }}>
        {/* LEFT: Cart Items */}
        <Grid item xs={12} md={7.2} sx={{ 
          paddingLeft: '0 !important', 
          width: isMobile ? '100%' : '60%' 
        }}>
          {/* Table Header */}
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '30px 50px 0.7fr 20px 75px 25px' : '40px 70px 0.2fr 120px 150px 40px',
              gap: isMobile ? 0.5 : 2,
              px: isMobile ? 0.5 : 3,
              py: isMobile ? 1 : 2,
              bgcolor: '#f8f5f0',
              borderRadius: 1,
              mb: 2,
              fontWeight: 600,
              color: '#1a1a1a',
              fontSize: isMobile ? '8px' : '14px',
            }}
          >
            <Box sx={{ textAlign: 'center' }}>Remove</Box>
            <Box sx={{ textAlign: 'center' }}>Image</Box>
            <Box>Product</Box>
            <Box sx={{ textAlign: 'right' }}>Price</Box>
            <Box sx={{ textAlign: 'center' }}>Qty</Box>
            <Box sx={{ textAlign: 'right' }}>Total</Box>
          </Box>

          <Stack spacing={2}>
            {cart.items.map((item) => {
              // ✅ Calculate discount
              const discount = item.discount || 0;
              const originalPrice = item.price || 0;
              const finalPrice = item.finalPrice || (originalPrice - (originalPrice * (discount / 100)));
              const itemTotal = finalPrice * (item.quantity || 1);
              const originalTotal = originalPrice * (item.quantity || 1);
              const hasDiscount = discount > 0;

              return (
                <Paper
                  key={item.productId}
                  sx={{
                    p: isMobile ? 0.75 : 2.5,
                    borderRadius: 1,
                    border: '1px solid #f0ebe5',
                    boxShadow: 'none',
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '25px 40px 1.5fr 55px 50px 65px' : '40px 90px 1fr 120px 120px 120px',
                    gap: isMobile ? 0.5 : 2,
                    alignItems: 'center',
                  }}
                >
                  {/* Remove Button */}
                  <IconButton
                    onClick={() => removeFromCart(item.productId)}
                    size="small"
                    sx={{ 
                      color: '#ccc', 
                      '&:hover': { color: '#c62828' },
                      p: isMobile ? 0.2 : 1,
                    }}
                  >
                    <Delete sx={{ fontSize: isMobile ? 12 : 18 }} />
                  </IconButton>

                  {/* Product Image */}
                  <Box
                    sx={{
                      width: isMobile ? 35 : 80,
                      height: isMobile ? 35 : 80,
                      borderRadius: 1,
                      overflow: 'hidden',
                      bgcolor: '#f0ebe5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    ) : (
                      <span style={{ fontSize: isMobile ? 14 : 28 }}>📿</span>
                    )}
                  </Box>

                  {/* Product Name */}
                  <Box sx={{ minWidth: 0, overflow: 'hidden' }}>
                    <Typography 
                      variant="body1" 
                      fontWeight={600} 
                      color="#1a1a1a"
                      sx={{ 
                        fontSize: isMobile ? '0.65rem' : '1rem',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.name || 'Product'}
                    </Typography>
                    {!isMobile && (
                      <Typography variant="caption" color="text.secondary">
                        {item.category || ''}
                      </Typography>
                    )}
                    {isMobile && (
                      <Typography variant="caption" color="text.secondary" display="block" sx={{ fontSize: '0.5rem' }}>
                        {item.category || ''}
                      </Typography>
                    )}
                    {/* ✅ Show discount badge */}
                    {hasDiscount && (
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          color: '#4caf50', 
                          display: 'block', 
                          fontWeight: 600,
                          fontSize: isMobile ? '0.45rem' : '0.75rem',
                        }}
                      >
                        🎉 {discount}% OFF
                      </Typography>
                    )}
                  </Box>

                  {/* Price */}
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography 
                      variant="body1" 
                      fontWeight={500} 
                      color="#1a1a1a"
                      sx={{ fontSize: isMobile ? '0.6rem' : '1rem' }}
                    >
                      ₹{finalPrice.toFixed(2)}
                    </Typography>
                    {/* ✅ Show original price with strikethrough */}
                    {hasDiscount && (
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          color: '#999', 
                          textDecoration: 'line-through', 
                          display: 'block',
                          fontSize: isMobile ? '0.4rem' : '0.75rem',
                        }}
                      >
                        ₹{originalPrice.toFixed(2)}
                      </Typography>
                    )}
                  </Box>

                  {/* Quantity */}
                  <Box display="flex" alignItems="center" justifyContent="center">
                    <Stack direction="row" spacing={isMobile ? 0.2 : 1} alignItems="center">
                      <IconButton
                        size="small"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        sx={{ 
                          border: '1px solid #ddd', 
                          borderRadius: 1, 
                          width: isMobile ? 18 : 28, 
                          height: isMobile ? 18 : 28,
                          p: 0,
                        }}
                      >
                        <Remove sx={{ fontSize: isMobile ? 9 : 16 }} />
                      </IconButton>
                      <Typography sx={{ 
                        minWidth: isMobile ? 16 : 28, 
                        textAlign: 'center', 
                        fontWeight: 600, 
                        fontSize: isMobile ? '10px' : '16px' 
                      }}>
                        {item.quantity}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        sx={{ 
                          border: '1px solid #ddd', 
                          borderRadius: 1, 
                          width: isMobile ? 18 : 28, 
                          height: isMobile ? 18 : 28,
                          p: 0,
                        }}
                      >
                        <Add sx={{ fontSize: isMobile ? 9 : 16 }} />
                      </IconButton>
                    </Stack>
                  </Box>

                  {/* Total */}
                  <Typography 
                    variant="body1" 
                    fontWeight={700} 
                    color="#d4af37" 
                    textAlign="right"
                    sx={{ 
                      fontSize: isMobile ? '0.6rem' : '1rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    ₹{itemTotal.toFixed(2)}
                  </Typography>
                </Paper>
              );
            })}
          </Stack>

          <Box sx={{ 
            mt: 3, 
            display: 'flex', 
            gap: { xs: 1, sm: 2 }, 
            flexWrap: 'wrap',
            flexDirection: { xs: 'column', sm: 'row' },
          }}>
            <Button
              variant="outlined"
              onClick={clearCart}
              fullWidth={isMobile}
              sx={{
                color: '#c62828',
                borderColor: '#ffcdd2',
                borderRadius: 1,
                px: { xs: 2, sm: 4 },
                py: 1.5,
                textTransform: 'none',
                fontSize: '14px',
                '&:hover': { borderColor: '#c62828', bgcolor: '#ffebee' }
              }}
            >
              Clear Cart
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/products')}
              startIcon={<ArrowBack />}
              fullWidth={isMobile}
              sx={{
                color: '#1a1a1a',
                borderColor: '#ddd',
                borderRadius: 1,
                px: { xs: 2, sm: 4 },
                py: 1.5,
                textTransform: 'none',
                fontSize: '14px',
                '&:hover': { borderColor: '#d4af37', color: '#d4af37' }
              }}
            >
              Continue Shopping
            </Button>
          </Box>
        </Grid>

        {/* RIGHT: Order Summary */}
        <Grid item xs={12} md={4.8} sx={{ 
          paddingRight: '0 !important', 
          width: isMobile ? '100%' : '35%' 
        }}>
          <Paper sx={{
            p: isMobile ? 2 : 3.5,
            borderRadius: 1,
            boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
            bgcolor: '#faf8f6',
            height: '100%',
          }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 2, fontSize: { xs: '1.1rem', sm: '1.25rem' } }}>
              Order Summary
            </Typography>

            <Box>
              <Box display="flex" justifyContent="space-between" sx={{ py: 0.5 }}>
                <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap', fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>Subtotal</Typography>
                <Typography variant="body2" fontWeight={600} sx={{ whiteSpace: 'nowrap', fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>₹{discountedTotal.toFixed(2)}</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" sx={{ py: 0.5, borderTop: '1px solid #f0ebe5' }}>
                <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap', fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>Shipping</Typography>
                <Typography variant="body2" color="#4CAF50" fontWeight={600} sx={{ whiteSpace: 'nowrap', fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>Free</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" sx={{ py: 0.5, borderTop: '1px solid #f0ebe5' }}>
                <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap', fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>Tax</Typography>
                <Typography variant="body2" fontWeight={600} sx={{ whiteSpace: 'nowrap', fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>₹0</Typography>
              </Box>
              {discountAmount > 0 && (
                <Box display="flex" justifyContent="space-between" sx={{ py: 0.5, borderTop: '1px solid #f0ebe5' }}>
                  <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap', fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>Discount</Typography>
                  <Typography variant="body2" color="#c62828" fontWeight={600} sx={{ whiteSpace: 'nowrap', fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
                    -₹{discountAmount.toFixed(2)}
                  </Typography>
                </Box>
              )}
            </Box>

            <Divider sx={{ my: 0.5 }} />

            <Box display="flex" justifyContent="space-between" sx={{ mb: 1 }}>
              <Typography variant="h6" fontWeight={700} sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>Total</Typography>
              <Typography variant="h5" fontWeight={700} color="#d4af37" sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem' } }}>
                ₹{discountedTotal.toFixed(2)}
              </Typography>
            </Box>

            <Button
              variant="contained"
              fullWidth
              onClick={handleCheckout}
              sx={{
                background: '#1a1a1a',
                color: 'white',
                '&:hover': { background: '#c4a030', color: '#1a1a1a' },
                py: { xs: 1.5, sm: 1.5 },
                borderRadius: 1,
                fontSize: { xs: '14px', sm: '16px' },
                fontWeight: 600,
                textTransform: 'none',
                mb: 1.5,
              }}
            >
              Proceed to Checkout
            </Button>

            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 0, fontSize: { xs: '0.65rem', sm: '0.75rem' } }}>
              Your payment is secure and encrypted
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CartPage;