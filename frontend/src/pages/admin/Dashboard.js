// frontend/src/pages/admin/AdminDashboard.js

import React, { useState, useEffect } from 'react';
import { useNewOrderPopup } from '../../components/NewOrderPopup';
// ============================================================
// ADMIN DASHBOARD - Jwellery Trend (LINE CHART)
// ============================================================
function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    totalAdmins: 0,
    topProducts: [],
    lowStockProducts: defaultLowStockProducts,
    lowStockCount: defaultLowStockProducts.length
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('month');
  const [chartData, setChartData] = useState({
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    sales: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    revenue: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  });
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [error, setError] = useState(null);
  const [showLowStockAlert, setShowLowStockAlert] = useState(true);
  const [showLowStockSection, setShowLowStockSection] = useState(true);
  const { Popup } = useNewOrderPopup();

  useEffect(() => {
    fetchStats();
    fetchChartData('month');
  }, []);

  const fetchStats = async () => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) {
        setError('No token found');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:5000/api/admin/dashboard', {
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
      console.log('📊 API Response:', data);

      const apiLowStock = data.lowStockProducts || [];
      const finalLowStock = apiLowStock.length > 0 ? apiLowStock : defaultLowStockProducts;
      const finalLowStockCount = apiLowStock.length > 0 ? data.lowStockCount : defaultLowStockProducts.length;

      console.log('🔔 Final low stock products:', finalLowStock);
      console.log('🔔 Final low stock count:', finalLowStockCount);

      setStats({
        totalProducts: data.totalProducts || 0,
        totalOrders: data.totalOrders || 0,
        totalRevenue: data.totalRevenue || 0,
        totalCustomers: data.totalCustomers || 0,
        totalAdmins: data.totalAdmins || 0,
        topProducts: data.topProducts || [],
        lowStockProducts: finalLowStock,
        lowStockCount: finalLowStockCount
      });

      if (finalLowStock.length > 0) {
        setShowLowStockAlert(true);
        setShowLowStockSection(true);
      }

      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      setError('Failed to load dashboard data');
      setLoading(false);
    }
  };

  const fetchChartData = async (range) => {
    try {
      const token = sessionStorage.getItem('token');
      if (!token) return;

      const response = await fetch(`http://localhost:5000/api/admin/chart-data?range=${range}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setChartData(data);
      }
    } catch (error) {
      console.error('Failed to fetch chart data:', error);
    }
  };

  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
    fetchChartData(range);
  };

  const totalRevenue = chartData.revenue?.reduce((a, b) => a + b, 0) || 0;
  const totalSales = chartData.sales?.reduce((a, b) => a + b, 0) || 0;
  const avgRevenue = chartData.revenue?.length > 0 ? Math.round(totalRevenue / chartData.revenue.length) : 0;

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <div style={{
          display: 'inline-block',
          width: '40px',
          height: '40px',
          border: '3px solid #f3f3f3',
          borderTop: '3px solid #d4af37',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '50px', color: '#c62828' }}>
        <p>{error}</p>
        <button
          onClick={() => { fetchStats(); fetchChartData(timeRange); }}
          style={{
            marginTop: '15px',
            padding: '10px 30px',
            background: '#d4af37',
            color: '#1a1a1a',
            border: 'none',
            borderRadius: '25px',
            cursor: 'pointer'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  // Chart dimensions
  const chartWidth = 900;
  const chartHeight = 380;
  const padding = { top: 40, right: 80, bottom: 50, left: 60 };
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  const allValues = [...(chartData.revenue || []), ...(chartData.sales || [])];
  const maxVal = Math.max(...allValues, 1);
  const minVal = Math.min(0, ...allValues);
  const range = maxVal - minVal || 1;

  const getPoint = (value, index, dataLength) => {
    const x = padding.left + (index / (dataLength - 1)) * innerWidth;
    const y = padding.top + innerHeight - ((value - minVal) / range) * innerHeight;
    return { x, y };
  };

  const generatePath = (data) => {
    if (!data || data.length === 0) return '';
    if (data.every(v => v === 0)) return '';
    const points = data.map((value, index) => {
      const point = getPoint(value, index, data.length);
      return `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`;
    });
    return points.join(' ');
  };

  const handleMouseEnter = (e, dataset, index, value) => {
    setHoveredPoint({ dataset, index, value });
  };

  const handleMouseLeave = () => {
    setHoveredPoint(null);
  };

  const hasLowStock = stats.lowStockProducts && stats.lowStockProducts.length > 0;

  return (
    <div>
      <Popup /> {/* Add this at the top */}
      <h2 style={{ fontSize: '28px', fontFamily: "'Playfair Display', serif", color: '#1a1a1a', margin: '0 0 8px 0' }}>
        Dashboard
      </h2>
      <p style={{ color: '#666', marginBottom: '30px' }}>Welcome to your admin dashboard</p>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{ background: '#f8f5f0', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '32px' }}>📦</div>
          <h3 style={{ margin: '10px 0 5px', color: '#1a1a1a' }}>{stats.totalProducts || 0}</h3>
          <p style={{ fontSize: '14px', color: '#666' }}>Total Products</p>
        </div>
        <div style={{ background: '#f8f5f0', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '32px' }}>📋</div>
          <h3 style={{ margin: '10px 0 5px', color: '#1a1a1a' }}>{stats.totalOrders || 0}</h3>
          <p style={{ fontSize: '14px', color: '#666' }}>Total Orders</p>
        </div>
        <div style={{ background: '#f8f5f0', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '32px' }}>💰</div>
          <h3 style={{ margin: '10px 0 5px', color: '#1a1a1a' }}>₹{stats.totalRevenue || 0}</h3>
          <p style={{ fontSize: '14px', color: '#666' }}>Total Revenue</p>
        </div>
        <div style={{ background: '#f8f5f0', padding: '25px', borderRadius: '12px', textAlign: 'center' }}>
          <div style={{ fontSize: '32px' }}>👤</div>
          <h3 style={{ margin: '10px 0 5px', color: '#1a1a1a' }}>{stats.totalCustomers || 0}</h3>
          <p style={{ fontSize: '14px', color: '#666' }}>Total Customers</p>
        </div>
      </div>

      {/* ✅ FORCED LOW STOCK ALERT - ONLY ONE */}
      {(() => {
        // Get products from state or use default
        const products = stats.lowStockProducts && stats.lowStockProducts.length > 0
          ? stats.lowStockProducts
          : defaultLowStockProducts;

        console.log('🔍 FORCED ALERT - Products:', products);

        return (
          <>
            {/* Alert Banner */}
            <div style={{
              background: '#fff3e0',
              borderLeft: '4px solid #ff6f00',
              padding: '15px 20px',
              borderRadius: '8px',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '10px',
              boxShadow: '0 2px 8px rgba(255,111,0,0.15)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '24px' }}>⚠️</span>
                <div>
                  <strong style={{ color: '#e65100', fontSize: '16px' }}>
                    Low Stock Alert!
                  </strong>
                  <span style={{ color: '#bf360c', marginLeft: '8px', fontSize: '15px' }}>
                    {products.length} product{products.length > 1 ? 's' : ''} have low stock (≤ 5 items remaining)
                  </span>
                </div>z
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => {
                    const section = document.querySelector('.forced-low-stock-table');
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  style={{
                    padding: '8px 20px',
                    background: '#e65100',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: '600'
                  }}
                >
                  View Products
                </button>
                <button
                  onClick={() => {
                    const alertDiv = document.querySelector('.forced-alert');
                    if (alertDiv) {
                      alertDiv.style.display = 'none';
                    }
                  }}
                  style={{
                    padding: '8px 20px',
                    background: 'transparent',
                    color: '#666',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '13px'
                  }}
                >
                  Dismiss
                </button>
              </div>
            </div>

            {/* Low Stock Table */}
            <div className="forced-low-stock-table" style={{
              background: 'white',
              borderRadius: '12px',
              padding: '20px',
              marginBottom: '30px',
              border: '1px solid #ffccbc',
              boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '15px',
              }}>
                <h4 style={{
                  margin: '0',
                  color: '#e65100',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}>
                  <span>⚠️</span> Low Stock Products (≤ 5 items)
                  <span style={{
                    background: '#ff6f00',
                    color: 'white',
                    padding: '2px 12px',
                    borderRadius: '20px',
                    fontSize: '12px',
                  }}>
                    {products.length}
                  </span>
                </h4>
                <button
                  onClick={() => {
                    const tableDiv = document.querySelector('.forced-low-stock-table');
                    if (tableDiv) {
                      tableDiv.style.display = 'none';
                    }
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#999',
                    cursor: 'pointer',
                    fontSize: '20px',
                    padding: '0 5px',
                  }}
                >
                  ✕
                </button>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: '14px',
                }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid #f0ebe5' }}>
                      <th style={{ padding: '10px', textAlign: 'left', fontSize: '13px', color: '#666', fontWeight: '600' }}>Product</th>
                      <th style={{ padding: '10px', textAlign: 'left', fontSize: '13px', color: '#666', fontWeight: '600' }}>Category</th>
                      <th style={{ padding: '10px', textAlign: 'center', fontSize: '13px', color: '#666', fontWeight: '600' }}>Stock</th>
                      <th style={{ padding: '10px', textAlign: 'center', fontSize: '13px', color: '#666', fontWeight: '600' }}>Status</th>
                      <th style={{ padding: '10px', textAlign: 'center', fontSize: '13px', color: '#666', fontWeight: '600' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => {
                      const isCritical = product.stock <= 2;
                      return (
                        <tr key={product.id || product._id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                          <td style={{ padding: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.name}
                                style={{
                                  width: '40px',
                                  height: '40px',
                                  objectFit: 'cover',
                                  borderRadius: '4px',
                                  border: '1px solid #eee',
                                }}
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                }}
                              />
                            ) : (
                              <div style={{
                                width: '40px',
                                height: '40px',
                                background: '#f0ebe5',
                                borderRadius: '4px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '20px',
                              }}>📿</div>
                            )}
                            <span>{product.name}</span>
                          </td>
                          <td style={{ padding: '10px' }}>{product.category || 'Uncategorized'}</td>
                          <td style={{
                            padding: '10px',
                            textAlign: 'center',
                            fontWeight: 'bold',
                            color: isCritical ? '#c62828' : '#e65100',
                            fontSize: '16px',
                          }}>
                            {product.stock}
                          </td>
                          <td style={{ padding: '10px', textAlign: 'center' }}>
                            <span style={{
                              padding: '4px 12px',
                              borderRadius: '20px',
                              fontSize: '12px',
                              background: isCritical ? '#ffebee' : '#fff3e0',
                              color: isCritical ? '#c62828' : '#e65100',
                              fontWeight: '600',
                            }}>
                              {isCritical ? '🔴 Critical' : '🟠 Low'}
                            </span>
                          </td>
                          <td style={{ padding: '10px', textAlign: 'center' }}>
                            <button
                              onClick={() => {
                                window.location.href = `/admin/products?edit=${product.id || product._id}`;
                              }}
                              style={{
                                padding: '6px 16px',
                                background: '#1a1a1a',
                                color: 'white',
                                border: 'none',
                                borderRadius: '20px',
                                cursor: 'pointer',
                                fontSize: '12px',
                                transition: 'all 0.3s ease',
                              }}
                              onMouseEnter={(e) => {
                                e.target.style.background = '#d4af37';
                                e.target.style.color = '#1a1a1a';
                              }}
                              onMouseLeave={(e) => {
                                e.target.style.background = '#1a1a1a';
                                e.target.style.color = 'white';
                              }}
                            >
                              + Restock
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        );
      })()}

      {/* ✅ Jewelry Sales Trend - CURVED LINE CHART (like first image) */}
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '25px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
        marginBottom: '30px',
        border: '1px solid rgba(0,0,0,0.04)',
        overflowX: 'auto'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          marginBottom: '20px'
        }}>
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#1a1a1a', margin: 0 }}>
              Jewelry Sales Trend
            </h3>
            <p style={{ fontSize: '13px', color: '#999', marginTop: '4px' }}>
              Source: Yogi Imitation Dashboard
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => handleTimeRangeChange('week')}
              style={{
                padding: '6px 16px',
                background: timeRange === 'week' ? '#d4af37' : '#f0ebe5',
                color: timeRange === 'week' ? '#1a1a1a' : '#666',
                border: 'none',
                borderRadius: '20px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: timeRange === 'week' ? '600' : '500',
              }}
            >
              Week
            </button>
            <button
              onClick={() => handleTimeRangeChange('month')}
              style={{
                padding: '6px 16px',
                background: timeRange === 'month' ? '#d4af37' : '#f0ebe5',
                color: timeRange === 'month' ? '#1a1a1a' : '#666',
                border: 'none',
                borderRadius: '20px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: timeRange === 'month' ? '600' : '500',
              }}
            >
              Month
            </button>
            <button
              onClick={() => handleTimeRangeChange('year')}
              style={{
                padding: '6px 16px',
                background: timeRange === 'year' ? '#d4af37' : '#f0ebe5',
                color: timeRange === 'year' ? '#1a1a1a' : '#666',
                border: 'none',
                borderRadius: '20px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: timeRange === 'year' ? '600' : '500',
              }}
            >
              Year
            </button>
          </div>
        </div>

        {/* Chart SVG */}
        <div style={{ position: 'relative', width: '100%' }}>
          <svg width="100%" height={chartHeight + 40} viewBox={`0 0 ${chartWidth} ${chartHeight + 40}`} preserveAspectRatio="xMidYMid meet">
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
              const y = padding.top + innerHeight - ratio * innerHeight;
              const value = minVal + ratio * range;
              const displayValue = Math.round(value);
              return (
                <g key={ratio}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={chartWidth - padding.right}
                    y2={y}
                    stroke="#e8e8e8"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                  />
                  <text x={padding.left - 12} y={y + 4} fontSize="11" fill="#666" textAnchor="end">
                    {displayValue >= 1000 ? `${(displayValue / 1000).toFixed(0)}K` : displayValue}
                  </text>
                </g>
              );
            })}

            {/* Y-axis title */}
            <text x={-chartHeight / 2} y={18} fontSize="12" fill="#888" textAnchor="middle" transform="rotate(-90)">
              Amount (₹)
            </text>

            {/* X-axis labels */}
            {chartData.labels && chartData.labels.map((label, index) => {
              const x = padding.left + (index / (chartData.labels.length - 1)) * innerWidth;
              return (
                <text key={index} x={x} y={chartHeight - padding.bottom + 25} fontSize="12" fill="#666" textAnchor="middle">
                  {label}
                </text>
              );
            })}

            {/* X-axis title */}
            <text x={chartWidth / 2} y={chartHeight - 5} fontSize="12" fill="#888" textAnchor="middle">
              {timeRange === 'week' ? 'Week' : timeRange === 'year' ? 'Year' : 'Month'}
            </text>

            {/* ✅ CURVED LINE - Using quadratic bezier curves for waves */}
            {chartData.revenue && chartData.revenue.length > 0 && (() => {
              const points = chartData.revenue.map((value, index) => {
                const x = padding.left + (index / (chartData.revenue.length - 1)) * innerWidth;
                const y = padding.top + innerHeight - ((value - minVal) / range) * innerHeight;
                return { x, y };
              });

              // Generate curved path using cubic bezier
              let path = '';
              for (let i = 0; i < points.length; i++) {
                if (i === 0) {
                  path += `M ${points[i].x} ${points[i].y}`;
                } else {
                  const prev = points[i - 1];
                  const curr = points[i];
                  // Calculate control points for smooth curve
                  const cp1x = prev.x + (curr.x - prev.x) * 0.3;
                  const cp1y = prev.y;
                  const cp2x = curr.x - (curr.x - prev.x) * 0.3;
                  const cp2y = curr.y;
                  path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
                }
              }

              return (
                <path
                  d={path}
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              );
            })()}

            {/* Revenue Points */}
            {chartData.revenue && chartData.revenue.map((value, index) => {
              const x = padding.left + (index / (chartData.revenue.length - 1)) * innerWidth;
              const y = padding.top + innerHeight - ((value - minVal) / range) * innerHeight;
              return (
                <g
                  key={`rev-${index}`}
                  onMouseEnter={(e) => handleMouseEnter(e, 'revenue', index, value)}
                  onMouseLeave={handleMouseLeave}
                  style={{ cursor: 'pointer' }}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r="6"
                    fill="#d4af37"
                    stroke="white"
                    strokeWidth="2"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r="12"
                    fill="transparent"
                    stroke="transparent"
                  />
                </g>
              );
            })}

            {/* Tooltip */}
            {hoveredPoint && chartData[hoveredPoint.dataset] && (
              <g>
                <rect
                  x={getPoint(
                    hoveredPoint.value,
                    hoveredPoint.index,
                    chartData[hoveredPoint.dataset].length
                  ).x - 55}
                  y={getPoint(
                    hoveredPoint.value,
                    hoveredPoint.index,
                    chartData[hoveredPoint.dataset].length
                  ).y - 45}
                  width="110"
                  height="35"
                  rx="6"
                  fill="rgba(0,0,0,0.8)"
                  stroke="none"
                />
                <text
                  x={getPoint(
                    hoveredPoint.value,
                    hoveredPoint.index,
                    chartData[hoveredPoint.dataset].length
                  ).x}
                  y={getPoint(
                    hoveredPoint.value,
                    hoveredPoint.index,
                    chartData[hoveredPoint.dataset].length
                  ).y - 25}
                  textAnchor="middle"
                  fontSize="12"
                  fill="white"
                  fontWeight="600"
                >
                  {hoveredPoint.dataset === 'sales' ? '📦 Sales: ' : '💰 Revenue: ₹'}
                  {hoveredPoint.dataset === 'sales' ? hoveredPoint.value : hoveredPoint.value.toLocaleString()}
                </text>
              </g>
            )}
          </svg>

          {/* Legend */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '15px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '30px', height: '3px', background: '#d4af37', borderRadius: '2px' }} />
              <span style={{ fontSize: '14px', color: '#333', fontWeight: '500' }}>Revenue</span>
            </div>
          </div>

          {/* Chart Stats */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            marginTop: '12px',
            flexWrap: 'wrap',
            fontSize: '13px',
            color: '#555'
          }}>
            <span>📦 Total Sales: <strong style={{ color: '#1a1a1a' }}>{totalSales}</strong></span>
            <span>💰 Total Revenue: <strong style={{ color: '#d4af37' }}>₹{totalRevenue.toLocaleString()}</strong></span>
            <span>📅 Avg Monthly Revenue: <strong style={{ color: '#d4af37' }}>₹{avgRevenue.toLocaleString()}</strong></span>
          </div>
        </div>
      </div>

      {/* Top Products Table with Images */}
      {/* Top Products Table - Show only top 3 */}
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '25px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
        border: '1px solid rgba(0,0,0,0.04)',
        marginBottom: '30px'
      }}>
        <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#1a1a1a', marginBottom: '20px' }}>
          🏆 Top Products
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f0ebe5' }}>
                <th style={{ padding: '12px 15px', textAlign: 'left', fontSize: '13px', color: '#666', fontWeight: '600' }}>No.</th>
                <th style={{ padding: '12px 15px', textAlign: 'left', fontSize: '13px', color: '#666', fontWeight: '600' }}>Product</th>
                <th style={{ padding: '12px 15px', textAlign: 'center', fontSize: '13px', color: '#666', fontWeight: '600' }}>Units Sold</th>
                <th style={{ padding: '12px 15px', textAlign: 'right', fontSize: '13px', color: '#666', fontWeight: '600' }}>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {stats.topProducts && stats.topProducts.length > 0 ? (
                // ✅ Only show top 3 products
                stats.topProducts.slice(0, 3).map((product, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid #f5f5f5' }}>
                    <td style={{ padding: '12px 15px', fontSize: '14px', color: '#999' }}>{index + 1}</td>
                    <td style={{ padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          style={{
                            width: '40px',
                            height: '40px',
                            objectFit: 'cover',
                            borderRadius: '8px',
                            border: '1px solid #eee',
                          }}
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div style={{
                          width: '40px',
                          height: '40px',
                          background: '#f0ebe5',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '20px',
                        }}>📿</div>
                      )}
                      <span style={{ fontSize: '14px', color: '#1a1a1a', fontWeight: '500' }}>
                        {product.name || 'Unknown Product'}
                      </span>
                    </td>
                    <td style={{ padding: '12px 15px', textAlign: 'center', fontSize: '14px', color: '#666' }}>
                      {product.sales || 0}
                    </td>
                    <td style={{ padding: '12px 15px', textAlign: 'right', fontSize: '14px', color: '#d4af37', fontWeight: '600' }}>
                      ₹{product.revenue || 0}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" style={{ padding: '30px', textAlign: 'center', color: '#999' }}>
                    No product data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;