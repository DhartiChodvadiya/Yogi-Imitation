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
  Paper,
} from '@mui/material';
import { ArrowForward } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { categoryAPI } from '../../services/api';

export const Categories = () => {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await categoryAPI.getAll();
      setCategories(response.data);
    } catch (error) {
      // Fallback data
      setCategories([
        { name: 'Necklaces', icon: '', count: 45 },
        { name: 'Earrings', icon: '', count: 52 },
        { name: 'Bangles', icon: '', count: 38 },
        { name: 'Rings', icon: '', count: 30 },
        { name: 'Bridal Sets', icon: '', count: 25 },
        { name: 'Mangalsutra', icon: '', count: 20 },
        { name: 'Anklets', icon: '', count: 15 },
        { name: 'Hair Accessories', icon: '', count: 18 },
      ]);
    }
  };

  return (
    <Box sx={{ py: 6, bgcolor: 'white' }}>
      <Container maxWidth="lg">
        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Box>
            <Typography
              variant="overline"
              sx={{ color: '#D4AF37', fontWeight: 600, letterSpacing: 2 }}
            >
              Shop by Category
            </Typography>
            <Typography variant="h3" sx={{ fontFamily: '"Playfair Display", serif' }}>
              Find Your Style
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
          {categories.slice(0, 8).map((category) => (
            <Grid item xs={6} sm={4} md={3} key={category.name}>
              <Paper
                sx={{
                  p: 3,
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                    bgcolor: '#C41E24',
                    color: 'white',
                  },
                }}
                onClick={() => navigate(`/products?category=${category.name}`)}
              >
                <Typography variant="h2" sx={{ fontSize: '3rem', mb: 1 }}>
                  {category.icon || '📿'}
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  {category.name}
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>
                  {category.count || 0} Products
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Box textAlign="center" mt={3} sx={{ display: { xs: 'block', md: 'none' } }}>
          <Button
            endIcon={<ArrowForward />}
            onClick={() => navigate('/products')}
          >
            View All Categories
          </Button>
        </Box>
      </Container>
    </Box>
  );
};