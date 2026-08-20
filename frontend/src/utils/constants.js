// App Constants

export const APP_NAME = 'Yogi Imitation';
export const APP_DESCRIPTION = 'Premium Quality Imitation Jewelry';

export const STORE_INFO = {
  name: 'Yogi Imitation',
  address: 'G 98, Sumeru City Mall, Sudama Chowk, Mota Varachha, Surat, Gujarat 394101',
  phone: '09624446000',
  email: 'info@yogiimitation.com',
  hours: 'Open 24 Hours',
  whatsapp: '919624446000',
};

export const CATEGORIES = [
  'Necklaces',
  'Earrings',
  'Bangles',
  'Rings',
  'Bridal Sets',
  'Mangalsutra',
  'Anklets',
  'Hair Accessories',
];

export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
};

export const PAYMENT_METHODS = {
  COD: 'cod',
  ONLINE: 'online',
};

export const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'low_to_high', label: 'Price: Low to High' },
  { value: 'high_to_low', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' },
  { value: 'popular', label: 'Most Popular' },
];

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';