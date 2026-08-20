import React from 'react';
import { Box, Container, Typography, Grid, Rating, Avatar, Paper } from '@mui/material';
import { FormatQuote } from '@mui/icons-material';

export const Reviews = () => {
  const reviews = [
    {
      id: 1,
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      comment: 'Absolutely stunning pieces! The craftsmanship is incredible. I bought the bridal set for my wedding and everyone complimented it.',
      avatar: 'P',
      image: 'https://via.placeholder.com/80/FFD700/FFFFFF?text=PS',
    },
    {
      id: 2,
      name: 'Ananya Patel',
      location: 'Surat',
      rating: 5,
      comment: 'Best imitation jewelry I have ever purchased. The quality is amazing and it looks exactly like real gold. Highly recommend!',
      avatar: 'A',
      image: 'https://via.placeholder.com/80/C41E24/FFFFFF?text=AP',
    },
    {
      id: 3,
      name: 'Meera Reddy',
      location: 'Hyderabad',
      rating: 4,
      comment: 'Beautiful designs at affordable prices. The delivery was quick and packaging was excellent. Will definitely order again!',
      avatar: 'M',
      image: 'https://via.placeholder.com/80/D4AF37/FFFFFF?text=MR',
    },
  ];

  return (
    <Box sx={{ py: 6, bgcolor: '#FAFAFA' }}>
      <Container maxWidth="lg">
        <Box textAlign="center" sx={{ mb: 4 }}>
          <Typography
            variant="overline"
            sx={{ color: '#D4AF37', fontWeight: 600, letterSpacing: 2 }}
          >
            Testimonials
          </Typography>
          <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif' }}>
            What Our Customers Say
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {reviews.map((review) => (
            <Grid item xs={12} md={4} key={review.id}>
              <Paper
                sx={{
                  p: 3,
                  height: '100%',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
                  },
                }}
              >
                <FormatQuote
                  sx={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    fontSize: 40,
                    color: 'rgba(196, 30, 36, 0.1)',
                  }}
                />
                <Box display="flex" alignItems="center" gap={2} mb={2}>
                  <Avatar
                    src={review.image}
                    sx={{
                      width: 56,
                      height: 56,
                      bgcolor: '#C41E24',
                      color: 'white',
                    }}
                  >
                    {review.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                      {review.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {review.location}
                    </Typography>
                  </Box>
                </Box>
                <Rating value={review.rating} readOnly sx={{ mb: 2 }} />
                <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                  "{review.comment}"
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};