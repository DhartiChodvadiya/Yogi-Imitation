// frontend/src/pages/user/OrderHistoryPage.js

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Chip,
  Button,
  CircularProgress,
  Card,
  CardContent,
  Divider,
  Dialog,
  DialogContent,
  IconButton,
  DialogActions,
  DialogTitle,
  Tooltip,
} from '@mui/material';
import {
  ShoppingBag,
  LocalShipping,
  CheckCircle,
  Cancel,
  Inventory,
  HourglassEmpty,
  Close,
  Delete,
  Autorenew,
  ThumbUp,
  ThumbDown,
  Pending,
} from '@mui/icons-material';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  // ✅ State for remove dialog (UI only)
  const [removeDialogOpen, setRemoveDialogOpen] = useState(false);
  const [orderToRemove, setOrderToRemove] = useState(null);

  // ✅ State for hidden orders - Load from localStorage on page load
  const [hiddenOrders, setHiddenOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('user_hidden_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    fetchOrders();
    fetchReturns();
  }, []);

  // ✅ Save hidden orders to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('user_hidden_orders', JSON.stringify(hiddenOrders));
    } catch (error) {
      console.error('Failed to save hidden orders:', error);
    }
  }, [hiddenOrders]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('token');

      if (!token) {
        setLoading(false);
        return;
      }

      const response = await fetch('/api/orders', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        console.log('📦 User orders fetched:', data);
        setOrders(data);
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Failed to fetch orders');
      }
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch user's returns
  const fetchReturns = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) return;

      const response = await fetch('/api/returns/user', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setReturns(data.returns || []);
      }
    } catch (error) {
      console.error('Failed to fetch returns:', error);
    }
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
    setImageDialogOpen(true);
  };

  const handleCloseImage = () => {
    setImageDialogOpen(false);
    setSelectedImage(null);
  };

  const handleCancelClick = (orderId) => {
    setSelectedOrderId(orderId);
    setCancelDialogOpen(true);
  };

  const handleCancelConfirm = async () => {
    if (!selectedOrderId) return;

    setCancelling(true);
    try {
      const token = sessionStorage.getItem('token');

      console.log('🔄 Cancelling order:', selectedOrderId);

      const response = await fetch(`/api/orders/cancel/${selectedOrderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      console.log('📊 Response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Cancel response:', data);
        await fetchOrders();
        alert('Order cancelled successfully!');
      } else {
        let errorMessage = 'Failed to cancel order';
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
        } catch (e) {
          console.error('Response not JSON:', e);
        }
        console.error('❌ Cancel error:', errorMessage);
        alert(errorMessage);
      }
    } catch (error) {
      console.error('❌ Failed to cancel order:', error);
      alert('Failed to cancel order. Please try again.');
    } finally {
      setCancelling(false);
      setCancelDialogOpen(false);
      setSelectedOrderId(null);
    }
  };

  const handleCancelClose = () => {
    setCancelDialogOpen(false);
    setSelectedOrderId(null);
  };

  // ✅ ADD THIS - UI-ONLY REMOVE FUNCTION (NO DATABASE DELETE)
  const handleRemoveClick = (orderId) => {
    setOrderToRemove(orderId);
    setRemoveDialogOpen(true);
  };

  const handleRemoveConfirm = () => {
    if (!orderToRemove) return;
    
    // ✅ Just add to hidden orders list (UI only - stays in database)
    setHiddenOrders([...hiddenOrders, orderToRemove]);
    
    // Close dialog
    setRemoveDialogOpen(false);
    setOrderToRemove(null);
  };

  const handleRemoveClose = () => {
    setRemoveDialogOpen(false);
    setOrderToRemove(null);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return '#ffffff';
      case 'processing': return '#ffffff';
      case 'shipped': return '#ffffff';
      case 'delivered': return '#ffffff';
      case 'cancelled': return '#ffffff';
      default: return '#ffffff';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return <HourglassEmpty sx={{ fontSize: 18, color: '#ffffff' }} />;
      case 'processing':
        return <Inventory sx={{ fontSize: 18, color: '#ffffff' }} />;
      case 'shipped':
        return <LocalShipping sx={{ fontSize: 18, color: '#ffffff' }} />;
      case 'delivered':
        return <CheckCircle sx={{ fontSize: 18, color: '#ffffff' }} />;
      case 'cancelled':
        return <Cancel sx={{ fontSize: 18, color: '#ffffff' }} />;
      default:
        return <ShoppingBag sx={{ fontSize: 18, color: '#ffffff' }} />;
    }
  };

  // ✅ Get return status for a product
  const getProductReturnStatus = (orderId, productId) => {
    const returnItem = returns.find(
      r => r.orderId === orderId && r.productId === productId
    );
    return returnItem || null;
  };

  // ✅ Get return status chip
  const getReturnStatusChip = (returnStatus) => {
    if (!returnStatus) return null;
    
    const status = returnStatus.status?.toLowerCase() || '';
    const configs = {
      'pending': { label: 'Return Pending', color: '#ff9800', icon: <Pending sx={{ fontSize: 14 }} /> },
      'approved': { label: 'Return Approved', color: '#4caf50', icon: <ThumbUp sx={{ fontSize: 14 }} /> },
      'rejected': { label: 'Return Rejected', color: '#f44336', icon: <ThumbDown sx={{ fontSize: 14 }} /> },
      'completed': { label: 'Return Completed', color: '#2196f3', icon: <CheckCircle sx={{ fontSize: 14 }} /> },
    };
    
    const config = configs[status] || configs['pending'];
    return (
      <Chip
        icon={config.icon}
        label={config.label}
        size="small"
        sx={{
          bgcolor: config.color,
          color: 'white',
          fontWeight: 500,
          fontSize: '10px',
          height: 20,
          '& .MuiChip-icon': { color: 'white' },
        }}
      />
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      let date;
      if (typeof dateString === 'object' && dateString.$date) {
        date = new Date(dateString.$date);
      } else if (typeof dateString === 'string' || typeof dateString === 'object') {
        date = new Date(dateString);
      } else {
        return '-';
      }

      if (isNaN(date.getTime())) {
        console.warn('Invalid date:', dateString);
        return '-';
      }

      return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (error) {
      console.error('Date parsing error:', error);
      return '-';
    }
  };

  const getOrderStatus = (order) => {
    return order.status || order.orderStatus || 'pending';
  };

  const canCancelOrder = (order) => {
    const status = getOrderStatus(order);
    return status.toLowerCase() !== 'delivered' &&
      status.toLowerCase() !== 'cancelled';
  };

  // ✅ Check if return is allowed (within 7 days of order creation)
  const isReturnAllowed = (order) => {
    if (!order.createdAt) return false;
    
    try {
      let orderDate;
      if (typeof order.createdAt === 'object' && order.createdAt.$date) {
        orderDate = new Date(order.createdAt.$date);
      } else {
        orderDate = new Date(order.createdAt);
      }
      
      if (isNaN(orderDate.getTime())) return false;
      
      const now = new Date();
      const diffTime = now - orderDate;
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      
      return diffDays <= 7;
    } catch (error) {
      console.error('Error checking return eligibility:', error);
      return false;
    }
  };

  // ✅ Get days remaining for return
  const getDaysRemaining = (order) => {
    if (!order.createdAt) return 0;
    
    try {
      let orderDate;
      if (typeof order.createdAt === 'object' && order.createdAt.$date) {
        orderDate = new Date(order.createdAt.$date);
      } else {
        orderDate = new Date(order.createdAt);
      }
      
      if (isNaN(orderDate.getTime())) return 0;
      
      const now = new Date();
      const diffTime = now - orderDate;
      const diffDays = diffTime / (1000 * 60 * 60 * 24);
      
      return Math.max(0, Math.floor(7 - diffDays));
    } catch (error) {
      return 0;
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress sx={{ color: '#d4af37' }} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography color="error">{error}</Typography>
        <Button
          variant="contained"
          onClick={fetchOrders}
          sx={{ mt: 2, bgcolor: '#d4af37', '&:hover': { bgcolor: '#c4a030' } }}
        >
          Try Again
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: '#1a1a1a',
            fontFamily: "'Playfair Display', serif",
            mb: 1
          }}
        >
          My Order History
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Track and manage your orders here
        </Typography>
      </Box>

      {orders.length === 0 ? (
        <Paper sx={{
          p: { xs: 5, sm: 7, md: 9 },
          textAlign: 'center',
          borderRadius: 3,
          background: '#ffffff',
          border: '1px solid #e8e0d8',
          position: 'relative',
        }}>
          <Box sx={{
            width: '60px',
            height: '2px',
            background: '#d4af37',
            margin: '0 auto 30px',
          }} />

          <Typography 
            variant="h3" 
            sx={{ 
              fontFamily: "'Playfair Display', serif",
              color: '#1a1a1a',
              mb: 2,
              fontWeight: 700,
              fontSize: { xs: '28px', sm: '36px', md: '42px' },
              letterSpacing: '-0.5px',
            }}
          >
            No Orders Yet
          </Typography>
          
          <Typography 
            variant="body1" 
            color="text.secondary" 
            sx={{ 
              maxWidth: '420px', 
              margin: '0 auto', 
              mb: 4, 
              lineHeight: 1.8,
              fontSize: { xs: '15px', sm: '16px' },
            }}
          >
            You haven't placed any orders with us yet. Browse our collection and discover something special.
          </Typography>

          <Box sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 3,
            mb: 4,
            maxWidth: '400px',
            margin: '0 auto 30px',
          }}>
            <Box sx={{ flex: 1, height: '1px', background: '#e8e0d8' }} />
            <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '11px' }}>
              Start Shopping
            </Typography>
            <Box sx={{ flex: 1, height: '1px', background: '#e8e0d8' }} />
          </Box>

          <Box sx={{
            display: 'flex',
            gap: 2,
            flexWrap: 'wrap',
            justifyContent: 'center',
            mb: 4,
          }}>
            {['Necklaces', 'Earrings', 'Bangles', 'Rings', 'Bridal Sets'].map((category) => (
              <Link 
                key={category} 
                to={`/products?category=${encodeURIComponent(category)}`}
                style={{ textDecoration: 'none' }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    px: 3,
                    py: 1.2,
                    borderRadius: 2,
                    border: '1px solid #e8e0d8',
                    background: '#ffffff',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      borderColor: '#d4af37',
                      background: '#faf8f6',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
                    }
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a', fontSize: '13px' }}>
                    {category}
                  </Typography>
                </Paper>
              </Link>
            ))}
          </Box>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/products">
              <Button
                variant="contained"
                size="large"
                sx={{
                  bgcolor: '#1a1a1a',
                  color: 'white',
                  px: 5,
                  py: 1.2,
                  borderRadius: 2,
                  fontSize: '14px',
                  fontWeight: 600,
                  textTransform: 'none',
                  transition: 'all 0.3s ease',
                  minWidth: '180px',
                  '&:hover': {
                    bgcolor: '#d4af37',
                    color: '#1a1a1a',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 24px rgba(212,175,55,0.25)',
                  }
                }}
              >
                Browse Collection
              </Button>
            </Link>
            
            <Link to="/">
              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: '#1a1a1a',
                  color: '#1a1a1a',
                  px: 5,
                  py: 1.2,
                  borderRadius: 2,
                  fontSize: '14px',
                  fontWeight: 500,
                  textTransform: 'none',
                  transition: 'all 0.3s ease',
                  minWidth: '180px',
                  '&:hover': {
                    borderColor: '#d4af37',
                    color: '#d4af37',
                    background: 'rgba(212,175,55,0.04)',
                    transform: 'translateY(-2px)',
                  }
                }}
              >
                Return to Home
              </Button>
            </Link>
          </Box>

          <Box sx={{ 
            mt: 4, 
            pt: 3,
            borderTop: '1px solid #f0ebe5',
            maxWidth: '400px',
            margin: '30px auto 0',
          }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '12px', letterSpacing: '0.3px' }}>
              Need help finding something? Contact our support team.
            </Typography>
          </Box>
        </Paper>
      ) : (
        <Box sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 3,
          '& > *': {
            flex: '1 1 calc(33.333% - 24px)',
            minWidth: '280px',
            maxWidth: 'calc(33.333% - 24px)',
            '@media (max-width: 900px)': {
              flex: '1 1 calc(50% - 24px)',
              maxWidth: 'calc(50% - 24px)',
            },
            '@media (max-width: 600px)': {
              flex: '1 1 100%',
              maxWidth: '100%',
            }
          }
        }}>
          {orders.map((order) => {
            const status = getOrderStatus(order);
            const statusColor = getStatusColor(status);
            const statusIcon = getStatusIcon(status);
            const firstItem = order.items?.[0];
            const canCancel = canCancelOrder(order);
            const isCancelled = status.toLowerCase() === 'cancelled';
            const isDelivered = status.toLowerCase() === 'delivered';
            
            // ✅ Check if return is allowed (within 7 days)
            const canReturn = isDelivered && isReturnAllowed(order);
            const daysRemaining = getDaysRemaining(order);
            const isReturnExpired = isDelivered && !isReturnAllowed(order);

            // ✅ ADD THIS - Check if order is hidden
            const isHidden = hiddenOrders.includes(order._id);

            // ✅ MODIFIED - Skip rendering if hidden
            if (isHidden) return null;

            return (
              <Card key={order._id} sx={{
                borderRadius: 2,
                boxShadow: '0 1px 8px rgba(0,0,0,0.06)',
                transition: 'transform 0.2s',
                display: 'flex',
                flexDirection: 'column',
                border: isCancelled ? '2px solid #f0ebe5' : '1px solid #f0ebe5',
                overflow: 'hidden',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
                }
              }}>
                {/* Product Image at top */}
                <Box
                  sx={{
                    height: '300px',
                    bgcolor: isCancelled ? '#ffebee' : '#f8f5f0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: firstItem?.image ? 'pointer' : 'default',
                  }}
                  onClick={() => firstItem?.image && handleImageClick(firstItem.image)}
                >
                  {firstItem?.image ? (
                    <img
                      src={firstItem.image}
                      alt={firstItem.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        opacity: isCancelled ? 0.4 : 1
                      }}
                    />
                  ) : (
                    <Box sx={{
                      fontSize: '48px',
                      color: isCancelled ? '#f44336' : '#ccc'
                    }}>
                      💍
                    </Box>
                  )}

                  {/* Status Badge on Image */}
                  <Box sx={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    bgcolor: isCancelled ? '#f44336' : '#1a1a1a',
                    px: 1.2,
                    py: 0.5,
                    borderRadius: 1.5,
                    boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
                    border: isCancelled ? '2px solid #f44336' : '1px solid #1a1a1a',
                  }}>
                    {statusIcon}
                    <Typography variant="caption" sx={{
                      fontWeight: 600,
                      textTransform: 'capitalize',
                      fontSize: '11px',
                      color: '#ffffff'
                    }}>
                      {status}
                    </Typography>
                  </Box>
                </Box>

                <CardContent sx={{ p: 2.5 }}>
                  {/* Order Header */}
                  <Box sx={{ mb: 0.5 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                      Order #{order._id?.slice(-8) || 'N/A'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {formatDate(order.createdAt)}
                    </Typography>
                    {/* ✅ Show return expired message */}
                    {isReturnExpired && (
                      <Typography variant="caption" sx={{ 
                        display: 'block', 
                        color: '#d32f2f',
                        fontWeight: 600,
                        fontSize: '11px',
                        mt: 0.5,
                      }}>
                        ⏰ Return period expired (7 days window closed)
                      </Typography>
                    )}
                    {canReturn && daysRemaining > 0 && (
                      <Typography variant="caption" sx={{ 
                        display: 'block', 
                        color: '#2e7d32',
                        fontWeight: 500,
                        fontSize: '11px',
                        mt: 0.5,
                      }}>
                        ⏳ if you want {daysRemaining} day{daysRemaining > 1 ? 's' : ''} left to return this product
                      </Typography>
                    )}
                  </Box>

                  <Divider sx={{ mb: 1.5 }} />

                  {/* Product Details with Discount and Return Status */}
                  <Box sx={{ mb: 1.5 }}>
                    {order.items?.map((item, index) => {
                      const discount = item.discount || 0;
                      const originalPrice = item.price || 0;
                      const finalPrice = item.finalPrice || (originalPrice - (originalPrice * (discount / 100)));
                      const hasDiscount = discount > 0;
                      const itemTotal = finalPrice * (item.quantity || 1);
                      
                      // ✅ Get return status for this product
                      const productId = item.productId || item._id;
                      const returnStatus = getProductReturnStatus(order._id, productId);

                      return (
                        <Box key={index}>
                          <Box
                            sx={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              py: 0.5
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="body2" sx={{ color: isCancelled ? '#999' : '#1a1a1a' }}>
                                {item.name || 'Product'} × {item.quantity || 1}
                              </Typography>
                              {/* ✅ Return Status Chip - shown only for delivered orders */}
                              {isDelivered && returnStatus && (
                                <Tooltip title={`Return Status: ${returnStatus.status}`}>
                                  <Box sx={{ display: 'inline-block' }}>
                                    {getReturnStatusChip(returnStatus)}
                                  </Box>
                                </Tooltip>
                              )}
                              {/* ✅ Show expired label for individual products when return is expired */}
                              {isReturnExpired && !returnStatus && (
                                <Chip
                                  label="Return Expired"
                                  size="small"
                                  sx={{
                                    bgcolor: '#ffebee',
                                    color: '#d32f2f',
                                    fontWeight: 500,
                                    fontSize: '9px',
                                    height: 18,
                                  }}
                                />
                              )}
                            </Box>
                            <Box sx={{ textAlign: 'right' }}>
                              <Typography variant="body2" sx={{ fontWeight: 600, color: isCancelled ? '#999' : '#1a1a1a' }}>
                                ₹{itemTotal.toFixed(2)}
                              </Typography>
                              {hasDiscount && !isCancelled && (
                                <Typography variant="caption" sx={{ color: '#999', textDecoration: 'line-through', display: 'block' }}>
                                  ₹{(originalPrice * (item.quantity || 1)).toFixed(2)}
                                </Typography>
                              )}
                            </Box>
                          </Box>
                          {/* ✅ Show return status message for delivered orders */}
                          {isDelivered && returnStatus && (
                            <Typography variant="caption" sx={{ 
                              color: returnStatus.status === 'approved' ? '#2e7d32' : 
                                     returnStatus.status === 'rejected' ? '#c62828' :
                                     returnStatus.status === 'completed' ? '#1565c0' : '#e65100',
                              display: 'block',
                              ml: 1,
                              mt: -0.5,
                              mb: 0.5,
                              fontSize: '11px',
                            }}>
                              {returnStatus.status === 'pending' && 'Return request pending review'}
                              {returnStatus.status === 'approved' && 'Return approved - Refund processing'}
                              {returnStatus.status === 'rejected' && 'Return request rejected'}
                              {returnStatus.status === 'completed' && 'Return completed - Refund sent'}
                            </Typography>
                          )}
                        </Box>
                      );
                    })}
                  </Box>

                  <Divider sx={{ mb: 1.5 }} />

                  {/* Payment and Total */}
                  <Box sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 1.5
                  }}>
                    <Typography variant="caption" color={isCancelled ? '#999' : 'text.secondary'}>
                      Payment: {order.paymentMethod || 'N/A'}
                    </Typography>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, color: isCancelled ? '#999' : '#1a1a1a' }}>
                      ₹{order.totalAmount || 0}
                    </Typography>
                  </Box>

                  {/* ✅ View Details, Cancel Order, Return and Remove Buttons */}
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Link to={`/order/${order._id}`} style={{ textDecoration: 'none', flex: 1 }}>
                      <Button
                        fullWidth
                        size="small"
                        variant="outlined"
                        sx={{
                          color: isCancelled ? '#999' : '#1a1a1a',
                          borderColor: isCancelled ? '#ccc' : '#1a1a1a',
                          borderRadius: 1.5,
                          py: 0.75,
                          fontSize: '12px',
                          fontWeight: 500,
                          textTransform: 'none',
                          '&:hover': {
                            bgcolor: 'rgba(0,0,0,0.04)',
                            borderColor: isCancelled ? '#ccc' : '#1a1a1a'
                          }
                        }}
                      >
                        View Details
                      </Button>
                    </Link>

                    {/* ✅ Cancel Order Button - Only show if order can be cancelled */}
                    {canCancel && (
                      <Button
                        fullWidth
                        size="small"
                        variant="outlined"
                        onClick={() => handleCancelClick(order._id)}
                        sx={{
                          color: '#d32f2f',
                          borderColor: '#d32f2f',
                          borderRadius: 1.5,
                          py: 0.75,
                          fontSize: '12px',
                          fontWeight: 500,
                          textTransform: 'none',
                          flex: 1,
                          '&:hover': {
                            bgcolor: 'rgba(211,47,47,0.04)',
                            borderColor: '#d32f2f'
                          }
                        }}
                      >
                        Cancel Order
                      </Button>
                    )}

                    {/* ✅ Return Product Button - Only show for delivered orders within 7 days */}
                    {canReturn && (
                      <Link 
                        to={`/return-product?orderId=${order._id}`} 
                        style={{ textDecoration: 'none', flex: 1 }}
                      >
                        <Button
                          fullWidth
                          size="small"
                          variant="outlined"
                          sx={{
                            color: '#d4af37',
                            borderColor: '#d4af37',
                            borderRadius: 1.5,
                            py: 0.75,
                            fontSize: '12px',
                            fontWeight: 500,
                            textTransform: 'none',
                            flex: 1,
                            '&:hover': {
                              bgcolor: 'rgba(212,175,55,0.08)',
                              borderColor: '#c4a030',
                            }
                          }}
                        >
                          Return Product
                        </Button>
                      </Link>
                    )}

                    {/* ✅ REMOVE BUTTON - Only for cancelled orders */}
                    {isCancelled && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveClick(order._id)}
                        sx={{
                          color: '#d32f2f',
                          border: '1px solid #d32f2f',
                          borderRadius: 1.5,
                          p: 0.75,
                          '&:hover': {
                            bgcolor: 'rgba(211,47,47,0.08)',
                            borderColor: '#b71c1c'
                          }
                        }}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    )}
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      )}

      {/* Image Preview Dialog */}
      <Dialog
        open={imageDialogOpen}
        onClose={handleCloseImage}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: 'rgba(0,0,0,0.9)',
            boxShadow: 'none',
            maxHeight: '90vh',
          }
        }}
      >
        <IconButton
          onClick={handleCloseImage}
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            color: 'white',
            zIndex: 10,
            bgcolor: 'rgba(0,0,0,0.5)',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' }
          }}
        >
          <Close />
        </IconButton>
        <DialogContent sx={{ p: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Product preview"
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '85vh',
                objectFit: 'contain'
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Cancel Order Confirmation Dialog */}
      <Dialog
        open={cancelDialogOpen}
        onClose={handleCancelClose}
      >
        <DialogTitle sx={{ fontWeight: 600 }}>
          Cancel Order
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to cancel this order? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2, pt: 0 }}>
          <Button
            onClick={handleCancelClose}
            sx={{ color: '#666' }}
          >
            No, Keep Order
          </Button>
          <Button
            onClick={handleCancelConfirm}
            disabled={cancelling}
            variant="contained"
            sx={{
              bgcolor: '#d32f2f',
              '&:hover': { bgcolor: '#b71c1c' }
            }}
          >
            {cancelling ? 'Cancelling...' : 'Yes, Cancel Order'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ REMOVE CONFIRMATION DIALOG - UI ONLY REMOVAL */}
      <Dialog
        open={removeDialogOpen}
        onClose={handleRemoveClose}
      >
        <DialogTitle sx={{ fontWeight: 700, color: '#d32f2f' }}>
          Remove Order
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Do you want to remove this order from your history?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            This will only hide it from your view. The order will remain in our records.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={handleRemoveClose}
            sx={{ color: '#666' }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleRemoveConfirm}
            variant="contained"
            sx={{
              bgcolor: '#d32f2f',
              '&:hover': { bgcolor: '#b71c1c' }
            }}
          >
            Remove
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OrderHistoryPage;