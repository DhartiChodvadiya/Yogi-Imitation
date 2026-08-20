import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Button,
  IconButton,
} from '@mui/material';
import { Delete, ShoppingCart } from '@mui/icons-material';

const WishlistItem = ({ product, onMoveToCart, onRemove }) => {
  return (
    <Card>
      <CardMedia
        component="img"
        height="200"
        image={product.images?.[0] || '/placeholder.jpg'}
        alt={product.name}
      />
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          ₹{product.price}
        </Typography>
        <Box display="flex" gap={1} mt={2}>
          <Button
            variant="contained"
            size="small"
            startIcon={<ShoppingCart />}
            onClick={() => onMoveToCart(product._id)}
          >
            Move to Cart
          </Button>
          <IconButton color="error" onClick={() => onRemove(product._id)}>
            <Delete />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default WishlistItem;