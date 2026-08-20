// frontend/src/pages/user/OrderDetailsPage.js

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    Box,
    Typography,
    Paper,
    Chip,
    Button,
    CircularProgress,
    Card,
    CardContent,
    Grid,
    Divider,
    Avatar,
} from '@mui/material';
import {
    ShoppingBag,
    LocalShipping,
    CheckCircle,
    Cancel,
    Inventory,
    HourglassEmpty,
    Person,
    Phone,
    LocationOn,
    Email,
    Payment,
    ArrowBack,
} from '@mui/icons-material';

const OrderDetailsPage = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchOrderDetails();
    }, [orderId]);

    const fetchOrderDetails = async () => {
        try {
            setLoading(true);
            const token = sessionStorage.getItem('token');

            if (!token) {
                navigate('/login');
                return;
            }

            const response = await fetch(`/api/orders/details/${orderId}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                console.log('📦 Order details fetched:', data);
                setOrder(data);
            } else if (response.status === 404) {
                setError('Order not found');
            } else if (response.status === 403) {
                setError('You do not have permission to view this order');
            } else {
                const errorData = await response.json();
                setError(errorData.error || 'Failed to fetch order details');
            }
        } catch (error) {
            console.error('Failed to fetch order details:', error);
            setError('Failed to connect to server');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'pending': return '#ff9800';
            case 'processing': return '#2196f3';
            case 'shipped': return '#9c27b0';
            case 'delivered': return '#4caf50';
            case 'cancelled': return '#f44336';
            default: return '#1a1a1a';
        }
    };

    const getStatusIcon = (status) => {
        switch (status?.toLowerCase()) {
            case 'pending':
                return <HourglassEmpty sx={{ fontSize: 20 }} />;
            case 'processing':
                return <Inventory sx={{ fontSize: 20 }} />;
            case 'shipped':
                return <LocalShipping sx={{ fontSize: 20 }} />;
            case 'delivered':
                return <CheckCircle sx={{ fontSize: 20 }} />;
            case 'cancelled':
                return <Cancel sx={{ fontSize: 20 }} />;
            default:
                return <ShoppingBag sx={{ fontSize: 20 }} />;
        }
    };

    // frontend/src/pages/user/OrderDetailsPage.js

    // ✅ Updated: Handles MongoDB Date objects
    const formatDate = (dateString) => {
        if (!dateString) return '-';
        try {
            let date;

            // Handle MongoDB Date object
            if (typeof dateString === 'object') {
                if (dateString.$date) {
                    date = new Date(dateString.$date);
                } else {
                    date = new Date(dateString);
                }
            } else {
                date = new Date(dateString);
            }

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


    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <CircularProgress sx={{ color: '#d4af37' }} />
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography color="error" variant="h6">{error}</Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate('/orders')}
                    sx={{ mt: 2, bgcolor: '#1a1a1a', '&:hover': { bgcolor: '#333' } }}
                >
                    Back to Orders
                </Button>
            </Box>
        );
    }

    if (!order) {
        return (
            <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="h6">Order not found</Typography>
                <Button
                    variant="contained"
                    onClick={() => navigate('/orders')}
                    sx={{ mt: 2, bgcolor: '#1a1a1a', '&:hover': { bgcolor: '#333' } }}
                >
                    Back to Orders
                </Button>
            </Box>
        );
    }

    const status = order.status || order.orderStatus || 'pending';
    const statusColor = getStatusColor(status);
    const statusIcon = getStatusIcon(status);
    const isCancelled = status.toLowerCase() === 'cancelled';

    return (
        <Box>
            {/* Back Button */}
            <Button
                startIcon={<ArrowBack />}
                onClick={() => navigate('/orders')}
                sx={{ mb: 3, color: '#1a1a1a' }}
            >
                Back to Orders
            </Button>

            {/* Order Header */}
            <Paper sx={{ p: 3, mb: 3, borderRadius: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2 }}>
                    <Box>
                        <Typography variant="h5" sx={{ fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>
                            Order #{order._id?.slice(-8) || 'N/A'}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Placed on {formatDate(order.createdAt)}
                        </Typography>
                    </Box>
                    <Chip
                        icon={statusIcon}
                        label={status.toUpperCase()}
                        sx={{
                            bgcolor: statusColor,
                            color: 'white',
                            fontWeight: 600,
                            px: 2,
                            py: 1,
                            '& .MuiChip-icon': { color: 'white' }
                        }}
                    />
                </Box>
            </Paper>

            <Grid container spacing={3}>
                {/* Customer Information */}
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, borderRadius: 2, height: '100%' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Person sx={{ color: '#d4af37' }} />
                            Customer Information
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Person sx={{ fontSize: 16, color: '#999' }} />
                                <strong>Name:</strong> {order.shippingAddress?.fullName || order.userName || 'N/A'}
                            </Typography>
                            <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Email sx={{ fontSize: 16, color: '#999' }} />
                                <strong>Email:</strong> {order.userEmail || 'N/A'}
                            </Typography>
                            <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Phone sx={{ fontSize: 16, color: '#999' }} />
                                <strong>Phone:</strong> {order.shippingAddress?.phone || 'N/A'}
                            </Typography>
                            <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Payment sx={{ fontSize: 16, color: '#999' }} />
                                <strong>Payment:</strong> {order.paymentMethod || 'N/A'}
                            </Typography>
                            <Typography variant="body2" sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                                <LocationOn sx={{ fontSize: 16, color: '#999' }} />
                                <strong>Address:</strong>
                                <span>
                                    {order.shippingAddress?.address || 'N/A'}
                                    {order.shippingAddress?.city && `, ${order.shippingAddress.city}`}
                                    {order.shippingAddress?.state && `, ${order.shippingAddress.state}`}
                                    {order.shippingAddress?.pincode && ` - ${order.shippingAddress.pincode}`}
                                </span>
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>

                {/* Order Summary */}
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3, borderRadius: 2, height: '100%' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <ShoppingBag sx={{ color: '#d4af37' }} />
                            Order Summary
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <Typography variant="body2">
                                <strong>Total Items:</strong> {order.items?.length || 0}
                            </Typography>
                            <Typography variant="body2">
                                <strong>Payment Status:</strong> {order.paymentStatus || 'N/A'}
                            </Typography>
                            <Typography variant="body2">
                                <strong>Order Status:</strong>{' '}
                                <Chip
                                    label={status}
                                    size="small"
                                    sx={{
                                        bgcolor: statusColor,
                                        color: 'white',
                                        fontWeight: 500,
                                        textTransform: 'capitalize'
                                    }}
                                />
                            </Typography>
                            <Divider sx={{ my: 1 }} />
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="h6" sx={{ fontWeight: 700 }}>Total Amount</Typography>
                                <Typography variant="h5" sx={{ fontWeight: 700, color: '#d4af37' }}>
                                    ₹{order.totalAmount || 0}
                                </Typography>
                            </Box>
                        </Box>
                    </Paper>
                </Grid>

                {/* Order Items */}
                <Grid item xs={12}>
                    <Paper sx={{ p: 3, borderRadius: 2 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Inventory sx={{ color: '#d4af37' }} />
                            Order Items
                        </Typography>
                        {order.items?.map((item, index) => {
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
                                        py: 2,
                                        borderBottom: index < order.items.length - 1 ? '1px solid #eee' : 'none'
                                    }}
                                >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        {item.image ? (
                                            <Avatar
                                                src={item.image}
                                                alt={item.name}
                                                variant="rounded"
                                                sx={{ width: 60, height: 60 }}
                                            />
                                        ) : (
                                            <Avatar
                                                variant="rounded"
                                                sx={{ width: 60, height: 60, bgcolor: '#f0ebe5' }}
                                            >
                                                💍
                                            </Avatar>
                                        )}
                                        <Box>
                                            <Typography variant="body1" sx={{ fontWeight: 500 }}>
                                                {item.name || 'Product'}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                Category: {item.category || 'N/A'}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                                                Qty: {itemQty} × ₹{itemPrice}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Typography variant="h6" sx={{ fontWeight: 600, color: '#d4af37' }}>
                                        ₹{itemTotal}
                                    </Typography>
                                </Box>
                            );
                        })}

                        <Divider sx={{ my: 2 }} />
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Box sx={{ textAlign: 'right' }}>
                                <Typography variant="body2" color="text.secondary">
                                    Subtotal: ₹{order.totalAmount || 0}
                                </Typography>
                                <Typography variant="h5" sx={{ fontWeight: 700, color: '#d4af37' }}>
                                    Total: ₹{order.totalAmount || 0}
                                </Typography>
                            </Box>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default OrderDetailsPage; 