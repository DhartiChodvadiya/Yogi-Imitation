import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  IconButton,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
  MenuItem,
  Grid,
  Snackbar,
  Alert,
  CircularProgress,
  Avatar,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  CloudUpload,
} from '@mui/icons-material';
import { productAPI, categoryAPI } from '../../services/api';

// ============================================================
// ADMIN PRODUCTS
// ============================================================
function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    discount: '',
    description: '',
    stock: '',
    images: [],
    featured: false,
    isNew: false,
    isBestseller: false
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
  try {
    setLoading(true);
    const token = sessionStorage.getItem('token');
    
    // ✅ Direct fetch to API
    const response = await fetch('http://localhost:5000/api/products', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('📊 Response status:', response.status);
    
    const data = await response.json();
    console.log('📦 Products from API:', data);
    console.log('📦 Is array?', Array.isArray(data));
    console.log('📦 Number of products:', data.length);
    
    // ✅ Set products only if it's an array
    if (Array.isArray(data)) {
      setProducts(data);
    } else {
      console.error('API returned non-array:', data);
      setProducts([]);
    }
  } catch (error) {
    console.error('Failed to fetch products:', error);
    setProducts([]);
  } finally {
    setLoading(false);
  }
};


const handleMultipleImageChange = (e) => {
  const files = Array.from(e.target.files);
  if (files.length === 0) return;

  const newPreviews = [];
  const newImages = [];

  files.forEach((file) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      newPreviews.push(reader.result);
      newImages.push(reader.result);

      if (newPreviews.length === files.length) {
        setImagePreviews([...imagePreviews, ...newPreviews]);
        setFormData({ ...formData, images: [...formData.images, ...newImages] });
      }
    };
    reader.readAsDataURL(file);
  });
};

const removeImage = (index) => {
  const newPreviews = imagePreviews.filter((_, i) => i !== index);
  const newImages = formData.images.filter((_, i) => i !== index);
  setImagePreviews(newPreviews);
  setFormData({ ...formData, images: newImages });
};

const handleEdit = (product) => {
  setEditingProduct(product);
  setFormData({
    name: product.name || '',
    category: product.category || '',
    price: product.price || '',
    discount: product.discount || '',
    description: product.description || '',
    stock: product.stock || '',
    images: product.images || [],
    featured: product.featured || false,
    isNew: product.isNew || false,
    isBestseller: product.isBestseller || false
  });
  setImagePreviews(product.images || []);
  setShowForm(true);
};

const handleSubmit = async (e) => {
  e.preventDefault();
  const token = sessionStorage.getItem('token');

  if (!token) {
    alert('Please login as admin');
    return;
  }

  try {
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      discount: parseFloat(formData.discount) || 0,
      stock: parseInt(formData.stock) || 0
    };

    const url = editingProduct
      ? `/api/products/${editingProduct._id}`
      : '/api/products';

    const method = editingProduct ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(productData)
    });

    if (response.ok) {
      setShowForm(false);
      setEditingProduct(null);
      setImagePreviews([]);
      setFormData({
        name: '',
        category: '',
        price: '',
        discount: '',
        description: '',
        stock: '',
        images: [],
        featured: false,
        isNew: false,
        isBestseller: false
      });
      await fetchProducts();
      alert(editingProduct ? 'Product updated successfully!' : 'Product added successfully!');
    } else {
      const error = await response.json();
      alert('❌ Failed: ' + (error.error || 'Unknown error'));
    }
  } catch (error) {
    console.error('Failed to save product:', error);
    alert('❌ Failed to save product. Please try again.');
  }
};

const handleDelete = async (id) => {
  if (!window.confirm('Are you sure you want to delete this product?')) return;

  const token = sessionStorage.getItem('token');
  if (!token) {
    alert('Please login as admin');
    return;
  }

  try {
    const response = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (response.ok) {
      await fetchProducts();
      alert('Product deleted successfully!');
    } else {
      alert('Failed to delete product.');
    }
  } catch (error) {
    console.error('Failed to delete product:', error);
    alert('Failed to delete product.');
  }
};

const handleCancel = () => {
  setShowForm(false);
  setEditingProduct(null);
  setImagePreviews([]);
  setFormData({
    name: '',
    category: '',
    price: '',
    discount: '',
    description: '',
    stock: '',
    images: [],
    featured: false,
    isNew: false,
    isBestseller: false
  });
};

if (loading) {
  return <div style={{ textAlign: 'center', padding: '50px' }}>Loading...</div>;
}

return (
  <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
      <div>
        <h2 style={{ fontSize: '24px', fontFamily: "'Playfair Display', serif", color: '#1a1a1a', margin: 0 }}>
          Manage Products
        </h2>
        <p style={{ color: '#666', fontSize: '14px', marginTop: '4px' }}>
          Add, edit, and manage your product inventory
        </p>
      </div>
      <button
        onClick={() => {
          setShowForm(!showForm);
          setEditingProduct(null);
          setImagePreviews([]);
          setFormData({
            name: '',
            category: '',
            price: '',
            discount: '',
            description: '',
            stock: '',
            images: [],
            featured: false,
            isNew: false,
            isBestseller: false
          });
        }}
        style={{
          padding: '10px 24px',
          background: showForm ? '#666' : '#1a1a1a',
          color: 'white',
          border: 'none',
          borderRadius: '25px',
          cursor: 'pointer',
          fontSize: '14px'
        }}
      >
        {showForm ? 'Cancel' : '+ Add Product'}
      </button>
    </div>

    {showForm && (
      <div style={{ background: '#f8f5f0', padding: '30px', borderRadius: '12px', marginBottom: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>
          {editingProduct ? 'Edit Product' : '➕ Add New Product'}
        </h3>
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Product Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
                placeholder="e.g., Bridal Diamond Necklace"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
                required
              >
                <option value="">Select Category</option>
                <option value="Necklaces">Necklaces</option>
                <option value="Earrings">Earrings</option>
                <option value="Bangles">Bangles</option>
                <option value="Rings">Rings</option>
                <option value="Bridal Sets">Bridal Sets</option>
                <option value="Mangalsutra">Mangalsutra</option>
                <option value="Anklets">Anklets</option>
                <option value="Hair Accessories">Hair Accessories</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Price (₹) *
              </label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
                placeholder="e.g., 2999"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Discount (%)
              </label>
              <input
                type="number"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
                placeholder="e.g., 20"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Stock *
              </label>
              <input
                type="number"
                required
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
                placeholder="e.g., 15"
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
                Product Images (Multiple)
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleMultipleImageChange}
                style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '8px' }}
              />
              {imagePreviews.length > 0 && (
                <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {imagePreviews.map((img, index) => (
                    <div key={index} style={{ position: 'relative' }}>
                      <img
                        src={img}
                        alt={`Preview ${index + 1}`}
                        style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #ddd' }}
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        style={{
                          position: 'absolute',
                          top: '-5px',
                          right: '-5px',
                          background: '#ffebee',
                          color: '#c62828',
                          border: 'none',
                          borderRadius: '50%',
                          width: '20px',
                          height: '20px',
                          cursor: 'pointer',
                          fontSize: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '5px' }}>
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '8px' }}
              placeholder="Describe your product..."
            />
          </div>

          <div style={{ marginTop: '15px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <label>
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              /> Featured Product
            </label>
            <label>
              <input
                type="checkbox"
                checked={formData.isNew}
                onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
              /> New Arrival
            </label>
            <label>
              <input
                type="checkbox"
                checked={formData.isBestseller}
                onChange={(e) => setFormData({ ...formData, isBestseller: e.target.checked })}
              /> Bestseller
            </label>
          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
            <button
              type="submit"
              style={{
                padding: '12px 30px',
                background: '#d4af37',
                color: '#1a1a1a',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px'
              }}
            >
              {editingProduct ? '💾 Update Product' : '➕ Add Product'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              style={{
                padding: '12px 30px',
                background: '#666',
                color: 'white',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )}

    <div style={{
      background: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      overflowX: 'auto'
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
        <thead>
          <tr style={{ background: '#f8f5f0', borderBottom: '2px solid #eee' }}>
            <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Image</th>
            <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Product</th>
            <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Category</th>
            <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Price</th>
            <th style={{ padding: '15px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>Stock</th>
            <th style={{ padding: '15px', textAlign: 'center', fontSize: '13px', fontWeight: '600' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
                No products added yet
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product._id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    background: '#f0ebe5',
                    borderRadius: '8px',
                    overflow: 'hidden'
                  }}>
                    {product.images && product.images.length > 0 && product.images[0] ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '100%',
                        fontSize: '24px'
                      }}>
                        📿
                      </div>
                    )}
                  </div>
                </td>
                <td style={{ padding: '15px', fontSize: '14px' }}>{product.name}</td>
                <td style={{ padding: '15px', fontSize: '14px' }}>{product.category}</td>
                <td style={{ padding: '15px', fontSize: '14px' }}>₹{product.price}</td>
                <td style={{ padding: '15px', fontSize: '14px' }}>
                  <span style={{
                    background: product.stock > 10 ? '#e8f5e9' : '#fff3e0',
                    color: product.stock > 10 ? '#2e7d32' : '#e65100',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '12px'
                  }}>
                    {product.stock}
                  </span>
                </td>
                <td style={{ padding: '15px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                    <button
                      onClick={() => handleEdit(product)}
                      style={{
                        padding: '6px 16px',
                        background: '#e3f2fd',
                        color: '#0d47a1',
                        border: 'none',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '500'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      style={{
                        padding: '6px 16px',
                        background: '#ffebee',
                        color: '#c62828',
                        border: 'none',
                        borderRadius: '20px',
                        cursor: 'pointer',
                        fontSize: '12px',
                        fontWeight: '500'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);
}

export default AdminProducts;