// frontend/src/pages/user/CheckoutPage.js

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  Divider,
  CircularProgress,
  Alert,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Snackbar,
  Card,
  CardContent,
  IconButton,
  InputAdornment,
  Stepper,
  Step,
  StepLabel,
  Container,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  ArrowBack,
  Person,
  Email,
  Phone,
  Home,
  LocationCity,
  Public,
  PinDrop,
} from '@mui/icons-material';
import RazorpayButton from '../../components/RazorpayButton';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [step, setStep] = useState(1);
  const [sameAsBilling, setSameAsBilling] = useState(true);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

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

  useEffect(() => {
    fetchCart();
    const user = JSON.parse(sessionStorage.getItem('user') || 'null');
    if (user) {
      setFormData(prev => ({
        ...prev,
        firstName: user.fullName?.split(' ')[0] || '',
        lastName: user.fullName?.split(' ').slice(1).join(' ') || '',
        email: user.email || '',
        contact: user.phone || '',
      }));
    }
  }, []);

  const fetchCart = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await fetch('/api/cart', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        setCart(data);
      } else if (response.status === 401) {
        navigate('/login');
      }
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const requiredFields = ['firstName', 'lastName', 'email', 'contact', 'address', 'city', 'state', 'pincode'];
    for (let field of requiredFields) {
      if (!formData[field]) {
        setError(`Please fill in ${field.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!validateForm()) return;
      setStep(2);
      setError('');
    } else if (step === 2) {
      setStep(3);
      setError('');
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else if (step === 3) {
      setStep(2);
    }
    setError('');
  };

  const handleCODOrder = async () => {
    setLoading(true);
    try {
      const token = sessionStorage.getItem('token');
      const shippingAddress = {
        fullName: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        phone: formData.contact,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      };

      const response = await fetch('/api/orders/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          shippingAddress: shippingAddress,
          paymentMethod: 'cod',
        })
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Order placed:', data);
        setSuccessMessage('Order placed successfully! Check your email for receipt.');
        setStep(4);
        setTimeout(() => {
          navigate('/orders');
        }, 3000);
      } else {
        const errorData = await response.json();
        console.error('❌ Order error:', errorData);
        setError(errorData.error || 'Failed to place order');
      }
    } catch (error) {
      console.error('Failed to place COD order:', error);
      setError('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = (paymentData) => {
    setSuccessMessage('Payment successful! Your order has been placed.Check your email for receipt.');
    setStep(4);
    setTimeout(() => {
      navigate('/orders');
    }, 3000);
  };

  const handlePaymentFailure = (error) => {
    setError(error || 'Payment failed. Please try again.');
  };

  const discountedTotal = calculateDiscountedTotal(cart.items);
  const originalTotal = cart.total || 0;

  const shippingAddress = {
    fullName: `${formData.firstName} ${formData.lastName}`,
    email: formData.email,
    phone: formData.contact,
    address: formData.address,
    city: formData.city,
    state: formData.state,
    pincode: formData.pincode,
  };

  const steps = ['Shipping Info', 'Review Order', 'Payment'];
  const activeStep = step - 1;

  return (
    <Container maxWidth={false} sx={{ py: { xs: 2, sm: 8 } }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: { xs: 3, sm: 8 } }}>
        <IconButton onClick={() => navigate('/cart')} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            color: '#1a1a1a',
            letterSpacing: '1px'
          }}
        >
          Checkout
        </Typography>
      </Box>

      {/* Stepper */}
      <Stepper activeStep={activeStep} sx={{ mb: 4, width: '100%', overflowX: 'auto' }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {step === 4 ? (
        <Paper sx={{ p: { xs: 3, sm: 6 }, textAlign: 'center', borderRadius: 3 }}>
          <Box sx={{ fontSize: 64, mb: 2 }}>🎉</Box>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
            Order Placed Successfully!
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
            Thank you for your order, {formData.firstName}!
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            We'll send you a confirmation email shortly.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap', flexDirection: { xs: 'column', sm: 'row' } }}>
            <Button
              variant="contained"
              onClick={() => navigate('/orders')}
              fullWidth={isMobile}
              sx={{
                background: '#1a1a1a',
                color: 'white',
                px: 4,
                py: 1.5,
                borderRadius: 30,
                '&:hover': { background: '#d4af37', color: '#1a1a1a' }
              }}
            >
              View My Orders
            </Button>
            <Button
              variant="outlined"
              onClick={() => navigate('/')}
              fullWidth={isMobile}
              sx={{ borderColor: '#1a1a1a', color: '#1a1a1a', px: 4, py: 1.5, borderRadius: 30 }}
            >
              Continue Shopping
            </Button>
          </Box>
        </Paper>
      ) : (
        <Grid container spacing={{ xs: 1, sm: 4 }} justifyContent="center" sx={{ height :'200%', display: 'flex', justifyContent: 'center', width: '100%', maxWidth: '1400px', mx: 'auto' }}>
          <Grid item xs={12} md={12}>
            <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, width: { xs: '100%', sm: '120%' }, maxWidth: '1200px' }}>
              {/* Step 1: Shipping Information */}
{step === 1 && (
  <Box>
    <Typography 
      variant="h5" 
      sx={{ 
        fontWeight: 700, 
        mb: 3, 
        fontFamily: "'Playfair Display', serif", 
        textAlign: 'center',
        color: '#1a1a1a',
        letterSpacing: '1px'
      }}
    >
      Your Information
    </Typography>

    <Grid container spacing={{ xs: 1.5, sm: 2 }}>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={handleInputChange}
          required
          variant="outlined"
          size="small"
          InputProps={{
            sx: { borderRadius: 2, bgcolor: '#faf8f6' }
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={handleInputChange}
          required
          variant="outlined"
          size="small"
          InputProps={{
            sx: { borderRadius: 2, bgcolor: '#faf8f6' }
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleInputChange}
          required
          variant="outlined"
          size="small"
          helperText="Receipt will be sent to this email"
          InputProps={{
            sx: { borderRadius: 2, bgcolor: '#faf8f6' }
          }}
          FormHelperTextProps={{
            sx: { color: '#999', fontSize: '12px', ml: 1 }
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Contact"
          name="contact"
          value={formData.contact}
          onChange={handleInputChange}
          required
          variant="outlined"
          size="small"
          placeholder="Enter your phone number"
          InputProps={{
            sx: { borderRadius: 2, bgcolor: '#faf8f6' }
          }}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Your Address"
          name="address"
          multiline
          rows={1}
          value={formData.address}
          onChange={handleInputChange}
          required
          variant="outlined"
          size="small"
          placeholder="Enter your complete address"
          InputProps={{
            sx: { borderRadius: 2, bgcolor: '#faf8f6' }
          }}
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField
          fullWidth
          label="City"
          name="city"
          value={formData.city}
          onChange={handleInputChange}
          required
          variant="outlined"
          size="small"
          InputProps={{
            sx: { borderRadius: 2, bgcolor: '#faf8f6' }
          }}
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField
          fullWidth
          label="State"
          name="state"
          value={formData.state}
          onChange={handleInputChange}
          required
          variant="outlined"
          size="small"
          InputProps={{
            sx: { borderRadius: 2, bgcolor: '#faf8f6' }
          }}
        />
      </Grid>
      <Grid item xs={12} sm={4}>
        <TextField
          fullWidth
          label="Pincode"
          name="pincode"
          value={formData.pincode}
          onChange={handleInputChange}
          required
          variant="outlined"
          size="small"
          InputProps={{
            sx: { borderRadius: 2, bgcolor: '#faf8f6' }
          }}
        />
      </Grid>
    </Grid>
  </Box>
)}

              {/* Step 2: Review Order */}
              {step === 2 && (
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, fontFamily: "'Playfair Display', serif", textAlign: 'center' }}>
                    Review Your Order
                  </Typography>

                  <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 3, bgcolor: '#faf8f6', borderRadius: 2, border: '1px solid #e0e0e0' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: '#1a1a1a' }}>
                      📦 Shipping Address
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      {formData.firstName} {formData.lastName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                      {formData.address}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                      {formData.city}, {formData.state} - {formData.pincode}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {formData.email} | {formData.contact}
                    </Typography>
                  </Paper>

                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#1a1a1a' }}>
                    🛍️ Order Items
                  </Typography>

                  {cart.items && cart.items.length > 0 ? (
                    cart.items.map((item, index) => {
                      const discount = item.discount || 0;
                      const originalPrice = item.price || 0;
                      const finalPrice = item.finalPrice || (originalPrice - (originalPrice * (discount / 100)));
                      const itemTotal = finalPrice * (item.quantity || 1);
                      const hasDiscount = discount > 0;

                      return (
                        <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid #eee' }}>
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {item.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Qty: {item.quantity}
                            </Typography>
                            {hasDiscount && (
                              <Typography variant="caption" sx={{ color: '#4caf50', display: 'block', fontWeight: 600 }}>
                                🎉 {discount}% OFF applied
                              </Typography>
                            )}
                          </Box>
                          <Typography variant="body2" sx={{ fontWeight: 600, color: '#d4af37' }}>
                            ₹{itemTotal.toFixed(2)}
                          </Typography>
                        </Box>
                      );
                    })
                  ) : (
                    <Typography color="text.secondary">No items in cart</Typography>
                  )}

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">Subtotal</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>₹{discountedTotal.toFixed(2)}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" color="text.secondary">Shipping</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 500, color: 'success.main' }}>Free</Typography>
                  </Box>
                  {originalTotal > discountedTotal && (
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">Discount</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 500, color: '#c62828' }}>-₹{(originalTotal - discountedTotal).toFixed(2)}</Typography>
                    </Box>
                  )}
                  <Divider sx={{ my: 2 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>Total</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#d4af37' }}>
                      ₹{discountedTotal.toFixed(2)}
                    </Typography>
                  </Box>
                </Box>
              )}

              {/* Step 3: Payment */}
{activeStep === 2 && (
  <Box>
    <Typography variant="h5" sx={{ fontWeight: 600, mb: 3, fontFamily: "'Playfair Display', serif", textAlign: 'center', color: '#1a1a1a' }}>
      Payment Method
    </Typography>

    <FormControl component="fieldset" sx={{ width: '100%' }}>
      <RadioGroup
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        sx={{ gap: 2 }}
      >
        <Card
          sx={{
            border: paymentMethod === 'razorpay' ? '2px solid #d4af37' : '1px solid #e0e0e0',
            borderRadius: 2,
            cursor: 'pointer',
            bgcolor: paymentMethod === 'razorpay' ? '#fdf8f0' : 'white',
            transition: 'all 0.3s ease'
          }}
          onClick={() => setPaymentMethod('razorpay')}
        >
          <CardContent>
            <FormControlLabel
              value="razorpay"
              control={<Radio />}
              label={
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    💳 Online Payment
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    UPI, Cards, Net Banking
                  </Typography>
                </Box>
              }
            />
          </CardContent>
        </Card>

        <Card
          sx={{
            border: paymentMethod === 'cod' ? '2px solid #d4af37' : '1px solid #e0e0e0',
            borderRadius: 2,
            cursor: 'pointer',
            bgcolor: paymentMethod === 'cod' ? '#fdf8f0' : 'white',
            transition: 'all 0.3s ease'
          }}
          onClick={() => setPaymentMethod('cod')}
        >
          <CardContent>
            <FormControlLabel
              value="cod"
              control={<Radio />}
              label={
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    💵 Cash on Delivery
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Pay when you receive your order
                  </Typography>
                </Box>
              }
            />
          </CardContent>
        </Card>
      </RadioGroup>
    </FormControl>
  </Box>
)}
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Bottom Row - Action Buttons - Back on Left, Action on Right */}
<Box sx={{ 
  display: 'flex', 
  justifyContent: 'space-between', 
  alignItems: 'center', 
  mt: 4,
  flexDirection: 'row',
  gap: { xs: 1, sm: 0 }
}}>
  {/* Left side - Back button (only for step 2 and 3) */}
  <Box>
    {(step === 2 || step === 3) && (
      <Button
        variant="outlined"
        onClick={handleBack}
        sx={{
          borderColor: '#1a1a1a',
          color: '#1a1a1a',
          px: { xs: 3, sm: 4 },
          py: 1.2,
          borderRadius: 30,
          textTransform: 'uppercase',
          fontWeight: 600,
          fontSize: { xs: '12px', sm: '13px' },
          letterSpacing: '0.5px',
          minWidth: { xs: '100px', sm: '120px' },
          '&:hover': {
            borderColor: '#d4af37',
            color: '#d4af37',
            bgcolor: 'rgba(212,175,55,0.05)'
          }
        }}
      >
        Back
      </Button>
    )}
  </Box>

  {/* Right side - Action buttons */}
  <Box>
    {step === 1 && (
      <Button
        variant="contained"
        onClick={handleNext}
        sx={{
          background: '#1a1a1a',
          color: 'white',
          px: { xs: 4, sm: 6 },
          py: 1.2,
          borderRadius: 30,
          textTransform: 'uppercase',
          fontWeight: 700,
          fontSize: { xs: '12px', sm: '13px' },
          letterSpacing: '1px',
          minWidth: { xs: '120px', sm: '160px' },
          '&:hover': { background: '#d4af37', color: '#1a1a1a' }
        }}
      >
        Continue
      </Button>
    )}

    {step === 2 && (
      <Button
        variant="contained"
        onClick={handleNext}
        sx={{
          background: '#1a1a1a',
          color: 'white',
          px: { xs: 4, sm: 6 },
          py: 1.2,
          borderRadius: 30,
          textTransform: 'uppercase',
          fontWeight: 700,
          fontSize: { xs: '12px', sm: '13px' },
          letterSpacing: '1px',
          minWidth: { xs: '120px', sm: '160px' },
          '&:hover': { background: '#d4af37', color: '#1a1a1a' }
        }}
      >
        Continue
      </Button>
    )}

    {step === 3 && (
  paymentMethod === 'cod' ? (
    <Button
      variant="contained"
      onClick={handleCODOrder}
      disabled={loading}
      sx={{
        background: '#1a1a1a',
        color: 'white',
        px: { xs: 4, sm: 6 },
        py: 1.2,
        borderRadius: 30,
        textTransform: 'uppercase',
        fontWeight: 700,
        fontSize: { xs: '12px', sm: '13px' },
        letterSpacing: '1px',
        minWidth: { xs: '140px', sm: '200px' },
        '&:hover': { background: '#d4af37', color: '#1a1a1a' },
        '&:disabled': { background: '#ccc', color: '#666' }
      }}
    >
      {loading ? <CircularProgress size={24} color="inherit" /> : 'Complete Order'}
    </Button>
  ) : (
    <RazorpayButton
      amount={discountedTotal}
      items={cart.items}
      shippingAddress={shippingAddress}
      onSuccess={handlePaymentSuccess}
      onFailure={handlePaymentFailure}
      buttonText="Complete Order"
      disabled={cart.items.length === 0}
      fullWidth={false}
      buttonStyle={{
        background: '#1a1a1a',
        color: 'white',
        padding: '12px 24px',
        borderRadius: '30px',
        textTransform: 'uppercase',
        fontWeight: 700,
        fontSize: '13px',
        letterSpacing: '1px',
        minWidth: '200px',
        '&:hover': {
          background: '#d4af37',
          color: '#1a1a1a',
        },
        '&:disabled': {
          background: '#ccc',
          color: '#666',
        }
      }}
    />
  )
)}
  </Box>
</Box>

      {/* Support */}
      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          Need Support? Contact us at +91 9624446000
        </Typography>
      </Box>

      <Snackbar
        open={!!successMessage}
        autoHideDuration={6000}
        onClose={() => setSuccessMessage('')}
        message={successMessage}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      />
    </Container>
    
  );
};

export default CheckoutPage;