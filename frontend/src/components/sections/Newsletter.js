import React, { useState } from 'react';
import { Box, Container, Typography, TextField, Button, Paper, Snackbar, Alert } from '@mui/material';
import { Send } from '@mui/icons-material';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setOpenSnackbar(true);
      setEmail('');
    }
  };

  return (
    <Box sx={{ py: 6, bgcolor: '#1A1A1A' }}>
      <Container maxWidth="md">
        <Paper
          sx={{
            p: { xs: 3, md: 5 },
            background: 'linear-gradient(135deg, #C41E24 0%, #8A1418 100%)',
            borderRadius: 3,
            textAlign: 'center',
            color: 'white',
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontFamily: '"Playfair Display", serif',
              mb: 2,
              fontSize: { xs: '2rem', md: '2.5rem' },
            }}
          >
            Join Our Newsletter
          </Typography>
          <Typography variant="body1" sx={{ opacity: 0.9, mb: 3, maxWidth: 500, mx: 'auto' }}>
            Subscribe to get special offers, free giveaways, and exclusive deals
          </Typography>

          <form onSubmit={handleSubmit}>
            <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} gap={2}>
              <TextField
                fullWidth
                placeholder="Enter your email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                sx={{
                  bgcolor: 'white',
                  borderRadius: 1,
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': {
                      borderColor: 'transparent',
                    },
                  },
                }}
              />
              <Button
                type="submit"
                variant="contained"
                endIcon={<Send />}
                sx={{
                  bgcolor: '#D4AF37',
                  color: '#1A1A1A',
                  px: 4,
                  '&:hover': {
                    bgcolor: '#C4A030',
                  },
                }}
              >
                Subscribe
              </Button>
            </Box>
          </form>

          <Typography variant="caption" sx={{ display: 'block', mt: 2, opacity: 0.7 }}>
            No spam. Unsubscribe anytime.
          </Typography>
        </Paper>
      </Container>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setOpenSnackbar(false)}>
          Subscribed successfully! 🎉
        </Alert>
      </Snackbar>
    </Box>
  );
};