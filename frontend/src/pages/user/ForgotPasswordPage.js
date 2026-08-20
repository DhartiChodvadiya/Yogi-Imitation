// frontend/src/pages/user/ForgotPasswordPage.js

import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Container,
  Alert,
  Link,
  CircularProgress,
  Stepper,
  Step,
  StepLabel,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff, Email, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const ForgotPasswordPage = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [method, setMethod] = useState('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [otpAttempts, setOtpAttempts] = useState(0);

  // ✅ Timer state
  const [timeLeft, setTimeLeft] = useState(180);
  const [timerActive, setTimerActive] = useState(false);
  const timerRef = useRef(null);

  const navigate = useNavigate();
  const inputRefs = useRef([]);

  const steps = ['Enter Email', 'Verify OTP', 'Reset Password'];

  // ✅ Timer effect
  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setTimerActive(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [timerActive, timeLeft]);

  // ✅ Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // ✅ Start timer
  const startTimer = () => {
    setTimeLeft(180);
    setTimerActive(true);
  };

  // ✅ Reset timer
  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    setTimeLeft(180);
    setTimerActive(false);
  };

  // ✅ Handle OTP input change
  const handleOtpChange = (index, value) => {
    // Only allow numbers
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(0, 1);
    setOtp(newOtp);

    // Auto-move to next box
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  // ✅ Handle backspace key
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // ✅ Handle paste event
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text/plain').slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const digits = pastedData.split('');
      const newOtp = [...otp];
      digits.forEach((digit, i) => {
        if (i < 6) newOtp[i] = digit;
      });
      setOtp(newOtp);
      // Focus on the last filled box
      const lastIndex = Math.min(digits.length, 5);
      if (inputRefs.current[lastIndex]) {
        inputRefs.current[lastIndex].focus();
      }
    }
  };

  const handleSendOTP = async () => {
    if (!email) {
      setError('Please enter your email address');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('OTP sent successfully to your email!');
        setActiveStep(1);
        setOtp(['', '', '', '', '', '']);
        startTimer(); // ✅ Start timer
        setTimeout(() => {
          if (inputRefs.current[0]) inputRefs.current[0].focus();
        }, 100);
      } else {
        setError(data.error || 'Failed to send OTP');
      }
    } catch (error) {
      console.error('Error sending OTP:', error);
      setError('Failed to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    const otpValue = otp.join('');
    
    if (otpValue.length !== 6) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, otp: otpValue }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('OTP verified successfully!');
        resetTimer(); // ✅ Stop timer on success
        setActiveStep(2);
      } else {
        setError(data.error || 'Invalid OTP');
        setOtpAttempts(prev => prev + 1);
        setOtp(['', '', '', '', '', '']);
        if (inputRefs.current[0]) inputRefs.current[0].focus();
      }
    } catch (error) {
      console.error('Error verifying OTP:', error);
      setError('Failed to verify OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    const otpValue = otp.join('');

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          otp: otpValue,
          newPassword
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Password reset successfully!');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError(data.error || 'Failed to reset password');
      }
    } catch (error) {
      console.error('Error resetting password:', error);
      setError('Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setResendLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/resend-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('New OTP sent successfully!');
        setOtp(['', '', '', '', '', '']);
        resetTimer(); // ✅ Reset timer before starting new one
        startTimer(); // ✅ Start new timer
        if (inputRefs.current[0]) inputRefs.current[0].focus();
      } else {
        setError(data.error || 'Failed to resend OTP');
      }
    } catch (error) {
      console.error('Error resending OTP:', error);
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setResendLoading(false);
    }
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
              Enter your email address to receive the OTP.
            </Typography>

            <TextField
              fullWidth
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              required
              placeholder="your@email.com"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: '#999' }} />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              fullWidth
              variant="contained"
              onClick={handleSendOTP}
              disabled={loading}
              sx={{
                mt: 3,
                py: 1.5,
                bgcolor: '#d4af37',
                color: '#1a1a1a',
                '&:hover': { bgcolor: '#c4a030' },
                '&:disabled': { bgcolor: '#ccc' },
              }}
            >
              {loading ? <CircularProgress size={24} sx={{ color: '#1a1a1a' }} /> : 'Send OTP'}
            </Button>
          </Box>
        );

      case 1:
        const isExpired = timeLeft === 0;
        return (
          <Box>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
              Enter the verification code sent to your email
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
              <strong>{email}</strong>
            </Typography>

            {/* ✅ Timer Display */}
            <Box sx={{ textAlign: 'center', mb: 2 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  color: isExpired ? '#d32f2f' : timeLeft < 30 ? '#d32f2f' : '#666',
                }}
              >
                {isExpired ? (
                  ' OTP Expired!'
                ) : (
                  <>
                    {formatTime(timeLeft)} remaining
                  </>
                )}
              </Typography>
            </Box>

            {/* ✅ OTP INPUT BOXES - Square shape with black border */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: 1.5,
                mb: 3,
              }}
              onPaste={handlePaste}
            >
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  disabled={isExpired}
                  style={{
                    width: '35px',
                    height: '35px',
                    textAlign: 'center',
                    fontSize: '16px',
                    fontWeight: '600',
                    border: isExpired ? '2px solid #d32f2f' : '2px solid #000000',
                    borderRadius: '4px',
                    outline: 'none',
                    background: isExpired ? '#f5f5f5' : '#ffffff',
                    color: isExpired ? '#999' : '#1a1a1a',
                    cursor: isExpired ? 'not-allowed' : 'text',
                  }}
                  autoFocus={index === 0 && !isExpired}
                />
              ))}
            </Box>

            <Typography variant="caption" color="textSecondary" sx={{ display: 'block', textAlign: 'center', mb: 2 }}>
              {otpAttempts}/3 attempts used
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
              <Button
                variant="text"
                onClick={handleResendOTP}
                disabled={resendLoading || timerActive}
                sx={{ color: '#d4af37' }}
              >
                {resendLoading ? <CircularProgress size={20} /> : 'Resend OTP'}
              </Button>
              <Button
                variant="text"
                onClick={() => {
                  setActiveStep(0);
                  resetTimer();
                }}
                sx={{ color: '#666' }}
              >
                Change Email
              </Button>
            </Box>

            <Button
              fullWidth
              variant="contained"
              onClick={handleVerifyOTP}
              disabled={loading || isExpired}
              sx={{
                mt: 2,
                py: 1.5,
                bgcolor: isExpired ? '#ccc' : '#d4af37',
                color: isExpired ? '#666' : '#1a1a1a',
                '&:hover': { bgcolor: isExpired ? '#ccc' : '#c4a030' },
                '&:disabled': { bgcolor: '#ccc' },
              }}
            >
              {loading ? <CircularProgress size={24} sx={{ color: '#1a1a1a' }} /> : 'Verify OTP'}
            </Button>
          </Box>
        );

      case 2:
        return (
          <Box>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
              Enter the verification code and create a new password.
            </Typography>

            {/* ✅ OTP INPUT BOXES - Square shape with black border (readonly in reset step) */}
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: 1.5,
                mb: 3,
              }}
            >
              {otp.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  value={digit}
                  readOnly
                  style={{
                    width: '35px',
                    height: '35px',
                    textAlign: 'center',
                    fontSize: '16px',
                    fontWeight: '600',
                    border: '2px solid #000000',
                    borderRadius: '4px',
                    background: '#f5f5f5',
                    color: '#1a1a1a',
                    cursor: 'not-allowed',
                  }}
                />
              ))}
            </Box>

            <TextField
              fullWidth
              label="New Password"
              type={showPassword ? 'text' : 'password'}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              margin="normal"
              required
              placeholder="Enter new password"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              helperText="Minimum 8 characters with uppercase, lowercase, number & special character"
            />

            <TextField
              fullWidth
              label="Confirm New Password"
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              margin="normal"
              required
              placeholder="Confirm your new password"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                      {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              fullWidth
              variant="contained"
              onClick={handleResetPassword}
              disabled={loading}
              sx={{
                mt: 3,
                py: 1.5,
                bgcolor: '#d4af37',
                color: '#1a1a1a',
                '&:hover': { bgcolor: '#c4a030' },
                '&:disabled': { bgcolor: '#ccc' },
              }}
            >
              {loading ? <CircularProgress size={24} sx={{ color: '#1a1a1a' }} /> : 'Reset Password'}
            </Button>
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, mb: 8 }}>
        <Paper sx={{ p: 4, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <IconButton onClick={() => navigate('/login')} sx={{ mr: 1 }}>
              <ArrowBack />
            </IconButton>
            <Typography variant="h5" sx={{ fontWeight: 600, fontFamily: "'Playfair Display', serif" }}>
              Forgot Password
            </Typography>
          </Box>

          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>
              {success}
            </Alert>
          )}

          {getStepContent(activeStep)}

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="textSecondary">
              Remember your password?{' '}
              <Link href="/login" underline="hover" sx={{ color: '#d4af37', cursor: 'pointer' }}>
                Back to Login
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default ForgotPasswordPage;