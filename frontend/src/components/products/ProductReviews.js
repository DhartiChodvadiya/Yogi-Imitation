// frontend/src/components/products/ProductReviews.js
import React, { useState } from 'react';
import {
  Box,
  Typography,
  Rating,
  TextField,
  Button,
  Paper,
  Avatar,
  Divider,
  Stack,
} from '@mui/material';

const ProductReviews = ({ productId, reviews = [], onReviewAdded }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isAuthenticated = !!sessionStorage.getItem('token');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to leave a review');
      return;
    }

    setSubmitting(true);
    try {
      const token = sessionStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/products/${productId}/review`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ rating, comment })
      });

      if (response.ok) {
        setRating(0);
        setComment('');
        if (onReviewAdded) {
          onReviewAdded();
        }
        alert('Review submitted successfully! ✅');
      } else {
        throw new Error('Failed to submit review');
      }
    } catch (error) {
      console.error('Failed to submit review:', error);
      alert('Failed to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Helper function to format date properly
  const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return 'Recent';
      return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'Recent';
    }
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h6" gutterBottom>
        Customer Reviews ({reviews?.length || 0})
      </Typography>

      {isAuthenticated ? (
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="subtitle1" gutterBottom>
            Write a Review
          </Typography>
          <form onSubmit={handleSubmit}>
            <Box sx={{ mb: 2 }}>
              <Rating
                value={rating}
                onChange={(e, newValue) => setRating(newValue)}
                size="large"
              />
            </Box>
            <TextField
              fullWidth
              multiline
              rows={3}
              placeholder="Share your experience with this product..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Button
              type="submit"
              variant="contained"
              disabled={submitting || rating === 0 || !comment}
              sx={{
                bgcolor: '#1a1a1a',
                '&:hover': { bgcolor: '#d4af37', color: '#1a1a1a' },
              }}
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </Button>
          </form>
        </Paper>
      ) : (
        <Paper sx={{ p: 3, mb: 3, textAlign: 'center' }}>
          <Typography variant="body1" color="text.secondary">
            Please <a href="/login" style={{ color: '#d4af37' }}>login</a> to leave a review
          </Typography>
        </Paper>
      )}

      {reviews?.length === 0 ? (
        <Typography color="text.secondary">
          No reviews yet. Be the first to review!
        </Typography>
      ) : (
        reviews?.map((review, index) => (
          <Box key={index}>
            <Box sx={{ py: 2 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ bgcolor: '#d4af37' }}>
                  {review.userName?.charAt(0) || review.userId?.charAt(0) || 'U'}
                </Avatar>
                <Box>
                  <Typography variant="subtitle2">
                    {review.userName || review.userId || 'User'}
                  </Typography>
                  <Rating value={review.rating} size="small" readOnly />
                </Box>
              </Stack>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {review.comment}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {formatDate(review.createdAt)}
              </Typography>
            </Box>
            {index < reviews.length - 1 && <Divider />}
          </Box>
        ))
      )}
    </Box>
  );
};

export default ProductReviews;