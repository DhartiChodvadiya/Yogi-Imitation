// frontend/src/components/NewOrderPopup.js

import React, { useState, useEffect, useRef } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  IconButton,
  Slide,
  Paper,
  Divider,
} from '@mui/material';
import {
  Close,
  ShoppingBag,
  Person,
  AttachMoney,
  LocationOn,
  Receipt,
} from '@mui/icons-material';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const NewOrderPopup = ({ open, order, onClose, onViewOrder }) => {
  if (!order) return null;

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return 'Just now';
    }
  };

  return (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
          animation: 'popIn 0.5s ease',
          overflow: 'hidden'
        }
      }}
    >
      {/* Header with Gold Gradient */}
      <Box sx={{
        background: 'linear-gradient(135deg, #d4af37 0%, #f5d76e 50%, #d4af37 100%)',
        p: 3,
        textAlign: 'center',
        position: 'relative'
      }}>
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: '#1a1a1a',
            '&:hover': { bgcolor: 'rgba(0,0,0,0.1)' }
          }}
        >
          <Close />
        </IconButton>
        <Typography variant="h3" sx={{ fontSize: '48px', display: 'block' }}>
          🎉
        </Typography>
        <Typography variant="h5" sx={{
          fontWeight: 700,
          color: '#1a1a1a',
          fontFamily: "'Playfair Display', serif",
          mt: 1
        }}>
          New Order Received!
        </Typography>
        <Typography variant="body2" sx={{ color: '#1a1a1a', opacity: 0.8 }}>
          {formatDate(order.createdAt)}
        </Typography>
      </Box>

      <DialogContent sx={{ p: 3, bgcolor: '#faf8f6' }}>
        {/* Order Summary */}
        <Paper sx={{ p: 2, mb: 2, bgcolor: 'white', borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <Receipt sx={{ color: '#d4af37' }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              Order #{order.orderId?.slice(-8) || 'N/A'}
            </Typography>
            <Chip
              label="NEW"
              size="small"
              sx={{
                bgcolor: '#d4af37',
                color: '#1a1a1a',
                fontWeight: 700,
                fontSize: '10px',
                height: '20px'
              }}
            />
          </Box>

          <Divider sx={{ my: 1.5 }} />

          {/* Customer Info */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
            <Person sx={{ color: '#666', fontSize: 20 }} />
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {order.customerName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {order.customerEmail}
              </Typography>
            </Box>
          </Box>

          {/* Location */}
          {order.shippingAddress && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <LocationOn sx={{ color: '#666', fontSize: 20 }} />
              <Typography variant="body2" color="text.secondary">
                {order.shippingAddress}
              </Typography>
            </Box>
          )}

          {/* Payment Method */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
            <AttachMoney sx={{ color: '#666', fontSize: 20 }} />
            <Typography variant="body2" color="text.secondary">
              {order.paymentMethod?.toUpperCase() || 'COD'}
            </Typography>
          </Box>

          <Divider sx={{ my: 1.5 }} />

          {/* Products Preview */}
          <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
            Items ({order.items} total)
          </Typography>
          {order.products?.map((product, index) => (
            <Box key={index} sx={{
              display: 'flex',
              justifyContent: 'space-between',
              py: 0.5
            }}>
              <Typography variant="body2">
                {product.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ×{product.quantity}
              </Typography>
            </Box>
          ))}
          {order.items > 3 && (
            <Typography variant="caption" color="text.secondary">
              + {order.items - 3} more items
            </Typography>
          )}
        </Paper>

        {/* Total Amount */}
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          p: 2,
          bgcolor: '#1a1a1a',
          borderRadius: 2
        }}>
          <Typography variant="body2" sx={{ color: 'white', fontWeight: 500 }}>
            Total Amount
          </Typography>
          <Typography variant="h6" sx={{
            color: '#d4af37',
            fontWeight: 700,
            fontFamily: "'Playfair Display', serif"
          }}>
            ₹{order.totalAmount?.toFixed(2) || '0.00'}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2, bgcolor: '#faf8f6', gap: 1, flexWrap: 'wrap' }}>
        <Button
          onClick={onClose}
          sx={{
            color: '#666',
            '&:hover': { bgcolor: '#f0ebe5' }
          }}
        >
          Dismiss
        </Button>
        <Button
          variant="contained"
          onClick={() => {
            onClose();
            if (onViewOrder) onViewOrder(order.orderId);
          }}
          startIcon={<ShoppingBag />}
          sx={{
            bgcolor: '#d4af37',
            color: '#1a1a1a',
            '&:hover': { bgcolor: '#c4a030' },
            fontWeight: 600
          }}
        >
          View Order
        </Button>
      </DialogActions>

      <style>
        {`
          @keyframes popIn {
            0% { transform: scale(0.8) rotate(-5deg); opacity: 0; }
            100% { transform: scale(1) rotate(0deg); opacity: 1; }
          }
        `}
      </style>
    </Dialog>
  );
};

// ============================================================
// ✅ HOOK: useNewOrderPopup (Polling version - NO SOCKET.IO)
// ============================================================

export const useNewOrderPopup = () => {
  const [open, setOpen] = useState(false);
  const [order, setOrder] = useState(null);
  const [notificationSound, setNotificationSound] = useState(null);
  const lastCheckRef = useRef(new Date().toISOString());
  const popupQueueRef = useRef([]);
  const isShowingPopupRef = useRef(false);

  // Load notification sound
  useEffect(() => {
    try {
      const audio = new Audio('/notification.mp3');
      setNotificationSound(audio);
    } catch (e) {
      console.log('🔇 No notification sound found');
    }
  }, []);

  // ✅ Moved showNextPopup outside useEffect so it's accessible
  const showNextPopup = () => {
    if (isShowingPopupRef.current) {
      console.log('⏳ Popup already showing, queueing...');
      return;
    }

    if (popupQueueRef.current.length === 0) {
      return;
    }

    // Get next order from queue
    const nextOrder = popupQueueRef.current.shift();
    if (!nextOrder) return;

    isShowingPopupRef.current = true;
    setOrder(nextOrder);
    setOpen(true);

    // Play sound
    try {
      if (notificationSound) {
        notificationSound.play().catch(() => {});
      }
    } catch (e) {
      // Ignore audio errors
    }

    // Show browser notification
    try {
      if (Notification.permission === 'granted') {
        new Notification('New Order Received! 🎉', {
          body: `Order from ${nextOrder.customerName} - ₹${nextOrder.totalAmount}`,
          icon: '/logo.png'
        });
      }
    } catch (e) {
      // Ignore notification errors
    }
  };

  // Check for new orders periodically
  useEffect(() => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      console.log('No token found, skipping order check');
      return;
    }

    // Check if user is admin
    const user = JSON.parse(sessionStorage.getItem('user') || '{}');
    if (user.role !== 'admin') {
      console.log('👤 Not admin, skipping order check');
      return;
    }

    // Request notification permission
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }

    const checkNewOrders = async () => {
  try {
    const token = sessionStorage.getItem('token');
    if (!token) {
      console.log('No token for order check');
      return;
    }

    console.log('🔍 Checking for new orders...');
    
    const response = await fetch(
      `http://localhost:5000/api/orders/check-new?lastCheck=${encodeURIComponent(lastCheckRef.current)}`,
      {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    console.log('📡 Response status:', response.status);

    if (response.ok) {
      const data = await response.json();
      console.log('📦 New orders data:', data);
      
      if (data.count > 0) {
        console.log(`🆕 Found ${data.count} new order(s)!`);
        
        // Update last check time
        lastCheckRef.current = data.timestamp;

        // Add new orders to queue
        data.newOrders.forEach(newOrder => {
          popupQueueRef.current.push(newOrder);
        });

        // Show popup if not already showing
        showNextPopup();
      } else {
        // Update timestamp even if no new orders
        if (data.timestamp) {
          lastCheckRef.current = data.timestamp;
        }
      }
    } else {
      const errorText = await response.text();
      console.error('❌ Server error:', response.status, errorText);
    }
  } catch (error) {
    console.error('❌ Failed to check new orders:', error);
  }
};

    // Initial check
    checkNewOrders();

    // Poll every 5 seconds
    const interval = setInterval(checkNewOrders, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [notificationSound]);

  const closePopup = () => {
    setOpen(false);
    isShowingPopupRef.current = false;
    
    // Check if there are more orders in queue
    setTimeout(() => {
      if (popupQueueRef.current.length > 0) {
        showNextPopup();
      }
    }, 500);
  };

  const viewOrder = (orderId) => {
    // Navigate to order details
    window.location.href = `/admin/orders?view=${orderId}`;
  };

  return {
    open,
    order,
    closePopup,
    viewOrder,
    Popup: () => (
      <NewOrderPopup
        open={open}
        order={order}
        onClose={closePopup}
        onViewOrder={viewOrder}
      />
    )
  };
};

export default NewOrderPopup;