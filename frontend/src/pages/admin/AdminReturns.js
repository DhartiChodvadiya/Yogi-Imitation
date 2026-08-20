// frontend/src/pages/admin/AdminReturns.js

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
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  TextField,
  MenuItem,
  Select,
  Avatar,
  Grid,
  Card,
  CardContent,
  Divider,
  InputAdornment,
  FormHelperText,
} from '@mui/material';
import {
  Visibility,
  Refresh,
  CheckCircle,
  Cancel,
  HourglassEmpty,
  Person,
  ShoppingBag,
  CurrencyRupee,
} from '@mui/icons-material';

const AdminReturns = () => {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReturn, setSelectedReturn] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [statusDialogOpen, setStatusDialogOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [adminNote, setAdminNote] = useState('');
  const [refundAmount, setRefundAmount] = useState('');
  const [updating, setUpdating] = useState(false);
  const [imageDialogOpen, setImageDialogOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
    completed: 0
  });

  useEffect(() => {
    fetchReturns();
  }, []);

  const fetchReturns = async () => {
    try {
      setLoading(true);
      const token = sessionStorage.getItem('token');

      if (!token) {
        console.log('No token found');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/returns/admin/all', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setReturns(data.returns || []);
        calculateStats(data.returns || []);
      } else if (response.status === 403) {
        console.error('❌ Access denied - user is not admin');
      } else {
        console.error('Failed to fetch returns');
      }
    } catch (error) {
      console.error('Error fetching returns:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (returnsData) => {
    const statsData = {
      total: returnsData.length,
      pending: 0,
      approved: 0,
      rejected: 0,
      completed: 0
    };

    returnsData.forEach(returnItem => {
      const status = returnItem.status || 'pending';
      const statusLower = status.toLowerCase();

      if (statusLower === 'pending') statsData.pending++;
      else if (statusLower === 'approved') statsData.approved++;
      else if (statusLower === 'rejected') statsData.rejected++;
      else if (statusLower === 'completed') statsData.completed++;
    });

    setStats(statsData);
  };

  const handleViewDetails = (returnItem) => {
    setSelectedReturn(returnItem);
    setOpenDialog(true);
  };

  const handleStatusUpdate = (returnItem) => {
    setSelectedReturn(returnItem);
    setNewStatus(returnItem.status || 'pending');
    setAdminNote(returnItem.adminNote || '');
    setRefundAmount(returnItem.refundAmount || returnItem.productPrice || '');
    setStatusDialogOpen(true);
  };

  const handleStatusConfirm = async () => {
    if (!selectedReturn || !newStatus) return;

    setUpdating(true);
    try {
      const token = sessionStorage.getItem('token');
      
      const finalRefundAmount = newStatus === 'rejected' ? '0' : refundAmount;
      
      const response = await fetch(`http://localhost:5000/api/returns/admin/${selectedReturn._id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          status: newStatus,
          adminNote: adminNote,
          refundAmount: finalRefundAmount
        })
      });

      if (response.ok) {
        await fetchReturns();
        setStatusDialogOpen(false);
        setSelectedReturn(null);
        setNewStatus('');
        setAdminNote('');
        setRefundAmount('');
        alert('Return status updated successfully!');
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to update status');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return '#ff9800';
      case 'approved': return '#4caf50';
      case 'rejected': return '#f44336';
      case 'completed': return '#2196f3';
      default: return '#999';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return <HourglassEmpty sx={{ fontSize: 16 }} />;
      case 'approved': return <CheckCircle sx={{ fontSize: 16 }} />;
      case 'rejected': return <Cancel sx={{ fontSize: 16 }} />;
      case 'completed': return <CheckCircle sx={{ fontSize: 16 }} />;
      default: return <HourglassEmpty sx={{ fontSize: 16 }} />;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return '-';
      return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
    } catch {
      return '-';
    }
  };

  const isRejected = newStatus === 'rejected';

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress sx={{ color: '#d4af37' }} />
      </Box>
    );
  }

  return (
    <Box>
      {/* Header with Refresh button on right */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
            Return Requests
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage all product return requests
          </Typography>
        </Box>
        <Button
          variant="contained"
          onClick={fetchReturns}
          startIcon={<Refresh />}
          sx={{ bgcolor: '#1a1a1a', '&:hover': { bgcolor: '#333' } }}
        >
          Refresh
        </Button>
      </Box>

      {/* Stats Cards - Same as Orders page */}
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
                Total Returns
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
                {stats.approved}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>
                Approved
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
                {stats.rejected}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>
                Rejected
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
                {stats.completed}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '11px' }}>
                Completed
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Returns Table */}
      {returns.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 2 }}>
          <Typography variant="h6" color="text.secondary">No return requests found</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Return requests will appear here once customers submit them.
          </Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 2, overflow: 'hidden' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f8f5f0' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }} align="center">Return ID</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Customer</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Product</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Reason</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Date</TableCell>
                <TableCell sx={{ fontWeight: 600 }} align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {returns.map((returnItem) => (
                <TableRow key={returnItem._id} sx={{ '&:hover': { bgcolor: '#faf8f6' } }}>
                  <TableCell align='center'>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      #{returnItem._id?.slice(-8) || 'N/A'}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 28, height: 28, bgcolor: '#1a1a1a' }}>
                        <Person sx={{ fontSize: 16 }} />
                      </Avatar>
                      <Typography variant="body2">{returnItem.userName || 'Unknown'}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {returnItem.productImage ? (
                        <img
                          src={returnItem.productImage}
                          alt={returnItem.productName}
                          style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 4 }}
                        />
                      ) : (
                        <Box sx={{ width: 40, height: 40, bgcolor: '#f0ebe5', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <ShoppingBag sx={{ fontSize: 20, color: '#999' }} />
                        </Box>
                      )}
                      <Typography variant="body2" sx={{ maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {returnItem.productName || 'Product'}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell align="center">
                    <Typography variant="body2" sx={{ maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {returnItem.reason || 'N/A'}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      icon={getStatusIcon(returnItem.status)}
                      label={returnItem.status || 'pending'}
                      size="small"
                      sx={{
                        bgcolor: getStatusColor(returnItem.status),
                        color: 'white',
                        fontWeight: 500,
                        textTransform: 'capitalize',
                        '& .MuiChip-icon': { color: 'white' }
                      }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: 12 }}>
                      {formatDate(returnItem.createdAt)}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                      <IconButton
                        size="small"
                        onClick={() => handleViewDetails(returnItem)}
                        sx={{ color: '#0a0a0a', '&:hover': { color: '#d4af37' } }}
                      >
                        <Visibility fontSize="small" />
                      </IconButton>
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleStatusUpdate(returnItem)}
                        sx={{
                          borderColor: '#1a1a1a',
                          color: '#1a1a1a',
                          fontSize: '11px',
                          textTransform: 'none',
                          borderRadius: '20px',
                          px: 2,
                          '&:hover': { borderColor: '#d4af37', color: '#d4af37' }
                        }}
                      >
                        Update Status
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* View Details Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          borderBottom: '1px solid #eee',
          pb: 2,
          bgcolor: '#faf8f6'
        }}>
          Return Details
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontFamily: "'Poppins', sans-serif", mt: 0.5 }}>
            #{selectedReturn?._id?.slice(-8) || 'N/A'}
          </Typography>
        </DialogTitle>

        <DialogContent dividers sx={{ py: 3 }}>
          {selectedReturn && (
            <Box>
              {/* Customer Information */}
              <Paper variant="outlined" sx={{ p: 2, mb: 3, bgcolor: '#faf8f6', borderRadius: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: '#1a1a1a' }}>
                  👤 Customer Information
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Name:</strong> {selectedReturn.userName || 'N/A'}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Email:</strong> {selectedReturn.userEmail || 'N/A'}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Status:</strong> {selectedReturn.status || 'N/A'}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 0.5 }}>
                      <strong>Submitted:</strong> {formatDate(selectedReturn.createdAt)}
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>

              {/* Product Information */}
              <Paper variant="outlined" sx={{ p: 2, mb: 3, bgcolor: '#faf8f6', borderRadius: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: '#1a1a1a' }}>
                  📦 Product Information
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                  {selectedReturn.productImage ? (
                    <img
                      src={selectedReturn.productImage}
                      alt={selectedReturn.productName}
                      style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid #eee' }}
                    />
                  ) : (
                    <Box sx={{
                      width: 80,
                      height: 80,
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
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {selectedReturn.productName || 'Product'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Qty: {selectedReturn.quantity || 1}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Price: ₹{selectedReturn.productPrice || 0}
                    </Typography>
                    {selectedReturn.refundAmount && selectedReturn.status === 'approved' && (
                      <Typography variant="body2" sx={{ color: '#2e7d32', fontWeight: 600 }}>
                        Refund Amount: ₹{selectedReturn.refundAmount}
                      </Typography>
                    )}
                  </Box>
                </Box>
                {selectedReturn.images && selectedReturn.images.length > 0 && (
                  <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {selectedReturn.images.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`Return image ${idx + 1}`}
                        style={{
                          width: 60,
                          height: 60,
                          objectFit: 'cover',
                          borderRadius: 4,
                          cursor: 'pointer',
                          border: '1px solid #eee',
                        }}
                        onClick={() => { setSelectedImage(img); setImageDialogOpen(true); }}
                      />
                    ))}
                  </Box>
                )}
              </Paper>

              {/* Return Reason */}
              <Paper variant="outlined" sx={{ p: 2, mb: 3, bgcolor: '#faf8f6', borderRadius: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.5, color: '#1a1a1a' }}>
                  📝 Return Reason
                </Typography>
                <Typography variant="body2" sx={{ bgcolor: 'white', p: 2, borderRadius: 1 }}>
                  {selectedReturn.reason || 'N/A'}
                </Typography>
                {selectedReturn.additionalDetails && (
                  <>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 2, mb: 1, color: '#1a1a1a' }}>
                      Additional Details
                    </Typography>
                    <Typography variant="body2" sx={{ bgcolor: 'white', p: 2, borderRadius: 1 }}>
                      {selectedReturn.additionalDetails}
                    </Typography>
                  </>
                )}
                {selectedReturn.adminNote && (
                  <>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 2, mb: 1, color: '#1a1a1a' }}>
                      Admin Note
                    </Typography>
                    <Typography variant="body2" sx={{ bgcolor: '#fff3e0', p: 2, borderRadius: 1, border: '1px solid #ffcc80' }}>
                      {selectedReturn.adminNote}
                    </Typography>
                  </>
                )}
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
            onClick={fetchReturns}
            variant="contained"
            sx={{
              bgcolor: '#d4af37',
              color: '#1a1a1a',
              '&:hover': { bgcolor: '#c4a030' }
            }}
          >
            Refresh
          </Button>
        </DialogActions>
      </Dialog>

      {/* Image Preview Dialog */}
      <Dialog open={imageDialogOpen} onClose={() => setImageDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogContent sx={{ p: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'rgba(0,0,0,0.9)' }}>
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Preview"
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '80vh',
                objectFit: 'contain'
              }}
            />
          )}
        </DialogContent>
        <DialogActions sx={{ bgcolor: 'rgba(0,0,0,0.9)' }}>
          <Button onClick={() => setImageDialogOpen(false)} sx={{ color: 'white' }}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Update Status Dialog */}
      <Dialog open={statusDialogOpen} onClose={() => setStatusDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, borderBottom: '1px solid #eee', pb: 2 }}>
          Update Return Status
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontFamily: "'Poppins', sans-serif", mt: 0.5 }}>
            #{selectedReturn?._id?.slice(-8) || 'N/A'}
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ py: 3 }}>
          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1, color: '#1a1a1a' }}>Status</Typography>
            <Select
              fullWidth
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              sx={{ mb: 2 }}
            >
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="approved">Approved</MenuItem>
              <MenuItem value="rejected">hhhhh</MenuItem>
              {/* <MenuItem value="completed">Completed</MenuItem> */}
            </Select>

            <Typography variant="subtitle2" sx={{ mb: 1, color: '#1a1a1a' }}>
              Refund Amount (₹)
            </Typography>
            <TextField
              fullWidth
              type="number"
              value={refundAmount}
              onChange={(e) => setRefundAmount(e.target.value)}
              placeholder="Enter refund amount"
              disabled={isRejected}
              // sx={{
              //   mb: 2,
              //   '& .MuiOutlinedInput-root': {
              //     bgcolor: isRejected ? '#f5f5f5' : '#faf8f6',
              //     borderRadius: 2,
              //   }
              // }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <CurrencyRupee sx={{ color: isRejected ? '#999' : '#666', fontSize: '18px' }} />
                  </InputAdornment>
                ),
              }}
            />
            {isRejected && (
              <FormHelperText sx={{ mb: 2, color: '#d32f2f' }}>
                ⚠️ Refund amount is disabled when status is "Rejected"
              </FormHelperText>
            )}

            <Typography variant="subtitle2" sx={{ mb: 1, color: '#1a1a1a' }}>Admin Note</Typography>
            <TextField
              fullWidth
              multiline
              rows={3}
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
              placeholder="Add a note for the customer..."
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: '#faf8f6',
                  borderRadius: 2,
                }
              }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: '1px solid #eee' }}>
          <Button
            onClick={() => setStatusDialogOpen(false)}
            sx={{ color: '#666' }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleStatusConfirm}
            disabled={updating}
            variant="contained"
            sx={{
              bgcolor: '#d4af37',
              color: '#1a1a1a',
              '&:hover': { bgcolor: '#c4a030' }
            }}
          >
            {updating ? <CircularProgress size={24} /> : 'Update Status'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminReturns;