import React from 'react';
import { Stepper, Step, StepLabel, Box } from '@mui/material';

const steps = ['Shipping Address', 'Payment Method', 'Review Order'];

const CheckoutStepper = ({ activeStep }) => {
  return (
    <Box sx={{ mb: 4 }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

export default CheckoutStepper;