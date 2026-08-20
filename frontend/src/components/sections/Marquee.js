import React from 'react';
import { Box, Typography } from '@mui/material';

export const Marquee = () => {
  const items = [
    '✨ Free Shipping on orders above ₹999',
    '💎 Premium Quality Imitation Jewelry',
    '🎉 10% Off on First Order',
    '📦 24/7 Customer Support',
    '🌟 Bridal Collection Available',
  ];

  return (
    <Box
      sx={{
        bgcolor: '#F5F5F5',
        py: 1.5,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        borderBottom: '1px solid #eee',
      }}
    >
      <Box
        sx={{
          display: 'inline-block',
          animation: 'marquee 25s linear infinite',
          '@keyframes marquee': {
            '0%': { transform: 'translateX(100%)' },
            '100%': { transform: 'translateX(-100%)' },
          },
        }}
      >
        {items.map((item, index) => (
          <Typography
            key={index}
            component="span"
            sx={{
              mx: 4,
              fontSize: '0.9rem',
              fontWeight: 500,
              color: '#333',
            }}
          >
            {item}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};