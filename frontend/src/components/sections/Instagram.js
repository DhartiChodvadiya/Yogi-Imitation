import React from 'react';
import { Box, Container, Typography, Grid, Card, CardMedia, IconButton, Button } from '@mui/material';
import { Instagram as InstagramIcon } from '@mui/icons-material';

export const Instagram = () => {
  const posts = [
    { id: 1, image: 'https://via.placeholder.com/300x300/C41E24/FFFFFF?text=Insta+1' },
    { id: 2, image: 'https://via.placeholder.com/300x300/FFD700/000000?text=Insta+2' },
    { id: 3, image: 'https://via.placeholder.com/300x300/C41E24/FFFFFF?text=Insta+3' },
    { id: 4, image: 'https://via.placeholder.com/300x300/FFD700/000000?text=Insta+4' },
    { id: 5, image: 'https://via.placeholder.com/300x300/C41E24/FFFFFF?text=Insta+5' },
    { id: 6, image: 'https://via.placeholder.com/300x300/FFD700/000000?text=Insta+6' },
  ];

  return (
    <Box sx={{ py: 6, bgcolor: 'white' }}>
      <Container maxWidth="lg">
        <Box textAlign="center" sx={{ mb: 4 }}>
          <Typography
            variant="overline"
            sx={{ color: '#D4AF37', fontWeight: 600, letterSpacing: 2 }}
          >
            Follow Us
          </Typography>
          <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif' }}>
            @YogiImitation
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
            Tag us in your photos for a chance to be featured
          </Typography>
        </Box>

        <Grid container spacing={2}>
          {posts.map((post) => (
            <Grid item xs={6} sm={4} md={2} key={post.id}>
              <Card
                sx={{
                  position: 'relative',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  borderRadius: 2,
                  '&:hover': {
                    transform: 'scale(1.05)',
                    transition: 'transform 0.3s ease',
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={post.image}
                  alt="Instagram post"
                  sx={{ objectFit: 'cover' }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bgcolor: 'rgba(0,0,0,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    '&:hover': {
                      opacity: 1,
                      transition: 'opacity 0.3s ease',
                    },
                  }}
                >
                  <IconButton sx={{ color: 'white' }}>
                    <InstagramIcon sx={{ fontSize: 40 }} />
                  </IconButton>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box textAlign="center" mt={3}>
          <Button
            variant="outlined"
            startIcon={<InstagramIcon />}
            href="https://instagram.com/yogiimitation"
            target="_blank"
            sx={{ borderColor: '#C41E24', color: '#C41E24' }}
          >
            Follow on Instagram
          </Button>
        </Box>
      </Container>
    </Box>
  );
};
