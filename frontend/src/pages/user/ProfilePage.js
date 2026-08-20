// frontend/src/pages/user/ProfilePage.js

import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Container,
  Alert,
  Grid,
  Divider,
  Avatar,
  Chip,
  IconButton,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  InputAdornment,
  Fade,
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  LocationOn,
  CalendarToday,
  Edit,
  Save,
  Cancel,
  ShoppingBag,
  Favorite,
  Logout,
  Settings,
  Help,
  Security,
  Star,
  Shield,
  Mail,
  Phone as PhoneIcon,
  Close,
  Home,
  City,
  PinDrop,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

function ProfilePage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    orders: 0,
    wishlist: 0,
  });

  useEffect(() => {
    fetchUserProfile();
    fetchUserStats();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await fetch('http://localhost:5000/api/auth/profile', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log('📊 User profile data:', data);
        console.log('📊 createdAt:', data.createdAt);
        console.log('📊 typeof createdAt:', typeof data.createdAt);
        setUser(data);
        setEditData(data);
      } else if (response.status === 401) {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        navigate('/login');
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserStats = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) return;

      const ordersResponse = await fetch('http://localhost:5000/api/orders', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (ordersResponse.ok) {
        const orders = await ordersResponse.json();
        setStats(prev => ({ ...prev, orders: orders.length || 0 }));
      }

      const wishlistResponse = await fetch('http://localhost:5000/api/wishlist', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      if (wishlistResponse.ok) {
        const wishlist = await wishlistResponse.json();
        setStats(prev => ({ ...prev, wishlist: wishlist.items?.length || 0 }));
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const handleEditToggle = () => {
    if (isEditing) {
      setEditData(user);
    }
    setIsEditing(!isEditing);
    setError('');
    setSuccess('');
  };

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setError('Please login first');
        return;
      }

      const updateData = {
        fullName: editData.fullName,
        phone: editData.phone,
        address: editData.address,
        city: editData.city,
        state: editData.state,
        zipcode: editData.zipcode,
      };

      console.log('📤 Updating profile with:', updateData);

      const response = await fetch('http://localhost:5000/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updateData),
      });

      const data = await response.json();
      console.log('📥 Update response:', data);

      if (response.ok) {
        setUser(data);
        sessionStorage.setItem('user', JSON.stringify(data));
        setIsEditing(false);
        setSuccess('Profile updated successfully!');
        setTimeout(() => setSuccess(''), 3000);
        window.dispatchEvent(new Event('userUpdated'));
      } else {
        setError(data.error || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Failed to save profile:', error);
      setError('Something went wrong. Please try again.');
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) {
      console.log('❌ No date provided');
      return 'N/A';
    }

    try {
      console.log('📅 Formatting date:', dateValue);
      console.log('📅 Type:', typeof dateValue);

      let date;

      if (typeof dateValue === 'object' && dateValue !== null) {
        if (dateValue.$date) {
          date = new Date(dateValue.$date);
        }
        else if (dateValue._bsontype === 'Date' || dateValue.toString) {
          const str = dateValue.toString();
          if (str.includes('GMT') || str.includes('UTC')) {
            date = new Date(str);
          } else {
            const timestamp = dateValue.getTime ? dateValue.getTime() : Date.parse(str);
            date = new Date(timestamp);
          }
        }
        else {
          const str = JSON.stringify(dateValue);
          const parsed = Date.parse(str);
          if (!isNaN(parsed)) {
            date = new Date(parsed);
          } else {
            date = new Date();
          }
        }
      }
      else if (typeof dateValue === 'string') {
        date = new Date(dateValue);
      }
      else if (typeof dateValue === 'number') {
        date = new Date(dateValue);
      }
      else if (dateValue instanceof Date) {
        date = dateValue;
      }
      else {
        date = new Date();
      }

      if (isNaN(date.getTime())) {
        console.log('❌ Invalid date after parsing:', dateValue);
        return 'N/A';
      }

      const formattedDate = date.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      });

      console.log('✅ Formatted date:', formattedDate);
      return formattedDate;

    } catch (e) {
      console.error('❌ Date parsing error:', e);
      return 'N/A';
    }
  };

  const handleLogout = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (token) {
        await fetch('http://localhost:5000/api/auth/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    window.dispatchEvent(new Event('userUpdated'));
    navigate('/');
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
          <Box sx={{ textAlign: 'center' }}>
            <Box sx={{
              display: 'inline-block',
              width: '40px',
              height: '40px',
              border: '3px solid #f3f3f3',
              borderTop: '3px solid #d4af37',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }} />
            <Typography sx={{ mt: 2, color: '#666' }}>Loading profile...</Typography>
          </Box>
        </Box>
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </Container>
    );
  }

  if (!user) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h5" gutterBottom>Please login to view your profile</Typography>
          <Button
            variant="contained"
            onClick={() => navigate('/login')}
            sx={{
              mt: 2,
              bgcolor: '#d4af37',
              color: '#1a1a1a',
              '&:hover': { bgcolor: '#c4a030' }
            }}
          >
            Login
          </Button>
        </Box>
      </Container>
    );
  }

  const memberSince = formatDate(user.createdAt);

  return (
    <Box sx={{ bgcolor: '#f5f0eb', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg" sx={{ maxWidth: '1200px !important' }}>
        <Box sx={{ display: 'flex', gap: 4, flexDirection: { xs: 'column', md: 'row' }, alignItems: 'flex-start' }}>
          {/* LEFT COLUMN - Profile Card (2nd Image) */}
          <Box sx={{ width: { xs: '100%', md: '30%' }, flexShrink: 0 }}>
            <Paper sx={{
              borderRadius: 4,
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}>
              <Box sx={{
                p: 4,
                textAlign: 'center',
                background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
              }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    margin: '0 auto',
                    bgcolor: '#d4af37',
                    color: '#1a1a1a',
                    fontSize: 40,
                    fontWeight: 700,
                    border: '3px solid #d4af37',
                    boxShadow: '0 8px 30px rgba(212,175,55,0.3)',
                  }}
                >
                  {user.fullName?.charAt(0) || 'U'}
                </Avatar>

                <Typography variant="h5" sx={{ mt: 2, fontWeight: 600, color: 'white' }}>
                  {user.fullName || 'User'}
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  {user.email}
                </Typography>
                <Chip
                  label={`Member since ${memberSince}`}
                  size="small"
                  sx={{
                    mt: 1.5,
                    bgcolor: 'rgba(212,175,55,0.2)',
                    color: '#d4af37',
                    border: '1px solid rgba(212,175,55,0.3)',
                  }}
                  icon={<CalendarToday sx={{ fontSize: 14 }} />}
                />
              </Box>

              <Box sx={{ p: 1 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      p: 2,
                      bgcolor: '#f8f5f0',
                      borderRadius: 2,
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': { bgcolor: '#f0ebe5', transform: 'translateY(-2px)' }
                    }}
                    onClick={() => navigate('/orders')}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <ShoppingBag sx={{ color: '#d4af37', fontSize: 24 }} />
                      <Typography variant="body1" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                        Orders
                      </Typography>
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#d4af37' }}>
                      {stats.orders}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      p: 2,
                      bgcolor: '#f8f5f0',
                      borderRadius: 2,
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': { bgcolor: '#f0ebe5', transform: 'translateY(-2px)' }
                    }}
                    onClick={() => navigate('/wishlist')}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Favorite sx={{ color: '#d4af37', fontSize: 24 }} />
                      <Typography variant="body1" sx={{ fontWeight: 500, color: '#1a1a1a' }}>
                        Wishlist
                      </Typography>
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#d4af37' }}>
                      {stats.wishlist}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<ShoppingBag />}
                    onClick={() => navigate('/orders')}
                    sx={{
                      bgcolor: '#d4af37',
                      color: '#1a1a1a',
                      borderRadius: 2,
                      py: 1.5,
                      fontWeight: 600,
                      '&:hover': { bgcolor: '#c4a030' },
                    }}
                  >
                    My Orders
                  </Button>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Favorite />}
                    onClick={() => navigate('/wishlist')}
                    sx={{
                      borderColor: '#d4af37',
                      color: '#d4af37',
                      borderRadius: 2,
                      py: 1.5,
                      fontWeight: 600,
                      '&:hover': {
                        borderColor: '#c4a030',
                        bgcolor: 'rgba(212,175,55,0.05)',
                      },
                    }}
                  >
                    Wishlist
                  </Button>
                  <Button
                    fullWidth
                    variant="text"
                    startIcon={<Logout />}
                    onClick={handleLogout}
                    sx={{
                      color: '#c62828',
                      borderRadius: 2,
                      py: 1.5,
                      fontWeight: 600,
                      '&:hover': {
                        bgcolor: 'rgba(198,40,40,0.05)',
                      },
                    }}
                  >
                    Logout
                  </Button>
                </Box>
              </Box>
            </Paper>
          </Box>

          {/* RIGHT COLUMN - Account Settings (1st Image) */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Paper sx={{
              borderRadius: 4,
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)',
              mb: 3,
            }}>
              <Box sx={{
                p: 3,
                bgcolor: '#faf8f6',
                borderBottom: '1px solid #f0ebe5',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
                    Account Settings
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    Manage your personal information
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<Edit />}
                  onClick={handleEditToggle}
                  sx={{
                    bgcolor: '#d4af37',
                    color: '#1a1a1a',
                    borderRadius: 2,
                    px: 3,
                    py: 1,
                    fontWeight: 600,
                    '&:hover': { bgcolor: '#c4a030' },
                  }}
                >
                  Edit Profile
                </Button>
              </Box>

              {error && (
                <Alert severity="error" sx={{ m: 2 }} onClose={() => setError('')}>
                  {error}
                </Alert>
              )}
              {success && (
                <Alert severity="success" sx={{ m: 2 }} onClose={() => setSuccess('')}>
                  {success}
                </Alert>
              )}

              <Box sx={{ p: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{
                      p: 2,
                      bgcolor: '#faf8f6',
                      borderRadius: 2,
                      border: '1px solid #f0ebe5',
                    }}>
                      <Typography variant="caption" color="textSecondary" sx={{ display: 'block', fontWeight: 600 }}>
                        Full Name
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500, color: '#1a1a1a', mt: 0.5 }}>
                        {user.fullName || 'Not set'}
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box sx={{
                      p: 2,
                      bgcolor: '#faf8f6',
                      borderRadius: 2,
                      border: '1px solid #f0ebe5',
                    }}>
                      <Typography variant="caption" color="textSecondary" sx={{ display: 'block', fontWeight: 600 }}>
                        Email Address
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500, color: '#1a1a1a', mt: 0.5 }}>
                        {user.email}
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box sx={{
                      p: 2,
                      bgcolor: '#faf8f6',
                      borderRadius: 2,
                      border: '1px solid #f0ebe5',
                    }}>
                      <Typography variant="caption" color="textSecondary" sx={{ display: 'block', fontWeight: 600 }}>
                        Phone Number
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500, color: '#1a1a1a', mt: 0.5 }}>
                        {user.phone || 'Not set'}
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box sx={{
                      p: 2,
                      bgcolor: '#faf8f6',
                      borderRadius: 2,
                      border: '1px solid #f0ebe5',
                    }}>
                      <Typography variant="caption" color="textSecondary" sx={{ display: 'block', fontWeight: 600 }}>
                        Member Since
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500, color: '#1a1a1a', mt: 0.5 }}>
                        <CalendarToday sx={{ fontSize: 16, color: '#d4af37', verticalAlign: 'middle', mr: 1 }} />
                        {memberSince}
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <Box sx={{
                      p: 2,
                      bgcolor: '#faf8f6',
                      borderRadius: 2,
                      border: '1px solid #f0ebe5',
                    }}>
                      <Typography variant="caption" color="textSecondary" sx={{ display: 'block', fontWeight: 600 }}>
                        Address
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500, color: '#1a1a1a', mt: 0.5 }}>
                        {user.address || 'No address added'}
                      </Typography>
                      {(user.city || user.state || user.zipcode) && (
                        <Typography variant="body2" color="textSecondary" sx={{ mt: 0.5 }}>
                          {[user.city, user.state, user.zipcode].filter(Boolean).join(', ')}
                        </Typography>
                      )}
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Paper>

            {/* Quick Actions */}
            <Paper sx={{
              borderRadius: 4,
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}>
              <Box sx={{ p: 3, bgcolor: '#faf8f6' }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Shield sx={{ color: '#d4af37' }} />
                  Quick Actions
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={4}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Help />}
                      onClick={() => navigate('/contact')}
                      sx={{
                        borderColor: '#e0d5c8',
                        color: '#666',
                        borderRadius: 2,
                        py: 1.5,
                        '&:hover': {
                          borderColor: '#d4af37',
                          color: '#d4af37',
                          bgcolor: 'rgba(212,175,55,0.05)',
                        },
                      }}
                    >
                      Help & Support
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Security />}
                      sx={{
                        borderColor: '#e0d5c8',
                        color: '#666',
                        borderRadius: 2,
                        py: 1.5,
                        '&:hover': {
                          borderColor: '#d4af37',
                          color: '#d4af37',
                          bgcolor: 'rgba(212,175,55,0.05)',
                        },
                      }}
                    >
                      Privacy Policy
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<Settings />}
                      sx={{
                        borderColor: '#e0d5c8',
                        color: '#666',
                        borderRadius: 2,
                        py: 1.5,
                        '&:hover': {
                          borderColor: '#d4af37',
                          color: '#d4af37',
                          bgcolor: 'rgba(212,175,55,0.05)',
                        },
                      }}
                    >
                      Settings
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Paper>
          </Box>
        </Box>
      </Container>

      {/* EDIT PROFILE DIALOG */}
      <Dialog
        open={isEditing}
        onClose={handleEditToggle}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            overflow: 'hidden',
          }
        }}
      >
        <DialogTitle sx={{
          p: 3,
          bgcolor: '#faf8f6',
          borderBottom: '1px solid #f0ebe5',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
              Edit Profile
            </Typography>
            <Typography variant="caption" color="textSecondary">
              Update your personal information
            </Typography>
          </Box>
          <IconButton onClick={handleEditToggle} sx={{ color: '#666' }}>
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ p: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5, fontWeight: 600 }}>
                Full Name
              </Typography>
              <TextField
                fullWidth
                size="medium"
                name="fullName"
                value={editData.fullName || ''}
                onChange={handleEditChange}
                variant="outlined"
                placeholder="Enter your full name"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white',
                  }
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5, fontWeight: 600 }}>
                Phone Number
              </Typography>
              <TextField
                fullWidth
                size="medium"
                name="phone"
                value={editData.phone || ''}
                onChange={handleEditChange}
                variant="outlined"
                placeholder="+91 Enter phone number"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white',
                  }
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5, fontWeight: 600 }}>
                Address
              </Typography>
              <TextField
                fullWidth
                size="medium"
                name="address"
                value={editData.address || ''}
                onChange={handleEditChange}
                variant="outlined"
                placeholder="Street address"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white',
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5, fontWeight: 600 }}>
                City
              </Typography>
              <TextField
                fullWidth
                size="medium"
                name="city"
                value={editData.city || ''}
                onChange={handleEditChange}
                variant="outlined"
                placeholder="City"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white',
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5, fontWeight: 600 }}>
                State
              </Typography>
              <TextField
                fullWidth
                size="medium"
                name="state"
                value={editData.state || ''}
                onChange={handleEditChange}
                variant="outlined"
                placeholder="State"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white',
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mb: 0.5, fontWeight: 600 }}>
                Zipcode
              </Typography>
              <TextField
                fullWidth
                size="medium"
                name="zipcode"
                value={editData.zipcode || ''}
                onChange={handleEditChange}
                variant="outlined"
                placeholder="Zipcode"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    bgcolor: 'white',
                  }
                }}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{
          p: 3,
          bgcolor: '#faf8f6',
          borderTop: '1px solid #f0ebe5',
          gap: 2,
        }}>
          <Button
            variant="outlined"
            onClick={handleEditToggle}
            sx={{
              borderColor: '#ccc',
              color: '#666',
              borderRadius: 2,
              px: 4,
              py: 1.5,
              fontWeight: 600,
              '&:hover': {
                borderColor: '#999',
                bgcolor: 'rgba(0,0,0,0.04)',
              },
            }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSaveProfile}
            sx={{
              bgcolor: '#d4af37',
              color: '#1a1a1a',
              borderRadius: 2,
              px: 4,
              py: 1.5,
              fontWeight: 600,
              '&:hover': { bgcolor: '#c4a030' },
            }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default ProfilePage;