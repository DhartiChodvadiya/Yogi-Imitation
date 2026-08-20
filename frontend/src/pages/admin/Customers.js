// frontend/src/pages/admin/AdminCustomers.js

import React, { useState, useEffect } from 'react';
import { Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, CircularProgress, Box } from '@mui/material';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setError('No token found');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/admin/customers', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.status === 401 || response.status === 403) {
        sessionStorage.clear();
        window.location.href = '/admin/login';
        return;
      }

      const data = await response.json();
      console.log('📊 Customers data:', data);
      
      setCustomers(data.customers || []);
      setTotal(data.total || 0);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch customers:', error);
      setError('Failed to load customers');
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <div>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif" }}>
          Manage Customers
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Total Customers: <strong>{total}</strong>
        </Typography>
      </Box>

      {customers.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" color="textSecondary">
            No customers found
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Customers will appear here when users register on the site.
          </Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f8f5f0' }}>
                <TableCell><strong>#</strong></TableCell>
                <TableCell><strong>Full Name</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Phone</strong></TableCell>
                <TableCell><strong>Address</strong></TableCell>
                <TableCell><strong>Joined</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {customers.map((customer, index) => (
                <TableRow key={customer.id} hover>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <strong>{customer.fullName || 'N/A'}</strong>
                  </TableCell>
                  <TableCell>{customer.email}</TableCell>
                  <TableCell>{customer.phone || 'N/A'}</TableCell>
                  <TableCell>
                    {customer.shippingAddress ? (
                      <div>
                        <div style={{ fontSize: '13px', color: '#1a1a1a' }}>
                          {customer.shippingAddress.address || ''}
                        </div>
                        <div style={{ fontSize: '12px', color: '#666' }}>
                          {customer.shippingAddress.city || ''}, {customer.shippingAddress.state || ''} 
                          {customer.shippingAddress.pincode ? ` - ${customer.shippingAddress.pincode}` : ''}
                        </div>
                      </div>
                    ) : (
                      <span style={{ color: '#999', fontSize: '13px' }}>No address</span>
                    )}
                  </TableCell>
                  <TableCell>{formatDate(customer.createdAt)}</TableCell>
                  <TableCell>
                    <Chip 
                      label="Active" 
                      size="small" 
                      color="success" 
                      variant="outlined"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
};

export default AdminCustomers;