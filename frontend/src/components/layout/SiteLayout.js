import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Button,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import {
  ShoppingCart,
  Favorite,
  Person,
  Menu as MenuIcon,
  Search,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export const SiteLayout = ({ children }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = React.useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMobileMenu = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleLogout = () => {
    logout();
    handleClose();
    navigate('/');
  };

  const cartItemCount = cart?.items?.length || 0;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Top Announcement Bar */}
      <Box
        sx={{
          bgcolor: '#D4AF37',
          color: 'white',
          textAlign: 'center',
          py: 0.5,
          fontSize: '0.8rem',
          fontWeight: 500,
        }}
      >
        ✨ Free Shipping on orders above ₹999 | Use code YOGI10 for 10% off
      </Box>

      {/* Main Navigation */}
      <AppBar position="sticky" sx={{ bgcolor: 'white', color: '#333', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Logo */}
          <Box display="flex" alignItems="center">
            {isMobile && (
              <IconButton edge="start" color="inherit" onClick={handleMobileMenu}>
                <MenuIcon />
              </IconButton>
            )}
            <Typography
              variant="h5"
              component={Link}
              to="/"
              sx={{
                fontFamily: '"Playfair Display", serif',
                color: '#C41E24',
                textDecoration: 'none',
                fontWeight: 700,
                letterSpacing: '-0.5px',
                ml: isMobile ? 0 : 2,
              }}
            >
              Yogi Imitation
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box display="flex" gap={1}>
              <Button color="inherit" component={Link} to="/">Home</Button>
              <Button color="inherit" component={Link} to="/products">Shop</Button>
              <Button color="inherit" component={Link} to="/products">Collections</Button>
              <Button color="inherit" component={Link} to="/products">Bridal</Button>
            </Box>
          )}

          {/* Right Section */}
          <Box display="flex" alignItems="center" gap={1}>
            <IconButton color="inherit" sx={{ display: { xs: 'none', sm: 'flex' } }}>
              <Search />
            </IconButton>
            <IconButton color="inherit" component={Link} to="/wishlist">
              <Favorite />
            </IconButton>
            <IconButton color="inherit" component={Link} to="/cart">
              <Badge badgeContent={cartItemCount} color="secondary">
                <ShoppingCart />
              </Badge>
            </IconButton>
            
            {isAuthenticated ? (
              <>
                <IconButton color="inherit" onClick={handleMenu}>
                  <Person />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                >
                  <MenuItem onClick={() => { handleClose(); navigate('/profile'); }}>
                    My Profile
                  </MenuItem>
                  <MenuItem onClick={() => { handleClose(); navigate('/orders'); }}>
                    My Orders
                  </MenuItem>
                  <MenuItem onClick={() => { handleClose(); navigate('/wishlist'); }}>
                    Wishlist
                  </MenuItem>
                  {user?.role === 'admin' && (
                    <MenuItem onClick={() => { handleClose(); navigate('/admin'); }}>
                      Admin Dashboard
                    </MenuItem>
                  )}
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                </Menu>
              </>
            ) : (
              <Button
                variant="contained"
                color="primary"
                component={Link}
                to="/login"
                sx={{ borderRadius: '20px' }}
              >
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Menu */}
      <Menu
        anchorEl={mobileMenuAnchor}
        open={Boolean(mobileMenuAnchor)}
        onClose={handleMobileClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      >
        <MenuItem component={Link} to="/" onClick={handleMobileClose}>Home</MenuItem>
        <MenuItem component={Link} to="/products" onClick={handleMobileClose}>Shop</MenuItem>
        <MenuItem component={Link} to="/products" onClick={handleMobileClose}>Collections</MenuItem>
        <MenuItem component={Link} to="/products" onClick={handleMobileClose}>Bridal</MenuItem>
        <MenuItem component={Link} to="/products" onClick={handleMobileClose}>Sale</MenuItem>
      </Menu>

      {/* Main Content */}
      <Box sx={{ flex: 1 }}>
        {children}
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          bgcolor: '#1A1A1A',
          color: 'white',
          py: 4,
          px: 2,
          mt: 'auto',
        }}
      >
        <Container maxWidth="lg">
          <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="space-between">
            <Box mb={{ xs: 3, md: 0 }}>
              <Typography variant="h6" sx={{ fontFamily: '"Playfair Display", serif', color: '#D4AF37' }}>
                Yogi Imitation
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.7, mt: 1, maxWidth: 300 }}>
                Premium quality imitation jewelry crafted for modern fashion lovers.
              </Typography>
            </Box>
            <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} gap={4}>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Quick Links</Typography>
                <Typography variant="body2" component={Link} to="/products" sx={{ display: 'block', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', py: 0.5 }}>
                  Shop All
                </Typography>
                <Typography variant="body2" component={Link} to="/products" sx={{ display: 'block', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', py: 0.5 }}>
                  Bridal Collection
                </Typography>
                <Typography variant="body2" component={Link} to="/products" sx={{ display: 'block', color: 'rgba(255,255,255,0.7)', textDecoration: 'none', py: 0.5 }}>
                  Sale
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>Contact</Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', py: 0.5 }}>
                  📞 09624446000
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', py: 0.5 }}>
                  📧 info@yogiimitation.com
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', py: 0.5 }}>
                  📍 G 98, Sumeru City Mall, Surat
                </Typography>
              </Box>
            </Box>
          </Box>
          <Box sx={{ borderTop: '1px solid rgba(255,255,255,0.1)', mt: 3, pt: 3, textAlign: 'center' }}>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>
              © 2024 Yogi Imitation. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};