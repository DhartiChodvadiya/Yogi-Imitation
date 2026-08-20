// frontend/src/pages/admin/AdminMessages.js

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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  CircularProgress,
  Snackbar,
  Alert,
  Tabs,
  Tab,
  Badge,
} from '@mui/material';
import { Reply, CheckCircle, Pending, Cancel, Visibility, Delete } from '@mui/icons-material';

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyDialogOpen, setReplyDialogOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState(null);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/admin/contact', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(data.messages || []);
      }
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReply = (message) => {
    setSelectedMessage(message);
    setReplyText('');
    setReplyDialogOpen(true);
  };

  const handleSendReply = async () => {
    if (!replyText.trim()) {
      setSnackbar({ open: true, message: 'Please enter a reply', severity: 'error' });
      return;
    }

    setSubmitting(true);
    try {
      const token = sessionStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/contact/${selectedMessage._id}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ reply: replyText })
      });

      if (response.ok) {
        setSnackbar({ open: true, message: 'Reply sent successfully!', severity: 'success' });
        setReplyDialogOpen(false);
        fetchMessages();
      } else {
        const data = await response.json();
        setSnackbar({ open: true, message: data.error || 'Failed to send reply', severity: 'error' });
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to send reply', severity: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (messageId, status) => {
    try {
      const token = sessionStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/contact/${messageId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      if (response.ok) {
        setSnackbar({ open: true, message: `Status updated to ${status}`, severity: 'success' });
        fetchMessages();
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to update status', severity: 'error' });
    }
  };

  // ✅ NEW: Handle delete click
  const handleDeleteClick = (message) => {
    setMessageToDelete(message);
    setDeleteDialogOpen(true);
  };

  // ✅ NEW: Confirm delete
  const handleConfirmDelete = async () => {
    if (!messageToDelete) return;

    try {
      const token = sessionStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/contact/${messageToDelete._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setSnackbar({ open: true, message: 'Message deleted successfully!', severity: 'success' });
        setDeleteDialogOpen(false);
        setMessageToDelete(null);
        fetchMessages();
      } else {
        const data = await response.json();
        setSnackbar({ open: true, message: data.error || 'Failed to delete message', severity: 'error' });
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to delete message', severity: 'error' });
    }
  };

  const getStatusChip = (status) => {
    const statusMap = {
      'pending': { color: 'warning', label: 'Pending', icon: <Pending sx={{ fontSize: 16 }} /> },
      'replied': { color: 'info', label: 'Replied', icon: <Reply sx={{ fontSize: 16 }} /> },
      'resolved': { color: 'success', label: 'Resolved', icon: <CheckCircle sx={{ fontSize: 16 }} /> }
    };
    const config = statusMap[status] || statusMap['pending'];
    return <Chip icon={config.icon} label={config.label} color={config.color} size="small" />;
  };

  const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  
  try {
    // Handle MongoDB date format
    let date;
    if (typeof dateString === 'string') {
      date = new Date(dateString);
    } else if (dateString instanceof Date) {
      date = dateString;
    } else if (dateString && typeof dateString === 'object' && dateString.$date) {
      date = new Date(dateString.$date);
    } else {
      date = new Date(dateString);
    }
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      return 'Invalid Date';
    }
    
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    console.error('Date formatting error:', error);
    return 'Invalid Date';
  }
};

  const getFilteredMessages = () => {
    if (tabValue === 0) return messages;
    const statusMap = ['pending', 'replied', 'resolved'];
    return messages.filter(msg => msg.status === statusMap[tabValue - 1]);
  };

  const getCountByStatus = (status) => {
    return messages.filter(msg => msg.status === status).length;
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  const filteredMessages = getFilteredMessages();

  return (
    <Box>
      <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif", mb: 1 }}>
        Customer Messages
      </Typography>
      <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
        View and respond to customer inquiries
      </Typography>

      <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ mb: 3 }}>
        <Tab label={`All (${messages.length})`} />
        <Tab label={`Pending (${getCountByStatus('pending')})`} />
        <Tab label={`Replied (${getCountByStatus('replied')})`} />
        <Tab label={`Resolved (${getCountByStatus('resolved')})`} />
      </Tabs>

      {filteredMessages.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="textSecondary">
            No messages found
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Customer inquiries will appear here
          </Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead sx={{ backgroundColor: '#f8f5f0' }}>
              <TableRow>
                <TableCell><strong>#</strong></TableCell>
                <TableCell><strong>Customer</strong></TableCell>
                <TableCell><strong>Subject</strong></TableCell>
                <TableCell><strong>Message</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredMessages.map((msg, index) => (
                <TableRow key={msg._id} hover>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2" fontWeight={600}>{msg.name}</Typography>
                      <Typography variant="caption" color="textSecondary">{msg.email}</Typography>
                      {msg.phone && (
                        <Typography variant="caption" color="textSecondary" display="block">
                          {msg.phone}
                        </Typography>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={500}>{msg.subject}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{
                      maxWidth: '200px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {msg.query}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption">{formatDate(msg.createdAt)}</Typography>
                  </TableCell>
                  <TableCell>{getStatusChip(msg.status)}</TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      {/* ✅ Show Reply button only if NOT resolved */}
                      {msg.status !== 'resolved' && (
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleReply(msg)}
                          title="Reply"
                        >
                          <Reply fontSize="small" />
                        </IconButton>
                      )}
                      
                      {/* ✅ Show Delete button if resolved */}
                      {msg.status === 'resolved' && (
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDeleteClick(msg)}
                          title="Delete Message"
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      )}
                      
                      {msg.status === 'pending' && (
                        <IconButton
                          size="small"
                          color="success"
                          onClick={() => handleStatusChange(msg._id, 'resolved')}
                          title="Mark as Resolved"
                        >
                          <CheckCircle fontSize="small" />
                        </IconButton>
                      )}
                      {msg.status === 'replied' && (
                        <IconButton
                          size="small"
                          color="success"
                          onClick={() => handleStatusChange(msg._id, 'resolved')}
                          title="Mark as Resolved"
                        >
                          <CheckCircle fontSize="small" />
                        </IconButton>
                      )}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Reply Dialog */}
      <Dialog open={replyDialogOpen} onClose={() => setReplyDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={1}>
            <Reply />
            Reply to {selectedMessage?.name}
          </Box>
          <Typography variant="caption" color="textSecondary">
            Subject: {selectedMessage?.subject}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2, mb: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
            <Typography variant="caption" color="textSecondary" display="block">
              Customer's message:
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              "{selectedMessage?.query}"
            </Typography>
          </Box>
          <TextField
            label="Your Reply"
            multiline
            rows={4}
            fullWidth
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Type your reply here..."
            variant="outlined"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReplyDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleSendReply}
            variant="contained"
            disabled={submitting}
            sx={{
              background: '#d4af37',
              color: '#1a1a1a',
              '&:hover': { background: '#c4a030' }
            }}
          >
            {submitting ? <CircularProgress size={24} /> : 'Send Reply'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ✅ NEW: Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ color: '#d32f2f' }}>
          <Box display="flex" alignItems="center" gap={1}>
            <Delete />
            Delete Message
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" sx={{ mt: 1 }}>
            Are you sure you want to delete this message from <strong>{messageToDelete?.name}</strong>?
          </Typography>
          <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
            Subject: {messageToDelete?.subject}
          </Typography>
          <Typography variant="caption" color="textSecondary" display="block" sx={{ mt: 0.5 }}>
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            sx={{
              background: '#d32f2f',
              color: 'white',
              '&:hover': { background: '#c62828' }
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default AdminMessages;