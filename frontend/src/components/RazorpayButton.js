import React, { useState } from 'react';
import { Button, CircularProgress, Box, Alert, Typography } from '@mui/material';
import { createPaymentOrder, verifyPayment } from '../services/payment';

const RazorpayButton = ({ 
  amount, 
  items, 
  shippingAddress, 
  onSuccess, 
  onFailure,
  buttonText = 'Complete Order',
  disabled = false,
  buttonStyle = {},
  fullWidth = false,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePayment = async () => {
    setLoading(true);
    setError('');

    try {
      const orderData = await createPaymentOrder(amount, items, shippingAddress);

      const options = {
  key: orderData.key,
  amount: orderData.amount * 100,
  currency: orderData.currency,
  name: 'Yogi Imitation',
  description: `Order ${orderData.razorpay_order_id}`,
  order_id: orderData.razorpay_order_id,
  prefill: {
    name: shippingAddress.fullName || '',
    email: shippingAddress.email || '',
    contact: shippingAddress.phone || '',
  },
  theme: {
    color: '#d4af37',
  },
  modal: {
    ondismiss: () => {
      setLoading(false);
      if (onFailure) {
        onFailure('Payment cancelled by user');
      }
    },
  },
  // ADD THIS - Custom CSS to ensure modal shows fully on mobile
  custom_css: `
    @media (max-width: 600px) {
      .razorpay-checkout-modal {
        max-height: 100vh !important;
        height: 100vh !important;
        overflow-y: auto !important;
      }
      .razorpay-checkout-container {
        padding-bottom: 80px !important;
        min-height: 100vh !important;
      }
      .razorpay-payment-button {
        display: block !important;
        margin: 20px auto !important;
        position: relative !important;
        bottom: 0 !important;
      }
      .razorpay-checkout-footer {
        display: block !important;
        padding: 20px !important;
        position: sticky !important;
        bottom: 0 !important;
        background: white !important;
      }
    }
  `,
  handler: async (response) => {
    try {
      await verifyPayment(
        response.razorpay_order_id,
        response.razorpay_payment_id,
        response.razorpay_signature
      );
      
      setLoading(false);
      if (onSuccess) {
        onSuccess({
          razorpay_order_id: response.razorpay_order_id,
          razorpay_payment_id: response.razorpay_payment_id
        });
      }
    } catch (error) {
      console.error('Payment verification failed:', error);
      setError('Payment verification failed. Please contact support.');
      setLoading(false);
      if (onFailure) {
        onFailure(error.message);
      }
    }
  },
};

      const razorpay = new window.Razorpay(options);
      razorpay.open();

    } catch (error) {
      console.error('Failed to create payment order:', error);
      setError(error.message || 'Failed to initialize payment. Please try again.');
      setLoading(false);
      if (onFailure) {
        onFailure(error.message);
      }
    }
  };

  return (
    <Box sx={{ flex: 2 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      
      <Button
        fullWidth={fullWidth}
        variant="contained"
        onClick={handlePayment}
        disabled={loading || disabled}
        sx={{
          background: '#1a1a1a',
          color: 'white',
          py: 1.5,
          borderRadius: 2,
          '&:hover': {
            background: '#d4af37',
            color: '#1a1a1a',
          },
          '&:disabled': {
            background: '#ccc',
            color: '#666',
          },
          ...buttonStyle
        }}
      >
        {loading ? (
          <CircularProgress size={24} color="inherit" />
        ) : (
          buttonText
        )}
      </Button>
    </Box>
  );
};

export default RazorpayButton;