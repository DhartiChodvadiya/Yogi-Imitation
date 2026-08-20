// Error handling utilities

export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error
    const message = error.response.data?.error || error.response.data?.message || 'An error occurred';
    const status = error.response.status;
    
    switch (status) {
      case 400:
        return { message: 'Bad request: ' + message, status };
      case 401:
        return { message: 'Please login to continue', status };
      case 403:
        return { message: 'You don\'t have permission to do this', status };
      case 404:
        return { message: 'Resource not found', status };
      case 500:
        return { message: 'Server error. Please try again later', status };
      default:
        return { message, status };
    }
  } else if (error.request) {
    // Request made but no response
    return { message: 'Network error. Please check your connection', status: 0 };
  } else {
    // Something else happened
    return { message: error.message || 'An unexpected error occurred', status: -1 };
  }
};

export const showError = (error, setError) => {
  const { message } = handleApiError(error);
  setError(message);
  return message;
};

export const isNetworkError = (error) => {
  return !error.response && error.request;
};

export const isAuthError = (error) => {
  return error.response && error.response.status === 401;
};

export const isServerError = (error) => {
  return error.response && error.response.status >= 500;
};