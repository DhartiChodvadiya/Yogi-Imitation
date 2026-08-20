// Validation functions for forms

export const validateEmail = (email) => {
  if (!email) return 'Email is required';
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) return 'Invalid email address';
  return '';
};

export const validatePhone = (phone) => {
  if (!phone) return 'Phone number is required';
  const regex = /^[0-9]{10}$/;
  if (!regex.test(phone)) return 'Phone number must be 10 digits';
  return '';
};

export const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return '';
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return 'Please confirm your password';
  if (password !== confirmPassword) return 'Passwords do not match';
  return '';
};

export const validateName = (name) => {
  if (!name) return 'Name is required';
  if (name.length < 2) return 'Name must be at least 2 characters';
  return '';
};

export const validateAddress = (address) => {
  if (!address) return 'Address is required';
  if (address.length < 5) return 'Please enter a complete address';
  return '';
};

export const validatePincode = (pincode) => {
  if (!pincode) return 'Pincode is required';
  const regex = /^[0-9]{6}$/;
  if (!regex.test(pincode)) return 'Pincode must be 6 digits';
  return '';
};

export const validateCity = (city) => {
  if (!city) return 'City is required';
  return '';
};

export const validateState = (state) => {
  if (!state) return 'State is required';
  return '';
};