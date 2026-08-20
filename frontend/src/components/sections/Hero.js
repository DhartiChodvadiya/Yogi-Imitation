import React from 'react';
import { Box, Container, Typography, Button, Stack } from '@mui/material';
import { ArrowForward, WhatsApp } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

export const Hero = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #C41E24 0%, #8A1418 50%, #5A0E12 100%)',
        color: 'white',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 600 }}>
          <Typography
            variant="overline"
            sx={{
              color: '#D4AF37',
              letterSpacing: 2,
              fontWeight: 600,
              mb: 2,
              display: 'block',
            }}
          >
            YOGI IMITATION
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '4rem' },
              fontWeight: 700,
              fontFamily: '"Playfair Display", serif',
              mb: 2,
              lineHeight: 1.1,
            }}
          >
            Luxury Looks,
            <br />
            <span style={{ color: '#D4AF37' }}>Affordable Style</span>
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 400,
              opacity: 0.9,
              mb: 4,
              maxWidth: 500,
              lineHeight: 1.8,
            }}
          >
            Hand-finished imitation jewelry crafted for modern fashion lovers. 
            Bridal, traditional & modern collections.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForward />}
              onClick={() => navigate('/products')}
              sx={{
                bgcolor: '#D4AF37',
                color: '#1A1A1A',
                '&:hover': {
                  bgcolor: '#C4A030',
                },
                px: 4,
                py: 1.5,
              }}
            >
              Explore Collection
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<WhatsApp />}
              href="https://wa.me/919624446000"
              target="_blank"
              sx={{
                borderColor: 'rgba(255,255,255,0.5)',
                color: 'white',
                '&:hover': {
                  borderColor: 'white',
                  bgcolor: 'rgba(255,255,255,0.1)',
                },
                px: 4,
                py: 1.5,
              }}
            >
              Order on WhatsApp
            </Button>
          </Stack>
          
          <Box display="flex" gap={4} mt={4}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#D4AF37' }}>
                500+
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                Products
              </Typography>
            </Box>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#D4AF37' }}>
                1000+
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                Happy Customers
              </Typography>
            </Box>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#D4AF37' }}>
                24/7
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                Support
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
