import React from 'react';
import { Box, Typography, Button, Paper, Divider } from '@mui/material';

const CartSummary = ({ total, onCheckout, onClear, isAuthenticated }) => {
  return (
    <Paper sx={{ p: 3, mt: 3 }}>
      <Typography variant="h6" gutterBottom>
        Order Summary
      </Typography>
      <Divider sx={{ my: 2 }} />
      <Box display="flex" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography variant="body1">Subtotal</Typography>
        <Typography variant="body1">₹{total}</Typography>
      </Box>
      <Box display="flex" justifyContent="space-between" sx={{ mb: 2 }}>
        <Typography variant="body1">Shipping</Typography>
        <Typography variant="body1" color="success.main">FREE</Typography>
      </Box>
      <Divider sx={{ my: 2 }} />
      <Box display="flex" justifyContent="space-between" sx={{ mb: 3 }}>
        <Typography variant="h6">Total</Typography>
        <Typography variant="h6" color="primary">₹{total}</Typography>
      </Box>
      <Button
        fullWidth
        variant="contained"
        size="large"
        onClick={onCheckout}
      >
        {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
      </Button>
      <Button
        fullWidth
        variant="outlined"
        color="error"
        size="small"
        onClick={onClear}
        sx={{ mt: 1 }}
      >
        Clear Cart
      </Button>
    </Paper>
  );
};

export default CartSummary;