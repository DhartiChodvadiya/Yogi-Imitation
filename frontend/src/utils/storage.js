// Local storage helpers

const PREFIX = 'yogi_';

export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(`${PREFIX}${key}`);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from storage:', error);
      return null;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to storage:', error);
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(`${PREFIX}${key}`);
    } catch (error) {
      console.error('Error removing from storage:', error);
    }
  },

  clear: () => {
    try {
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(PREFIX)) {
          localStorage.removeItem(key);
        }
      });
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};

// Specific storage helpers
export const setAuthToken = (token) => {
  storage.set('auth_token', token);
};

export const getAuthToken = () => {
  return storage.get('auth_token');
};

export const removeAuthToken = () => {
  storage.remove('auth_token');
};

export const setUserData = (user) => {
  storage.set('user', user);
};

export const getUserData = () => {
  return storage.get('user');
};

export const removeUserData = () => {
  storage.remove('user');
};

export const setGuestCart = (cart) => {
  storage.set('guest_cart', cart);
};

export const getGuestCart = () => {
  return storage.get('guest_cart') || { items: [], total: 0 };
};

export const removeGuestCart = () => {
  storage.remove('guest_cart');
};