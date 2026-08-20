// frontend/src/pages/user/ReturnProductPage.js

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  Alert,
  CircularProgress,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  MenuItem,
  Divider,
  Card,
  CardContent,
  Stack,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from '@mui/material';
import {
  ArrowBack,
  CloudUpload,
  CheckCircle,
  Close,
  ShoppingBag,
  Inventory,
} from '@mui/icons-material';

const ReturnProductPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successDialog, setSuccessDialog] = useState(false);
  const [order, setOrder] = useState(null);
  const [products, setProducts] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState({
    reason: '',
    additionalDetails: '',
    images: [],
  });
  const [imagePreviews, setImagePreviews] = useState([]);
  const [error, setError] = useState('');

  const orderId = new URLSearchParams(location.search).get('orderId');

  useEffect(() => {
    if (!orderId) {
      navigate('/orders');
      return;
    }
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    setLoading(true);
    try {
      const token = sessionStorage.getItem('token');
      const response = await fetch(`/api/orders/details/${orderId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setOrder(data);
        // Store all products from the order
        const items = data.items || [];
        setProducts(items);
        // Auto-select first product if only one
        if (items.length === 1) {
          setSelectedProductId(items[0].productId || items[0]._id);
          setSelectedProduct(items[0]);
        }
      } else {
        setError('Failed to fetch order details');
      }
    } catch (error) {
      console.error('Error fetching order:', error);
      setError('Failed to load order details');
    } finally {
      setLoading(false);
    }
  };

  const handleProductSelect = (event) => {
    const productId = event.target.value;
    setSelectedProductId(productId);
    const found = products.find(p => (p.productId || p._id) === productId);
    setSelectedProduct(found || null);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const newPreviews = [];
    const newImages = [];

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        newPreviews.push(reader.result);
        newImages.push(reader.result);
        if (newPreviews.length === files.length) {
          setImagePreviews([...imagePreviews, ...newPreviews]);
          setFormData({ ...formData, images: [...formData.images, ...newImages] });
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    const newImages = formData.images.filter((_, i) => i !== index);
    setImagePreviews(newPreviews);
    setFormData({ ...formData, images: newImages });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!selectedProductId) {
      setError('Please select a product to return');
      return;
    }
    if (!formData.reason) {
      setError('Please select a reason for return');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const token = sessionStorage.getItem('token');
      const response = await fetch('/api/returns/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          orderId: orderId,
          productId: selectedProductId,
          reason: formData.reason,
          additionalDetails: formData.additionalDetails,
          images: formData.images,
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessDialog(true);
      } else {
        setError(data.error || 'Failed to submit return request');
      }
    } catch (error) {
      console.error('Error submitting return:', error);
      setError('Failed to submit return request');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDialogClose = () => {
    setSuccessDialog(false);
    navigate('/orders');
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress sx={{ color: '#d4af37' }} />
      </Box>
    );
  }

  if (error && !order) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography color="error">{error}</Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/orders')}
          sx={{ mt: 2, bgcolor: '#1a1a1a', '&:hover': { bgcolor: '#d4af37', color: '#1a1a1a' } }}
        >
          Back to Orders
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: '820px', margin: '0 auto', p: { xs: 2, md: 3 } }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
        <IconButton 
          onClick={() => navigate('/orders')} 
          sx={{ 
            mr: 2, 
            bgcolor: '#f5f0eb',
            width: 44,
            height: 44,
            '&:hover': { bgcolor: '#e8e0d8' }
          }}
        >
          <ArrowBack />
        </IconButton>
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              color: '#1a1a1a',
              fontSize: { xs: '26px', md: '32px' },
              lineHeight: 1.2,
            }}
          >
            Return Request
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Select a product and submit a return request
          </Typography>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Order Summary Card */}
      <Paper sx={{ 
        p: { xs: 2.5, md: 3.5 }, 
        mb: 3.5, 
        borderRadius: 3, 
        bgcolor: '#faf8f6',
        border: '1px solid #f0ebe5',
        boxShadow: 'none',
      }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
          <Inventory sx={{ fontSize: 20, color: '#d4af37' }} />
          <Typography variant="subtitle2" sx={{ 
            fontWeight: 600, 
            color: '#1a1a1a',
            letterSpacing: '0.3px',
            fontSize: '13px',
          }}>
            ORDER SUMMARY
          </Typography>
        </Stack>
        
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500, fontSize: '14px' }}>
            Order #{order?._id?.slice(-8)}
          </Typography>
          <Chip
            label={order?.status?.toUpperCase() || 'DELIVERED'}
            size="small"
            sx={{
              bgcolor: '#4caf50',
              color: 'white',
              fontWeight: 600,
              fontSize: '11px',
              height: 24,
              '& .MuiChip-label': { px: 2 }
            }}
          />
        </Box>

        <Divider sx={{ my: 2.5, borderColor: '#e8e0d8' }} />

        {/* Product Selection */}
        <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2, color: '#333', fontSize: '14px' }}>
          Select Product to Return <span style={{ color: '#d32f2f' }}>*</span>
        </Typography>

        <FormControl component="fieldset" sx={{ width: '100%' }}>
          <RadioGroup
            value={selectedProductId}
            onChange={handleProductSelect}
          >
            {products.map((item, index) => {
              const itemId = item.productId || item._id;
              const discount = item.discount || 0;
              const originalPrice = item.price || 0;
              const finalPrice = item.finalPrice || (originalPrice - (originalPrice * (discount / 100)));
              
              return (
                <FormControlLabel
                  key={index}
                  value={itemId}
                  control={<Radio sx={{ color: '#d4af37', '&.Mui-checked': { color: '#d4af37' } }} />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1, flexWrap: 'wrap' }}>
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{
                            width: 50,
                            height: 50,
                            objectFit: 'cover',
                            borderRadius: 6,
                            border: '1px solid #e8e0d8',
                          }}
                        />
                      ) : (
                        <Box sx={{
                          width: 50,
                          height: 50,
                          bgcolor: '#f0ebe5',
                          borderRadius: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                          <ShoppingBag sx={{ fontSize: 24, color: '#ccc' }} />
                        </Box>
                      )}
                      <Box>
                        <Typography variant="body2" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                          {item.name || 'Product'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Qty: {item.quantity || 1} × ₹{finalPrice.toFixed(2)}
                          {discount > 0 && (
                            <span style={{ textDecoration: 'line-through', color: '#999', marginLeft: '8px' }}>
                              ₹{(originalPrice * (item.quantity || 1)).toFixed(2)}
                            </span>
                          )}
                        </Typography>
                      </Box>
                    </Box>
                  }
                  sx={{
                    border: selectedProductId === itemId ? '2px solid #d4af37' : '1px solid #e8e0d8',
                    borderRadius: 2,
                    mb: 1.5,
                    p: 1,
                    bgcolor: selectedProductId === itemId ? 'rgba(212,175,55,0.04)' : 'white',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: '#d4af37',
                      bgcolor: 'rgba(212,175,55,0.04)',
                    },
                    '& .MuiFormControlLabel-label': {
                      width: '100%',
                    },
                    marginLeft: 0,
                    marginRight: 0,
                  }}
                />
              );
            })}
          </RadioGroup>
        </FormControl>
      </Paper>

      {/* Return Form - Only show if product selected */}
      {selectedProduct && (
        <Paper sx={{ 
          p: { xs: 2.5, md: 3.5 }, 
          borderRadius: 3, 
          border: '1px solid #f0ebe5',
          boxShadow: 'none',
          bgcolor: 'white',
        }}>
          <Typography variant="h6" sx={{ 
            fontWeight: 600, 
            mb: 3,
            color: '#1a1a1a',
            fontSize: '19px',
          }}>
            Return Details
          </Typography>

          <Grid container spacing={3}>
            {/* Selected Product Preview */}
            <Grid item xs={12}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 2, 
                p: 2, 
                bgcolor: '#faf8f6', 
                borderRadius: 2,
                border: '1px solid #e8e0d8',
              }}>
                {selectedProduct.image ? (
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    style={{
                      width: 60,
                      height: 60,
                      objectFit: 'cover',
                      borderRadius: 6,
                    }}
                  />
                ) : (
                  <Box sx={{ width: 60, height: 60, bgcolor: '#f0ebe5', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ShoppingBag sx={{ fontSize: 28, color: '#ccc' }} />
                  </Box>
                )}
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                    {selectedProduct.name || 'Product'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Qty: {selectedProduct.quantity || 1} × ₹{selectedProduct.price || 0}
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Reason */}
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: '#333', fontSize: '14px' }}>
                Reason for Return <span style={{ color: '#d32f2f' }}>*</span>
              </Typography>
              <TextField
                fullWidth
                select
                name="reason"
                value={formData.reason}
                onChange={handleInputChange}
                placeholder="Select a reason"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#faf8f6',
                    borderRadius: 2,
                    '& fieldset': { borderColor: '#e8e0d8' },
                    '&:hover fieldset': { borderColor: '#d4af37' },
                    '&.Mui-focused fieldset': { borderColor: '#d4af37', borderWidth: 2 },
                  }
                }}
              >
                <MenuItem value="">Select a reason</MenuItem>
                <MenuItem value="Damaged product">Damaged product</MenuItem>
                <MenuItem value="Wrong item received">Wrong item received</MenuItem>
                <MenuItem value="Quality issue">Quality issue</MenuItem>
                <MenuItem value="Size/fit issue">Size/fit issue</MenuItem>
                <MenuItem value="Color difference">Color difference</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </TextField>
            </Grid>

            {/* Additional Details */}
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: '#333', fontSize: '14px' }}>
                Additional Details
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={4}
                name="additionalDetails"
                value={formData.additionalDetails}
                onChange={handleInputChange}
                placeholder="Please provide more details about the issue..."
                sx={{
                  '& .MuiOutlinedInput-root': {
                    bgcolor: '#faf8f6',
                    borderRadius: 2,
                    '& fieldset': { borderColor: '#e8e0d8' },
                    '&:hover fieldset': { borderColor: '#d4af37' },
                    '&.Mui-focused fieldset': { borderColor: '#d4af37', borderWidth: 2 },
                    '& textarea': { fontSize: '14px', lineHeight: 1.6 }
                  }
                }}
              />
            </Grid>

            {/* Image Upload */}
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: '#333', fontSize: '14px' }}>
                Upload Images <span style={{ color: '#999', fontWeight: 400 }}>(Optional)</span>
              </Typography>
              <Box
                sx={{
                  border: '2px dashed #d4af37',
                  borderRadius: 3,
                  p: { xs: 3, md: 4 },
                  textAlign: 'center',
                  bgcolor: '#faf8f6',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    bgcolor: '#f5f0eb',
                    borderColor: '#c4a030',
                  }
                }}
                onClick={() => document.getElementById('image-upload').click()}
              >
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
                <CloudUpload sx={{ fontSize: 48, color: '#d4af37', mb: 1 }} />
                <Typography variant="body1" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                  Click to upload images
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                  JPEG, PNG, WEBP • Max 5 images
                </Typography>
              </Box>

              {/* Image Previews */}
              {imagePreviews.length > 0 && (
                <Box sx={{ display: 'flex', gap: 1.5, mt: 2.5, flexWrap: 'wrap' }}>
                  {imagePreviews.map((img, index) => (
                    <Box 
                      key={index} 
                      sx={{ 
                        position: 'relative',
                        borderRadius: 2,
                        overflow: 'hidden',
                        border: '1px solid #e8e0d8',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                      }}
                    >
                      <img
                        src={img}
                        alt={`Preview ${index + 1}`}
                        style={{
                          width: 85,
                          height: 85,
                          objectFit: 'cover',
                        }}
                      />
                      <IconButton
                        size="small"
                        onClick={() => removeImage(index)}
                        sx={{
                          position: 'absolute',
                          top: 3,
                          right: 3,
                          bgcolor: 'rgba(0,0,0,0.65)',
                          color: 'white',
                          width: 22,
                          height: 22,
                          '&:hover': { bgcolor: '#d32f2f' },
                        }}
                      >
                        <Close sx={{ fontSize: 14 }} />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}
            </Grid>
          </Grid>

          {/* Submit Buttons */}
          <Box sx={{ 
            display: 'flex', 
            gap: 2, 
            mt: 4, 
            flexDirection: { xs: 'column-reverse', sm: 'row' },
            '& > button': { flex: { xs: '1', sm: 'auto' } }
          }}>
            <Button
              variant="outlined"
              onClick={() => navigate('/orders')}
              sx={{
                borderColor: '#d4af37',
                color: '#1a1a1a',
                px: { xs: 2, sm: 4 },
                py: 1.3,
                borderRadius: 30,
                fontSize: '14px',
                fontWeight: 500,
                textTransform: 'none',
                '&:hover': {
                  borderColor: '#b8942e',
                  bgcolor: 'rgba(212,175,55,0.04)',
                }
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={submitting || !formData.reason || !selectedProductId}
              sx={{
                bgcolor: '#1a1a1a',
                color: 'white',
                px: { xs: 2, sm: 5 },
                py: 1.3,
                borderRadius: 30,
                fontSize: '14px',
                fontWeight: 600,
                textTransform: 'none',
                flex: { xs: 1, sm: 'auto' },
                minWidth: { xs: '100%', sm: '200px' },
                '&:hover': {
                  bgcolor: '#d4af37',
                  color: '#1a1a1a',
                },
                '&:disabled': {
                  bgcolor: '#e0e0e0',
                  color: '#999',
                }
              }}
            >
              {submitting ? <CircularProgress size={24} sx={{ color: 'white' }} /> : 'Submit Return Request'}
            </Button>
          </Box>
        </Paper>
      )}

      {/* Success Dialog */}
      <Dialog 
        open={successDialog} 
        onClose={handleDialogClose}
        PaperProps={{
          sx: {
            borderRadius: 4,
            p: 2,
            maxWidth: '440px',
            width: '100%',
            mx: 2,
          }
        }}
      >
        <DialogTitle sx={{ textAlign: 'center', pt: 3, pb: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <CheckCircle sx={{ fontSize: 80, color: '#4caf50' }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
            Request Submitted!
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" textAlign="center" sx={{ mb: 2, color: '#333', lineHeight: 1.6 }}>
            We will notify you by email once your request has been processed.
          </Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ px: 2 }}>
            Our team will review your request and get back to you within 24-48 hours.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, pt: 1 }}>
          <Button
            variant="contained"
            onClick={handleDialogClose}
            sx={{
              bgcolor: '#1a1a1a',
              color: 'white',
              px: 4,
              py: 1.2,
              borderRadius: 30,
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': { bgcolor: '#d4af37', color: '#1a1a1a' }
            }}
          >
            View My Orders
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ReturnProductPage;