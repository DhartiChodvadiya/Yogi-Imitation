import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Button,
  Paper,
  Chip,
  Rating,
  IconButton,
  Stack,
  Divider,
} from '@mui/material';
import {
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  WhatsApp,
  Star,
  ArrowForward,
  LocalShipping,
  Security,
  Support,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  const ProductCard = ({ product }) => (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        cursor: 'pointer',
        transition: 'transform 0.3s, box-shadow 0.3s',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.15)',
        },
      }}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {product.discount > 0 && (
        <Chip
          label={`${product.discount}% OFF`}
          color="secondary"
          size="small"
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            zIndex: 1,
            fontWeight: 'bold',
          }}
        />
      )}
      <CardMedia
        component="img"
        height="250"
        image={product.image}
        alt={product.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom noWrap>
          {product.name}
        </Typography>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="h6" color="primary">
            ₹{(product.price - (product.price * product.discount / 100)).toFixed(0)}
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
        <Box display="flex" alignItems="center" mt={1}>
          <Rating value={product.rating} precision={0.5} size="small" readOnly />
          <Typography variant="caption" ml={1}>
            ({product.rating})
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
              // Add to cart logic
            }}
          >
            Add to Cart
          </Button>
          <IconButton size="small" color="primary">
            <FavoriteBorder />
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );

  return (
    <Box>
      {/* Hero Banner */}
      <Paper
        sx={{
          position: 'relative',
          p: { xs: 4, md: 8 },
          mb: 5,
          background: 'linear-gradient(135deg, #C41E24 0%, #8A1418 100%)',
          color: 'white',
          borderRadius: 3,
          overflow: 'hidden',
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="h2" gutterBottom sx={{ fontWeight: 700 }}>
            Welcome to Yogi Imitation
          </Typography>
          <Typography variant="h5" gutterBottom sx={{ opacity: 0.9 }}>
            Premium Quality Imitation Jewelry
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.8, mb: 3 }}>
            Discover our exquisite collection of handcrafted jewelry
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              onClick={() => navigate('/products')}
              sx={{
                fontWeight: 'bold',
                px: 4,
                '&:hover': {
                  transform: 'scale(1.05)',
                },
              }}
            >
              Shop Now
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              size="large"
              startIcon={<WhatsApp />}
              href="https://wa.me/919624446000"
              target="_blank"
              sx={{
                borderColor: 'rgba(255,255,255,0.5)',
                '&:hover': {
                  borderColor: 'white',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                },
              }}
            >
              Order on WhatsApp
            </Button>
          </Stack>
        </Box>
        <Box
          sx={{
            position: 'absolute',
            right: -50,
            top: -50,
            width: 300,
            height: 300,
            borderRadius: '50%',
            background: 'rgba(255,215,0,0.1)',
            zIndex: 0,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            right: 100,
            bottom: -80,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
            zIndex: 0,
          }}
        />
      </Paper>

      {/* Benefits Section */}
      <Container sx={{ mb: 5 }}>
        <Grid container spacing={3}>
          {benefits.map((benefit, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Paper
                sx={{
                  p: 3,
                  textAlign: 'center',
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Box sx={{ color: '#C41E24', mb: 1 }}>{benefit.icon}</Box>
                <Typography variant="h6" gutterBottom>
                  {benefit.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {benefit.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Categories */}
      <Box sx={{ mb: 5 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight={600}>
            Shop by Category
          </Typography>
          <Button endIcon={<ArrowForward />} onClick={() => navigate('/products')}>
            View All
          </Button>
        </Box>
        <Grid container spacing={2}>
          {categories.map((category) => (
            <Grid item xs={6} sm={4} md={3} lg={1.5} key={category.name}>
              <Paper
                sx={{
                  p: 2,
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    backgroundColor: '#C41E24',
                    color: 'white',
                  },
                }}
                onClick={() => navigate('/products')}
              >
                <Typography variant="h4" sx={{ mb: 1 }}>
                  {category.icon}
                </Typography>
                <Typography variant="caption" fontWeight={500}>
                  {category.name}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Featured Products */}
      <Box sx={{ mb: 5 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography variant="h4" fontWeight={600}>
            Featured Products
          </Typography>
          <Button endIcon={<ArrowForward />} onClick={() => navigate('/products')}>
            View All
          </Button>
        </Box>
        <Grid container spacing={3}>
          {featuredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* WhatsApp Order Section */}
      <Paper
        sx={{
          p: 4,
          mb: 5,
          background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
          color: 'white',
          borderRadius: 3,
          textAlign: 'center',
        }}
      >
        <Typography variant="h4" gutterBottom fontWeight={600}>
          Order on WhatsApp
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9, mb: 3 }}>
          Get personalized assistance and place your order directly on WhatsApp
        </Typography>
        <Button
          variant="contained"
          size="large"
          startIcon={<WhatsApp sx={{ fontSize: 30 }} />}
          href="https://wa.me/919624446000"
          target="_blank"
          sx={{
            bgcolor: 'white',
            color: '#25D366',
            px: 4,
            py: 1.5,
            fontSize: '1.1rem',
            fontWeight: 'bold',
            '&:hover': {
              bgcolor: '#f5f5f5',
              transform: 'scale(1.05)',
            },
          }}
        >
          Order Now on WhatsApp
        </Button>
      </Paper>

      {/* Store Information */}
      <Paper
        sx={{
          p: 4,
          bgcolor: 'grey.50',
          borderRadius: 3,
        }}
      >
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h5" fontWeight={600} gutterBottom color="#C41E24">
              Yogi Imitation
            </Typography>
            <Typography variant="body1" paragraph>
              G 98, Sumeru City Mall,
              <br />
              Sudama Chowk, Mota Varachha,
              <br />
              Surat, Gujarat 394101
            </Typography>
            <Typography variant="body1">
              <strong>Phone:</strong> 09624446000
              <br />
              <strong>Business Hours:</strong> Open 24 Hours
            </Typography>
            <Button
              variant="contained"
              color="success"
              startIcon={<WhatsApp />}
              sx={{ mt: 2 }}
              href="https://wa.me/919624446000"
              target="_blank"
            >
              Contact on WhatsApp
            </Button>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ height: 300, overflow: 'hidden', borderRadius: 2 }}>
              <iframe
                title="Store Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.123456789!2d72.823456!3d21.173456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e123456789%3A0x123456789!2sSumeru%20City%20Mall!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default HomePage;