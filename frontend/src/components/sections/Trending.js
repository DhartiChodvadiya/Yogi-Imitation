import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Rating,
  Chip,
  IconButton,
  Stack,
} from '@mui/material';
import { ShoppingCart, Favorite, FavoriteBorder, ArrowForward } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { productAPI } from '../../services/api';

export const Trending = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrendingProducts();
  }, []);

  const fetchTrendingProducts = async () => {
    try {
      const response = await productAPI.getAll({ featured: true, limit: 4 });
      setProducts(response.data);
    } catch (error) {
      setProducts([
        {
          _id: '1',
          name: 'Bridal Diamond Necklace',
          price: 2999,
          discount: 20,
          rating: 4.8,
          images: ['https://via.placeholder.com/300x300/C41E24/FFFFFF?text=Necklace'],
          stock: 15,
          category: 'Necklaces',
        },
        {
          _id: '2',
          name: 'Gold Plated Earrings',
          price: 1499,
          discount: 15,
          rating: 4.6,
          images: ['https://via.placeholder.com/300x300/FFD700/000000?text=Earrings'],
          stock: 25,
          category: 'Earrings',
        },
        {
          _id: '3',
          name: 'Designer Bridal Set',
          price: 4999,
          discount: 25,
          rating: 4.9,
          images: ['https://via.placeholder.com/300x300/C41E24/FFFFFF?text=Bridal'],
          stock: 8,
          category: 'Bridal Sets',
        },
        {
          _id: '4',
          name: 'Diamond Mangalsutra',
          price: 3499,
          discount: 10,
          rating: 4.7,
          images: ['https://via.placeholder.com/300x300/FFD700/000000?text=Mangalsutra'],
          stock: 12,
          category: 'Mangalsutra',
        },
      ]);
    }
  };

  const ProductCard = ({ product }) => {
    const discountedPrice = product.price - (product.price * (product.discount || 0) / 100);
    
    return (
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 8px 40px rgba(0,0,0,0.12)',
          },
        }}
        onClick={() => navigate(`/product/${product._id}`)}
      >
        {product.discount > 0 && (
          <Chip
            label={`${product.discount}% OFF`}
            color="secondary"
            size="small"
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              zIndex: 1,
              fontWeight: 700,
            }}
          />
        )}
        <CardMedia
          component="img"
          height="280"
          image={product.images?.[0] || 'https://via.placeholder.com/300x300/eee/ccc?text=Product'}
          alt={product.name}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {product.category}
          </Typography>
          <Typography variant="h6" gutterBottom noWrap>
            {product.name}
          </Typography>
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="h6" color="primary">
              ₹{discountedPrice.toFixed(0)}
            </Typography>
            {product.discount > 0 && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textDecoration: 'line-through' }}
              >
                ₹{product.price}
              </Typography>
            )}
          </Box>
          <Box display="flex" alignItems="center" justifyContent="space-between" mt={1}>
            <Rating value={product.rating || 0} precision={0.5} size="small" readOnly />
            <Typography variant="caption" color="text.secondary">
              ({product.rating || 0})
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} mt={2}>
            <Button
              variant="contained"
              size="small"
              fullWidth
              startIcon={<ShoppingCart />}
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              Add to Cart
            </Button>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <FavoriteBorder />
            </IconButton>
          </Stack>
        </CardContent>
      </Card>
    );
  };

  return (
    <Box sx={{ py: 6, bgcolor: '#FAFAFA' }}>
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Box>
            <Typography
              variant="overline"
              sx={{ color: '#D4AF37', fontWeight: 600, letterSpacing: 2 }}
            >
              Trending Now
            </Typography>
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif' }}>
              Most Loved Pieces
            </Typography>
          </Box>
          <Button
            endIcon={<ArrowForward />}
            onClick={() => navigate('/products')}
            sx={{ display: { xs: 'none', md: 'flex' } }}
          >
            View All
          </Button>
        </Box>

        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={3} key={product._id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
