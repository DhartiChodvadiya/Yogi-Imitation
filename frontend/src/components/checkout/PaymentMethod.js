import React from 'react';
import {
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Paper,
} from '@mui/material';

const PaymentMethod = ({ value, onChange }) => {
  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Payment Method
      </Typography>
      <Paper sx={{ p: 2 }}>
        <RadioGroup value={value} onChange={onChange} name="paymentMethod">
          <FormControlLabel
            value="cod"
            control={<Radio />}
            label="Cash on Delivery"
          />
          <FormControlLabel
            value="online"
            control={<Radio />}
            label="Online Payment (UPI, Cards, Net Banking)"
          />
        </RadioGroup>
      </Paper>
    </Box>
  );
};

export default PaymentMethod;