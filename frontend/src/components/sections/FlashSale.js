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
  Chip,
  IconButton,
  Stack,
  Paper,
} from '@mui/material';
import { ShoppingCart, Favorite, FavoriteBorder, FlashOn } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const FlashSale = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 34, seconds: 56 });
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashProducts = [
    {
      _id: 'f1',
      name: 'Designer Gold Necklace',
      price: 2499,
      discount: 40,
      rating: 4.8,
      images: ['https://via.placeholder.com/300x300/FFD700/000000?text=Flash+Sale'],
      stock: 5,
    },
    {
      _id: 'f2',
      name: 'Bridal Earrings Set',
      price: 1899,
      discount: 35,
      rating: 4.7,
      images: ['https://via.placeholder.com/300x300/C41E24/FFFFFF?text=Flash+Sale'],
      stock: 8,
    },
    {
      _id: 'f3',
      name: 'Diamond Studded Ring',
      price: 999,
      discount: 45,
      rating: 4.9,
      images: ['https://via.placeholder.com/300x300/FFD700/000000?text=Flash+Sale'],
      stock: 3,
    },
    {
      _id: 'f4',
      name: 'Designer Bangles Set',
      price: 1599,
      discount: 30,
      rating: 4.6,
      images: ['https://via.placeholder.com/300x300/C41E24/FFFFFF?text=Flash+Sale'],
      stock: 6,
    },
  ];

  const FlashCard = ({ product }) => {
    const discountedPrice = product.price - (product.price * product.discount / 100);
    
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
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            zIndex: 1,
            bgcolor: '#FF4444',
            color: 'white',
            px: 1.5,
            py: 0.5,
            borderRadius: 1,
            fontSize: '0.75rem',
            fontWeight: 700,
          }}
        >
          🔥 FLASH
        </Box>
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
        <CardMedia
          component="img"
          height="260"
          image={product.images?.[0] || 'https://via.placeholder.com/300x300/eee/ccc?text=Flash'}
          alt={product.name}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent>
          <Typography variant="h6" gutterBottom noWrap>
            {product.name}
          </Typography>
          <Box display="flex" alignItems="center" gap={1}>
            <Typography variant="h6" color="error">
              ₹{discountedPrice.toFixed(0)}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textDecoration: 'line-through' }}
            >
              ₹{product.price}
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} mt={2}>
            <Button
              variant="contained"
              size="small"
              fullWidth
              startIcon={<ShoppingCart />}
              sx={{ bgcolor: '#FF4444', '&:hover': { bgcolor: '#CC0000' } }}
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              Add to Cart
            </Button>
          </Stack>
        </CardContent>
      </Card>
    );
  };

  return (
    <Box sx={{ py: 6, bgcolor: 'white' }}>
      <Container maxWidth="lg">
        <Paper
          sx={{
            p: 4,
            background: 'linear-gradient(135deg, #FF6B6B 0%, #FF4444 100%)',
            borderRadius: 3,
            color: 'white',
          }}
        >
          <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center">
            <Box>
              <Box display="flex" alignItems="center" gap={1}>
                <FlashOn sx={{ fontSize: 40 }} />
                <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif' }}>
                  Flash Sale
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ opacity: 0.9, mt: 1 }}>
                Limited time offers on trending pieces
              </Typography>
            </Box>
            <Box display="flex" gap={2} sx={{ mt: { xs: 2, md: 0 } }}>
              <Box textAlign="center">
                <Typography variant="h3">{String(timeLeft.hours).padStart(2, '0')}</Typography>
                <Typography variant="caption">Hours</Typography>
              </Box>
              <Typography variant="h3">:</Typography>
              <Box textAlign="center">
                <Typography variant="h3">{String(timeLeft.minutes).padStart(2, '0')}</Typography>
                <Typography variant="caption">Minutes</Typography>
              </Box>
              <Typography variant="h3">:</Typography>
              <Box textAlign="center">
                <Typography variant="h3">{String(timeLeft.seconds).padStart(2, '0')}</Typography>
                <Typography variant="caption">Seconds</Typography>
              </Box>
            </Box>
          </Box>
        </Paper>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {flashProducts.map((product) => (
            <Grid item xs={12} sm={6} md={3} key={product._id}>
              <FlashCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};