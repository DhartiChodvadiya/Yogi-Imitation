import React from 'react';
import { Box, Typography, Divider, Paper, Alert } from '@mui/material';

const OrderSummary = ({ cart, address, paymentMethod }) => {
  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Review Order
      </Typography>

      <Paper sx={{ p: 2, mb: 2, bgcolor: 'grey.50' }}>
        <Typography variant="subtitle1" gutterBottom>
          Shipping Address
        </Typography>
        <Typography variant="body2">
          {address.fullName}<br />
          {address.address}<br />
          {address.city}, {address.state} - {address.pincode}<br />
          Phone: {address.phone}
        </Typography>
      </Paper>

      <Divider sx={{ my: 2 }} />

      <Box>
        <Typography variant="subtitle1" gutterBottom>
          Order Items
        </Typography>
        {cart.items?.map((item) => (
          <Box
            key={item.productId}
            display="flex"
            justifyContent="space-between"
            sx={{ py: 1 }}
          >
            <Typography variant="body2">
              Product ({item.quantity} × ₹{item.price})
            </Typography>
            <Typography variant="body2">
              ₹{item.price * item.quantity}
            </Typography>
          </Box>
        ))}
        <Divider sx={{ my: 1 }} />
        <Box display="flex" justifyContent="space-between">
          <Typography variant="h6">Total</Typography>
          <Typography variant="h6" color="primary">₹{cart.total}</Typography>
        </Box>
      </Box>

      <Alert severity="info" sx={{ mt: 2 }}>
        Payment Method: {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}
      </Alert>
    </Box>
  );
};

export default OrderSummary;