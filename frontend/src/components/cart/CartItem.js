import React from 'react';
import {
  TableCell,
  TableRow,
  Typography,
  IconButton,
  TextField,
  Stack,
} from '@mui/material';
import { Delete, Add, Remove } from '@mui/icons-material';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <TableRow>
      <TableCell>
        <Typography variant="body2">{item.productId}</Typography>
      </TableCell>
      <TableCell align="center">₹{item.price}</TableCell>
      <TableCell align="center">
        <Stack direction="row" spacing={1} justifyContent="center">
          <IconButton
            size="small"
            onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
          >
            <Remove />
          </IconButton>
          <TextField
            size="small"
            value={item.quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              if (val > 0) onUpdateQuantity(item.productId, val);
            }}
            sx={{ width: 60 }}
            inputProps={{ min: 1 }}
          />
          <IconButton
            size="small"
            onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
          >
            <Add />
          </IconButton>
        </Stack>
      </TableCell>
      <TableCell align="center">₹{item.price * item.quantity}</TableCell>
      <TableCell align="center">
        <IconButton color="error" onClick={() => onRemove(item.productId)}>
          <Delete />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

export default CartItem;