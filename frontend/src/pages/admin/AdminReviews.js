// frontend/src/pages/admin/AdminReviews.js

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Rating,
  Chip,
  IconButton,
  Button,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  TextField,
  InputAdornment,
  Stack,
  Card,
  CardContent,
  Grid,
} from '@mui/material';
import {
  Delete,
  Search,
  Refresh,
  Person,
} from '@mui/icons-material';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteDialog, setDeleteDialog] = useState({ 
    open: false, 
    productId: '', 
    reviewIndex: null 
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    fetchReviews();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [reviews, searchTerm]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('token');

      const response = await fetch('http://localhost:5000/api/products/admin/reviews', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Reviews fetched:', data);
        setReviews(data);
        setFilteredReviews(data);
      } else {
        console.error('Failed to fetch reviews');
        setReviews([]);
        setFilteredReviews([]);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
      setReviews([]);
      setFilteredReviews([]);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    if (!searchTerm) {
      setFilteredReviews(reviews);
      return;
    }

    const filtered = reviews.filter(review =>
      review.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.comment?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredReviews(filtered);
  };

  const handleDeleteReview = async () => {
    try {
      const token = sessionStorage.getItem('token');
      const { productId, reviewIndex } = deleteDialog;

      if (!productId || reviewIndex === undefined || reviewIndex === null) {
        console.error('❌ Missing productId or reviewIndex:', { productId, reviewIndex });
        alert('Error: Missing review or product ID');
        return;
      }

      console.log('🗑️ Deleting review at index:', { productId, reviewIndex });

      // Get the actual review from filtered reviews
      const reviewToDelete = filteredReviews[reviewIndex];
      if (!reviewToDelete) {
        alert('Review not found');
        return;
      }

      const response = await fetch(`http://localhost:5000/api/products/reviews/${productId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          reviewData: {
            userId: reviewToDelete.userId,
            comment: reviewToDelete.comment,
            rating: reviewToDelete.rating
          }
        })
      });

      console.log('📊 Response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Delete response:', data);

        // Remove from local state
        const newReviews = reviews.filter(r => {
          return !(r.userId === reviewToDelete.userId && r.comment === reviewToDelete.comment);
        });
        setReviews(newReviews);
        setDeleteDialog({ open: false, productId: '', reviewIndex: null });
        alert('Review deleted successfully');
      } else {
        const errorText = await response.text();
        console.error('❌ Delete error:', response.status, errorText);
        try {
          const errorData = JSON.parse(errorText);
          alert(errorData.error || 'Failed to delete review');
        } catch {
          alert('Failed to delete review. Status: ' + response.status);
        }
      }
    } catch (error) {
      console.error('Error deleting review:', error);
      alert('Failed to delete review: ' + error.message);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    try {
      const date = new Date(dateString);

      if (isNaN(date.getTime())) {
        console.log('Invalid date:', dateString);
        return 'Recent';
      }

      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const reviewDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

      if (reviewDate.getTime() === today.getTime()) {
        return 'Today';
      }

      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      if (reviewDate.getTime() === yesterday.getTime()) {
        return 'Yesterday';
      }

      return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      console.error('Date formatting error:', error);
      return 'Recent';
    }
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.charAt(0).toUpperCase();
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress sx={{ color: '#d4af37' }} />
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3} flexWrap="wrap">
        <Box>
          <Typography variant="h4" fontFamily="'Playfair Display', serif" fontWeight={700}>
            Product Reviews
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage all customer reviews
          </Typography>
        </Box>
        <Stack direction="row" spacing={2} sx={{ mt: { xs: 2, sm: 0 } }}>
          <TextField
            size="small"
            placeholder="Search reviews..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              )
            }}
            sx={{ width: { xs: '100%', sm: 250 } }}
          />
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={fetchReviews}
            sx={{ borderColor: '#d4af37', color: '#d4af37' }}
          >
            Refresh
          </Button>
        </Stack>
      </Box>

      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">Total Reviews</Typography>
              <Typography variant="h4" fontWeight={700}>{reviews.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">Average Rating</Typography>
              <Typography variant="h4" fontWeight={700}>
                {reviews.length > 0
                  ? (reviews.reduce((acc, r) => acc + (r.rating || 0), 0) / reviews.length).toFixed(1)
                  : '0'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography variant="subtitle2" color="text.secondary">Unique Products</Typography>
              <Typography variant="h4" fontWeight={700}>
                {new Set(reviews.map(r => r.productId)).size}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', overflowX: 'auto' }}>
        <Table>
          <TableHead sx={{ bgcolor: '#f8f5f0' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Product</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>User</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Rating</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Review</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 600, textAlign: 'center' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredReviews.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">No reviews found</Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredReviews.map((review, index) => {
                const reviewId = `review-${review.userId}-${review.createdAt}-${index}`;
                console.log('📝 Review data:', { reviewId, productId: review.productId, review });

                return (
                  <TableRow key={reviewId || `${review.productId}-${review.userId}-${index}`}>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1.5}>
                        <Avatar
                          src={review.productImage || ''}
                          variant="rounded"
                          sx={{ width: 40, height: 40, bgcolor: '#f0ebe5' }}
                        >
                          {review.productName?.charAt(0) || 'P'}
                        </Avatar>
                        <Typography variant="body2" fontWeight={500} noWrap sx={{ maxWidth: 120 }}>
                          {review.productName || 'Unknown Product'}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <Avatar sx={{ width: 28, height: 28, bgcolor: '#d4af37', fontSize: '12px' }}>
                          {getInitials(review.userName)}
                        </Avatar>
                        <Box>
                          <Typography variant="body2" fontWeight={500}>
                            {review.userName || 'Unknown User'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
                            {review.userEmail || ''}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Rating value={review.rating || 0} readOnly size="small" />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ maxWidth: 200, wordBreak: 'break-word' }}>
                        {review.comment || 'No comment'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {formatDate(review.createdAt)}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => {
                          console.log('🖱️ Delete clicked for review at index:', index);
                          setDeleteDialog({
                            open: true,
                            productId: review.productId,
                            reviewIndex: index
                          });
                        }}
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, productId: '', reviewIndex: null })}>
        <DialogTitle>Delete Review</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this review? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, productId: '', reviewIndex: null })}>
            Cancel
          </Button>
          <Button
            onClick={handleDeleteReview}
            color="error"
            variant="contained"
          >
            DELETE
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminReviews;