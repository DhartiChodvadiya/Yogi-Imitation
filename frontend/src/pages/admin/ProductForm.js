import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  MenuItem,
  Chip,
  IconButton,
  Snackbar,
  Alert,
  CircularProgress,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import { Delete, CloudUpload } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { productAPI, categoryAPI } from '../../services/api';

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [productData, setProductData] = useState({
    name: '',
    category: '',
    price: '',
    discount: '',
    description: '',
    stock: '',
    images: [],
    featured: false,
    isNew: false,
    isBestseller: false,
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    fetchCategories();
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      setCategories(response.data || []);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getById(id);
      const product = response.data;
      setProductData({
        name: product.name || '',
        category: product.category || '',
        price: product.price || '',
        discount: product.discount || '',
        description: product.description || '',
        stock: product.stock || '',
        images: product.images || [],
        featured: product.featured || false,
        isNew: product.isNew || false,
        isBestseller: product.isBestseller || false,
      });
    } catch (error) {
      showSnackbar('Failed to load product', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProductData({
      ...productData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const imageUrls = files.map(file => URL.createObjectURL(file));
    setProductData({
      ...productData,
      images: [...productData.images, ...imageUrls],
    });
  };

  const handleRemoveImage = (index) => {
    const newImages = [...productData.images];
    newImages.splice(index, 1);
    setProductData({ ...productData, images: newImages });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...productData,
        price: parseFloat(productData.price),
        discount: parseFloat(productData.discount) || 0,
        stock: parseInt(productData.stock) || 0,
      };

      if (id) {
        await productAPI.update(id, data);
        showSnackbar('Product updated successfully!');
      } else {
        await productAPI.create(data);
        showSnackbar('Product created successfully!');
      }
      setTimeout(() => navigate('/admin/products'), 2000);
    } catch (error) {
      console.error('Failed to save product:', error);
      showSnackbar('Failed to save product', 'error');
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" sx={{ mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={600} gutterBottom>
        {id ? 'Edit Product' : 'Add New Product'}
      </Typography>

      <Paper sx={{ p: 4 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Product Name"
                name="name"
                value={productData.name}
                onChange={handleInputChange}
                required
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Category"
                name="category"
                value={productData.category}
                onChange={handleInputChange}
                required
              >
                {categories.map((cat) => (
                  <MenuItem key={cat._id} value={cat.name}>
                    {cat.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Price (₹)"
                name="price"
                type="number"
                value={productData.price}
                onChange={handleInputChange}
                required
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Discount (%)"
                name="discount"
                type="number"
                value={productData.discount}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Stock"
                name="stock"
                type="number"
                value={productData.stock}
                onChange={handleInputChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                multiline
                rows={4}
                value={productData.description}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12}>
              <Box>
                <Typography variant="subtitle2" gutterBottom>
                  Product Images
                </Typography>
                <input
                  accept="image/*"
                  type="file"
                  multiple
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                  id="image-upload"
                />
                <label htmlFor="image-upload">
                  <Button variant="outlined" component="span" startIcon={<CloudUpload />}>
                    Upload Images
                  </Button>
                </label>
                <Box display="flex" gap={1} mt={2} flexWrap="wrap">
                  {productData.images.map((img, index) => (
                    <Box key={index} position="relative">
                      <img
                        src={img}
                        alt={`Product ${index}`}
                        style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 4 }}
                      />
                      <IconButton
                        size="small"
                        sx={{ position: 'absolute', top: -8, right: -8, bgcolor: 'white' }}
                        onClick={() => handleRemoveImage(index)}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={productData.featured}
                    onChange={handleInputChange}
                    name="featured"
                  />
                }
                label="Featured Product"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={productData.isNew}
                    onChange={handleInputChange}
                    name="isNew"
                  />
                }
                label="New Arrival"
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={productData.isBestseller}
                    onChange={handleInputChange}
                    name="isBestseller"
                  />
                }
                label="Bestseller"
              />
            </Grid>
            <Grid item xs={12}>
              <Button type="submit" variant="contained" size="large">
                {id ? 'Update Product' : 'Create Product'}
              </Button>
              <Button
                variant="outlined"
                sx={{ ml: 2 }}
                onClick={() => navigate('/admin/products')}
              >
                Cancel
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ProductForm;