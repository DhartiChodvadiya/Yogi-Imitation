// frontend/src/components/products/ProductFilter.js
import React from 'react';
import {
  Paper,
  Grid,
  TextField,
  MenuItem,
  Button,
  Box,
} from '@mui/material';

const ProductFilter = ({
  searchTerm,
  setSearchTerm,
  category,
  setCategory,
  sortBy,
  setSortBy,
  categories,
  onSearch,
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  // Get unique categories
  const getUniqueCategories = () => {
    if (!categories || categories.length === 0) return [];
    const uniqueNames = new Set();
    categories.forEach(cat => {
      const name = typeof cat === 'string' ? cat : cat.name;
      if (name) uniqueNames.add(name);
    });
    return Array.from(uniqueNames);
  };

  const uniqueCategories = getUniqueCategories();

  return (
    <Paper sx={{ p: 3, mb: 4 }}>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Search Products"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              size="small"
              placeholder="Search by name..."
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              select
              label="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              size="small"
            >
              <MenuItem value="">All Categories</MenuItem>
              {uniqueCategories.map((catName) => (
                <MenuItem key={catName} value={catName}>
                  {catName}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              select
              label="Sort By"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              size="small"
            >
              <MenuItem value="">Default</MenuItem>
              <MenuItem value="low_to_high">Price: Low to High</MenuItem>
              <MenuItem value="high_to_low">Price: High to Low</MenuItem>
              <MenuItem value="newest">Newest First</MenuItem>
              <MenuItem value="popular">Most Popular</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} md={2}>
            <Button 
              fullWidth 
              type="submit" 
              variant="contained"
              sx={{
                bgcolor: '#1a1a1a',
                '&:hover': {
                  bgcolor: '#d4af37',
                  color: '#1a1a1a',
                },
                height: '40px',
                fontWeight: 600,
              }}
            >
              Search
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default ProductFilter;