import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  Rating,
  Button,
  IconButton,
  Stack,
} from '@mui/material';
import { ShoppingCart, Favorite, FavoriteBorder } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart, onToggleWishlist, isWishlisted }) => {
  const navigate = useNavigate();
  
  const discountedPrice = product.price - (product.price * product.discount / 100);

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        cursor: 'pointer',
        '&:hover': { transform: 'scale(1.02)', transition: '0.2s' },
      }}
      onClick={() => navigate(`/product/${product._id}`)}
    >
      {product.discount > 0 && (
        <Chip
          label={`${product.discount}% OFF`}
          color="secondary"
          size="small"
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            zIndex: 1,
          }}
        />
      )}
      <CardMedia
        component="img"
        height="200"
        image={product.images?.[0] || '/placeholder.jpg'}
        alt={product.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom noWrap>
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {product.category}
        </Typography>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="h6" color="primary">
            ₹{discountedPrice.toFixed(2)}
          </Typography>
          {product.discount > 0 && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ textDecoration: 'line-through' }}
            >
              ₹{product.price}
            </Typography>
          )}
        </Box>
        <Box display="flex" alignItems="center" mt={1}>
          <Rating value={product.rating || 0} precision={0.5} size="small" readOnly />
          <Typography variant="caption" ml={1}>
            ({product.reviews?.length || 0})
          </Typography>
        </Box>
        <Stack direction="row" spacing={1} mt={2}>
          <Button
            variant="contained"
            size="small"
            fullWidth
            startIcon={<ShoppingCart />}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product._id);
            }}
          >
            Add to Cart
          </Button>
          <IconButton
            size="small"
            color="primary"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product._id);
            }}
          >
            {isWishlisted ? <Favorite color="error" /> : <FavoriteBorder />}
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ProductCard;