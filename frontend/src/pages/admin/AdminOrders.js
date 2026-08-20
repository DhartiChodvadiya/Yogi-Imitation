// frontend/src/pages/admin/AdminOrders.js

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  MenuItem,
  Select,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Avatar,
  Divider,
} from '@mui/material';
import {
  Visibility,
  Refresh,
  Person,
  ShoppingBag,
  LocalShipping,
  CheckCircle,
  Cancel,
  Schedule,
  Phone,
  LocationOn,
  Email,
  Payment,
  Receipt,
  Delete,
} from '@mui/icons-material';

// ✅ ADD THIS ONE LINE IMPORT
// import { useNewOrderPopup } from '../../components/NewOrderPopup';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  // const { Popup } = useNewOrderPopup();
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    processing: 0,
    shipped: 0,
    delivered: 0,
    cancelled: 0
  });
  
  // ✅ State for hidden orders - Load from localStorage on page load
  const [hiddenOrders, setHiddenOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('admin_hidden_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  // ✅ ADD THIS - State for confirmation dialog
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);

  // ✅ Save hidden orders to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem('admin_hidden_orders', JSON.stringify(hiddenOrders));
    } catch (error) {
      console.error('Failed to save hidden orders:', error);
    }
  }, [hiddenOrders]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('token');

      if (!token) {
        console.log('No token found');
        setLoading(false);
        return;
      }

      console.log('📦 Fetching admin orders...');
      const response = await fetch('http://localhost:5000/api/orders/admin/all', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        console.log('✅ Orders fetched:', data);
        setOrders(data);
        calculateStats(data);
      } else if (response.status === 403) {
        console.error('❌ Access denied - user is not admin');
      } else {
        console.error('❌ Failed to fetch orders:', response.status);
      }
    } catch (error) {
      console.error('❌ Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (ordersData) => {
    // ✅ MODIFIED - Filter out hidden orders from stats
    const visibleOrders = ordersData.filter(order => !hiddenOrders.includes(order._id));
    
    const statsData = {
      total: visibleOrders.length,
      pending: 0,
      processing: 0,
      shipped: 0,
      delivered: 0,
      cancelled: 0
    };

    visibleOrders.forEach(order => {
      const status = order.status || order.orderStatus || 'pending';
      const statusLower = status.toLowerCase();

      if (statusLower === 'pending') statsData.pending++;
      else if (statusLower === 'processing') statsData.processing++;
      else if (statusLower === 'shipped') statsData.shipped++;
      else if (statusLower === 'delivered') statsData.delivered++;
      else if (statusLower === 'cancelled') statsData.cancelled++;
    });

    setStats(statsData);
  };

  // ✅ ADD THIS - Recalculate stats when hiddenOrders changes
  useEffect(() => {
    if (orders.length > 0) {
      calculateStats(orders);
    }
  }, [hiddenOrders]);

  const updateOrderStatus = async (orderId, status) => {
    try {
      const token = sessionStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/orders/status/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      if (response.ok) {
        await fetchOrders();
        if (selectedOrder && selectedOrder._id === orderId) {
          setSelectedOrder({ ...selectedOrder, status });
        }
      } else {
        const error = await response.json();
        console.error('Failed to update status:', error);
        alert('Failed to update status: ' + (error.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Failed to update order status:', error);
    }
  };

  // ✅ UPDATED - Delete only cancelled orders from database
const handleRemoveOrder = async () => {
  if (!orderToDelete) return;
  
  try {
    const token = sessionStorage.getItem('token');
    
    // ✅ First, verify the order is cancelled before deleting
    const order = orders.find(o => o._id === orderToDelete);
    if (!order || (order.status !== 'cancelled' && order.orderStatus !== 'cancelled')) {
      alert('Only cancelled orders can be deleted from the database.');
      return;
    }
    
    const response = await fetch(`http://localhost:5000/api/orders/${orderToDelete}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (response.ok) {
      // ✅ Remove from UI orders list
      setOrders(prevOrders => prevOrders.filter(order => order._id !== orderToDelete));
      // ✅ Remove from hidden orders if present
      setHiddenOrders(prev => prev.filter(id => id !== orderToDelete));
      // ✅ Close dialog
      setDeleteDialogOpen(false);
      setOrderToDelete(null);
      // ✅ Refresh stats
      calculateStats(orders.filter(order => order._id !== orderToDelete));
      alert('Order deleted successfully from database!');
    } else {
      const data = await response.json();
      alert(data.error || 'Failed to delete order');
    }
  } catch (error) {
    console.error('Failed to delete order:', error);
    alert('Failed to delete order');
  }
};

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return '#a0f865';
      case 'processing': return '#74caf1';
      case 'shipped': return '#8f8dfc';
      case 'delivered': return '#fc9cf7';
      case 'cancelled': return '#fc6b6b';
      default: return '#1a1a1a';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return <Schedule sx={{ fontSize: 16 }} />;
      case 'processing': return <LocalShipping sx={{ fontSize: 16 }} />;
      case 'shipped': return <LocalShipping sx={{ fontSize: 16 }} />;
      case 'delivered': return <CheckCircle sx={{ fontSize: 16 }} />;
      case 'cancelled': return <Cancel sx={{ fontSize: 16 }} />;
      default: return <ShoppingBag sx={{ fontSize: 16 }} />;
    }
  };


  // frontend/src/pages/admin/AdminOrders.js
  // ✅ Updated: Handles MongoDB Date objects
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      let date;

      // Handle MongoDB Date object
      if (typeof dateString === 'object') {
        // If it's a MongoDB date object with $date property
        if (dateString.$date) {
          date = new Date(dateString.$date);
        } else {
          date = new Date(dateString);
        }
      } else {
        date = new Date(dateString);
      }

      // Check if date is valid
      if (isNaN(date.getTime())) {
        console.warn('Invalid date:', dateString);
        return '-';
      }

      return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch (error) {
      console.error('Date parsing error:', error);
      return '-';
    }
  };

  const getOrderStatus = (order) => {
    return order.status || order.orderStatus || 'pending';
  };

  const getCustomerName = (order) => {
    if (order.shippingAddress?.fullName) return order.shippingAddress.fullName;
    if (order.userName) return order.userName;
    return 'Unknown';
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress sx={{ color: '#d4af37' }} />
      </Box>
    );
  }

  return (
    <Box>
      {/* <Popup /> */}
      {/* Header with Refresh button on right */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
            Manage Orders
          </Typography>
          <Typography variant="body2" color="text.secondary">
            View and manage all customer orders
          </Typography>
        </Box>
        <Button
          variant="contained"
          onClick={fetchOrders}
          startIcon={<Refresh />}
          sx={{ bgcolor: '#1a1a1a', '&:hover': { bgcolor: '#333' } }}
        >
          Refresh
        </Button>
      </Box>

      {/* ✅ Stats Cards - All Black */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={2.4} sx={{ flexGrow: 1 }}>
          <Card sx={{
            borderRadius: 2,
            bgcolor: '#1a1a1a',
            color: 'white',
            boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            transition: 'transform 0.2s',
            height: '100%',
            '&:hover': { transform: 'translateY(-3px)' }
          }}>
            <CardContent sx={{ p: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'white', fontSize: '28px' }}>
                {stats.total}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>
                Total Orders
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4} sx={{ flexGrow: 1 }}>
          <Card sx={{
            borderRadius: 2,
            bgcolor: '#1a1a1a',
            color: 'white',
            boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
            transition: 'transform 0.2s',
            height: '100%',
            '&:hover': { transform: 'translateY(-3px)' }
          }}>
            <CardContent sx={{ p: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'white', fontSize: '28px' }}>
                {stats.pending}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>
                Pending
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4} sx={{ flexGrow: 1 }}>
          <Card sx={{
            borderRadius: 2,
            bgcolor: '#1a1a1a',
            color: 'white',
            boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
            transition: 'transform 0.2s',
            height: '100%',
            '&:hover': { transform: 'translateY(-3px)' }
          }}>
            <CardContent sx={{ p: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'white', fontSize: '28px' }}>
                {stats.processing}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>
                Processing
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4} sx={{ flexGrow: 1 }}>
          <Card sx={{
            borderRadius: 2,
            bgcolor: '#1a1a1a',
            color: 'white',
            boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
            transition: 'transform 0.2s',
            height: '100%',
            '&:hover': { transform: 'translateY(-3px)' }
          }}>
            <CardContent sx={{ p: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'white', fontSize: '28px' }}>
                {stats.shipped}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>
                Shipped
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2.4} sx={{ flexGrow: 1 }}>
          <Card sx={{
            borderRadius: 2,
            bgcolor: '#1a1a1a',
            color: 'white',
            boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
            transition: 'transform 0.2s',
            height: '100%',
            '&:hover': { transform: 'translateY(-3px)' }
          }}>
            <CardContent sx={{ p: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, color: 'white', fontSize: '28px' }}>
                {stats.delivered}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>
                Delivered
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Orders Table */}
      {orders.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
          <Typography variant="h6" color="text.secondary">No orders found</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Orders will appear here once customers place them.
          </Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 2, overflow: 'hidden' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f8f5f0' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }} align="center">Order ID</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Customer</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Total</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Items</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Date</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.map((order) => {
                const status = getOrderStatus(order);
                const customerName = getCustomerName(order);
                const canDelete = status === 'cancelled';  // ✅ Only cancelled orders
                // ✅ ADD THIS - Check if order is hidden
                const isHidden = hiddenOrders.includes(order._id);

                // ✅ MODIFIED - Skip rendering if hidden
                if (isHidden) return null;

                return (
                  <TableRow key={order._id} sx={{ '&:hover': { bgcolor: '#faf8f6' } }}>
                    <TableCell align='center'>
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        #{order._id?.slice(-8) || 'N/A'}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ width: 28, height: 28, bgcolor: '#1a1a1a' }}>
                          <Person sx={{ fontSize: 16 }} />
                        </Avatar>
                        <Typography variant="body2">{customerName}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                        ₹{order.totalAmount || 0}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2">
                        {order.items?.length || 0}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        icon={getStatusIcon(status)}
                        label={status}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(status),
                          color: 'black',
                          fontWeight: 500,
                          textTransform: 'capitalize',
                          '& .MuiChip-icon': { color: 'black' }
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12 }}>
                        {formatDate(order.createdAt)}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                        <IconButton
                          size="small"
                          onClick={() => {
                            setSelectedOrder(order);
                            setOpenDialog(true);
                          }}
                          sx={{ color: '#0a0a0a', '&:hover': { color: '#d4af37' } }}
                        >
                          <Visibility fontSize="small" />
                        </IconButton>
                        {/* ✅ DELETE BUTTON - Only for Cancelled or Delivered */}
                        {canDelete && (
                          <IconButton
                            size="small"
                            onClick={() => {
                              setOrderToDelete(order._id);
                              setDeleteDialogOpen(true);
                            }}
                            sx={{ color: '#d32f2f', '&:hover': { color: '#b71c1c' } }}
                          >
                            <Delete fontSize="small" />
                          </IconButton>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Order Details Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          borderBottom: '1px solid #eee',
          pb: 2,
          bgcolor: '#faf8f6'
        }}>
          Order Details
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontFamily: "'Poppins', sans-serif", mt: 0.5 }}>
            Order #{selectedOrder?._id?.slice(-8) || 'N/A'}
          </Typography>
        </DialogTitle>

        <DialogContent dividers sx={{ py: 3 }}>
          {selectedOrder && (
            <Box>
              {/* Order Status Badge */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  Placed on: {formatDate(selectedOrder.createdAt)}
                </Typography>
                <Chip
                  label={(selectedOrder.status || selectedOrder.orderStatus || 'pending').toUpperCase()}
                  sx={{
                    bgcolor: getStatusColor(selectedOrder.status || selectedOrder.orderStatus || 'pending'),
                    color: 'white',
                    fontWeight: 600,
                    px: 2,
                    py: 1
                  }}
                />
              </Box>

              {/* Customer Information */}
              <Paper variant="outlined" sx={{ p: 2, mb: 3, bgcolor: '#faf8f6', borderRadius: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: '#1a1a1a' }}>
                  👤 Customer Information
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Name:</strong> {selectedOrder.shippingAddress?.fullName || selectedOrder.userName || 'N/A'}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Email:</strong> {selectedOrder.userEmail || 'N/A'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Phone:</strong> {selectedOrder.shippingAddress?.phone || 'N/A'}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Payment:</strong> {selectedOrder.paymentMethod || 'N/A'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2">
                      <strong>Address:</strong> {selectedOrder.shippingAddress?.address || 'N/A'}
                      {selectedOrder.shippingAddress?.city && `, ${selectedOrder.shippingAddress.city}`}
                      {selectedOrder.shippingAddress?.state && `, ${selectedOrder.shippingAddress.state}`}
                      {selectedOrder.shippingAddress?.pincode && ` - ${selectedOrder.shippingAddress.pincode}`}
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>

              {/* Order Items */}
              <Paper variant="outlined" sx={{ p: 2, mb: 3, bgcolor: '#faf8f6', borderRadius: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: '#1a1a1a' }}>
                  📦 Order Items
                </Typography>

                {selectedOrder.items && selectedOrder.items.length > 0 ? (
                  selectedOrder.items.map((item, index) => {
                    const itemPrice = item.finalPrice || item.price || 0;
                    const itemQty = item.quantity || 1;
                    const itemTotal = itemPrice * itemQty;

                    return (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          py: 1.5,
                          borderBottom: index < selectedOrder.items.length - 1 ? '1px solid #eee' : 'none'
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          {item.image ? (
                            <img
                              src={item.image}
                              alt={item.name}
                              style={{
                                width: 50,
                                height: 50,
                                objectFit: 'cover',
                                borderRadius: 8,
                                border: '1px solid #eee'
                              }}
                            />
                          ) : (
                            <Box sx={{
                              width: 50,
                              height: 50,
                              bgcolor: '#f0ebe5',
                              borderRadius: 2,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 24
                            }}>
                              💍
                            </Box>
                          )}
                          <Box>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {item.name || 'Product'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Qty: {itemQty} × ₹{itemPrice}
                            </Typography>
                          </Box>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#d4af37' }}>
                          ₹{itemTotal}
                        </Typography>
                      </Box>
                    );
                  })
                ) : (
                  <Typography variant="body2" color="text.secondary">No items found</Typography>
                )}
              </Paper>

              {/* Total */}
              <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2.5,
                bgcolor: '#f5f0eb',
                borderRadius: 2,
                mb: 3
              }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1a1a1a' }}>Total</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#d4af37' }}>
                  ₹{selectedOrder.totalAmount || 0}
                </Typography>
              </Box>

              {/* ✅ Update Status - DISABLED FOR CANCELLED ORDERS */}
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: '#1a1a1a' }}>
                  🔄 Update Status
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                  <Select
                    value={selectedOrder.status || selectedOrder.orderStatus || 'pending'}
                    onChange={(e) => {
                      updateOrderStatus(selectedOrder._id, e.target.value);
                      setSelectedOrder({ ...selectedOrder, status: e.target.value });
                    }}
                    disabled={selectedOrder.status === 'cancelled' || selectedOrder.orderStatus === 'cancelled'}
                    size="medium"
                    sx={{
                      minWidth: 180,
                      bgcolor: (selectedOrder.status === 'cancelled' || selectedOrder.orderStatus === 'cancelled') ? '#f5f5f5' : 'white',
                      '& .MuiSelect-select': {
                        color: (selectedOrder.status === 'cancelled' || selectedOrder.orderStatus === 'cancelled') ? '#999' : 'inherit'
                      }
                    }}
                  >
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="processing">Processing</MenuItem>
                    <MenuItem value="shipped">Shipped</MenuItem>
                    <MenuItem value="delivered">Delivered</MenuItem>
                    <MenuItem value="cancelled">Cancelled</MenuItem>
                  </Select>
                  <Typography variant="caption" color="text.secondary">
                    Current: <strong>{(selectedOrder.status || selectedOrder.orderStatus || 'pending')}</strong>
                  </Typography>
                  {(selectedOrder.status === 'cancelled' || selectedOrder.orderStatus === 'cancelled') && (
                    <Typography variant="caption" sx={{ color: '#d32f2f', fontWeight: 600 }}>
                      ⚠️ Status cannot be changed for cancelled orders
                    </Typography>
                  )}
                </Box>
              </Paper>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2, borderTop: '1px solid #eee' }}>
          <Button
            onClick={() => setOpenDialog(false)}
            sx={{
              color: '#666',
              '&:hover': { bgcolor: '#f5f5f5' }
            }}
          >
            Close
          </Button>
          <Button
            onClick={fetchOrders}
            variant="contained"
            sx={{
              bgcolor: '#d4af37',
              color: '#1a1a1a',
              '&:hover': { bgcolor: '#c4a030' }
            }}
          >
            Refresh Orders
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ CONFIRMATION DIALOG - Delete from database */}
<Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
  <DialogTitle sx={{ fontWeight: 700, color: '#d32f2f' }}>
    Delete Cancelled Order
  </DialogTitle>
  <DialogContent>
    <Typography variant="body1">
      Are you sure you want to permanently delete this order?
    </Typography>
    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
      This action cannot be undone. Only cancelled orders can be deleted from the database.
    </Typography>
    {orderToDelete && (
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontStyle: 'italic' }}>
        Order ID: #{orderToDelete.slice(-8)}
      </Typography>
    )}
  </DialogContent>
  <DialogActions sx={{ p: 2 }}>
    <Button
      onClick={() => setDeleteDialogOpen(false)}
      sx={{ color: '#666' }}
    >
      Cancel
    </Button>
    <Button
      onClick={handleRemoveOrder}
      variant="contained"
      sx={{
        bgcolor: '#d32f2f',
        '&:hover': { bgcolor: '#b71c1c' }
      }}
    >
      Delete Permanently
    </Button>
  </DialogActions>
</Dialog>
    </Box>
  );
};

export default AdminOrders;