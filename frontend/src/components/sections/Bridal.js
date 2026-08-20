import React from 'react';
import { Box, Container, Typography, Grid, Card, CardMedia, Button } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const Bridal = () => {
  const navigate = useNavigate();

  const bridalItems = [
    {
      id: 'b1',
      name: 'Bridal Diamond Set',
      price: 8999,
      image: 'https://via.placeholder.com/400x400/C41E24/FFFFFF?text=Bridal+Set',
      tag: 'New Collection',
    },
    {
      id: 'b2',
      name: 'Royal Bridal Necklace',
      price: 6999,
      image: 'https://via.placeholder.com/400x400/FFD700/000000?text=Bridal+Necklace',
      tag: 'Best Seller',
    },
    {
      id: 'b3',
      name: 'Traditional Bridal Set',
      price: 7999,
      image: 'https://via.placeholder.com/400x400/C41E24/FFFFFF?text=Traditional+Bridal',
      tag: 'Limited Edition',
    },
  ];

  return (
    <Box sx={{ py: 6, bgcolor: '#FDF5F5' }}>
      <Container maxWidth="lg">
        <Box textAlign="center" sx={{ mb: 4 }}>
          <Typography
            variant="overline"
            sx={{ color: '#D4AF37', fontWeight: 600, letterSpacing: 2 }}
          >
            Bridal Collection
          </Typography>
          <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif' }}>
            Your Dream Wedding Look
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mt: 1 }}>
            Exquisite bridal jewelry designed to make your special day unforgettable
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {bridalItems.map((item) => (
            <Grid item xs={12} md={4} key={item.id}>
              <Card
                sx={{
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'scale(1.03)',
                  },
                }}
                onClick={() => navigate(`/product/${item.id}`)}
              >
                <CardMedia
                  component="img"
                  height="400"
                  image={item.image}
                  alt={item.name}
                  sx={{ objectFit: 'cover' }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    p: 3,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    color: 'white',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 16,
                      right: 16,
                      bgcolor: '#D4AF37',
                      color: 'white',
                      px: 2,
                      py: 0.5,
                      borderRadius: 2,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}
                  >
                    {item.tag}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {item.name}
                  </Typography>
                  <Typography variant="body1">₹{item.price}</Typography>
                  <Button
                    variant="contained"
                    size="small"
                    sx={{
                      mt: 1,
                      bgcolor: 'white',
                      color: '#C41E24',
                      '&:hover': {
                        bgcolor: '#f5f5f5',
                      },
                    }}
                  >
                    View Details
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box textAlign="center" mt={4}>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
            onClick={() => navigate('/products?category=Bridal Sets')}
            sx={{
              bgcolor: '#C41E24',
              px: 4,
            }}
          >
            Explore Bridal Collection
          </Button>
        </Box>
      </Container>
    </Box>
  );
};