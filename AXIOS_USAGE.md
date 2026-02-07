# Enhanced Axios Instance - Usage Guide

## ✅ What's Implemented

1. **Auto Token Injection** - Token automatically added to requests
2. **Global Error Handling** - All HTTP errors handled globally
3. **Auto Loader** - Loader automatically shown/hidden
4. **Request Logging** - Development mode logging
5. **401 Handling** - Auto logout and redirect to login
6. **User-Friendly Error Messages** - SnackBar notifications

---

## 🚀 How to Use

### Method 1: Using Helper Functions (Recommended)

```javascript
import { get, post, put, del, patch } from '@/utils/axiosInstance';

// GET request
const fetchUsers = async () => {
  try {
    const response = await get('/users');
    console.log(response.data);
  } catch (error) {
    // Error already handled by interceptor
    // Just handle component-specific logic if needed
  }
};

// POST request
const createUser = async (userData) => {
  try {
    const response = await post('/users', userData);
    console.log('User created:', response.data);
  } catch (error) {
    // Error handled globally
  }
};

// PUT request
const updateUser = async (userId, userData) => {
  try {
    const response = await put(`/users/${userId}`, userData);
    console.log('User updated:', response.data);
  } catch (error) {
    // Error handled globally
  }
};

// DELETE request
const deleteUser = async (userId) => {
  try {
    const response = await del(`/users/${userId}`);
    console.log('User deleted');
  } catch (error) {
    // Error handled globally
  }
};
```

---

### Method 2: Using axiosInstance Directly

```javascript
import axiosInstance from '@/utils/axiosInstance';

// GET request
const fetchData = async () => {
  try {
    const response = await axiosInstance.get('/api/data');
    return response.data;
  } catch (error) {
    // Error handled by interceptor
  }
};

// POST request
const submitForm = async (formData) => {
  try {
    const response = await axiosInstance.post('/api/submit', formData);
    return response.data;
  } catch (error) {
    // Error handled by interceptor
  }
};
```

---

### Method 3: Using Existing apiClient (Backward Compatible)

```javascript
import apiClient from '@/utils/apiClient';

// GET request
const fetchUsers = async () => {
  try {
    const data = await apiClient({
      url: '/users',
      method: 'GET',
    });
    console.log(data);
  } catch (error) {
    // Error handled by interceptor
  }
};

// POST request
const createUser = async (userData) => {
  try {
    const data = await apiClient({
      url: '/users',
      method: 'POST',
      data: userData,
    });
    console.log('User created:', data);
  } catch (error) {
    // Error handled by interceptor
  }
};
```

---

## ⚙️ Advanced Configuration

### Disable Auto Loader for Specific Request

```javascript
import { get } from '@/utils/axiosInstance';

const fetchDataSilently = async () => {
  const response = await get('/api/data', {
    showLoader: false, // Disable loader for this request
  });
  return response.data;
};
```

### Custom Headers

```javascript
import { post } from '@/utils/axiosInstance';

const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await post('/api/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};
```

### Request Timeout

```javascript
import axiosInstance from '@/utils/axiosInstance';

const fetchWithCustomTimeout = async () => {
  const response = await axiosInstance.get('/api/data', {
    timeout: 5000, // 5 seconds
  });
  return response.data;
};
```

---

## 🔒 Authentication Flow

### Login Example

```javascript
import { post } from '@/utils/axiosInstance';
import { useDispatch } from 'react-redux';
import { setLogin } from '@/store/slice/login';

const handleLogin = async (email, password) => {
  const dispatch = useDispatch();

  try {
    const response = await post('/auth/login', { email, password });

    const { token, user } = response.data;

    // Store token and user in Redux
    dispatch(setLogin({ token, user }));

    // Future requests will automatically include this token
    return response.data;
  } catch (error) {
    // Error handled by interceptor (shows error message)
  }
};
```

### Automatic Token Injection

After login, ALL future requests will automatically include the token:

```javascript
// No need to manually add Authorization header
const response = await get('/api/protected-route');
// Token is automatically added by request interceptor
```

---

## 🎯 Error Handling

### HTTP Status Codes Handled

| Status | Description | Action |
|--------|-------------|--------|
| 401 | Unauthorized | Auto logout + redirect to /login |
| 403 | Forbidden | Show "Access denied" message |
| 404 | Not Found | Show "Resource not found" |
| 422 | Validation Error | Show validation message |
| 429 | Too Many Requests | Show "Try again later" |
| 500-504 | Server Error | Show "Server error" message |
| Network Error | No internet | Show "Check internet connection" |
| Timeout | Request timeout | Show "Request timeout" |

### All errors automatically:
- Hide the loader
- Show user-friendly SnackBar notification
- Log error to console (development mode)
- Can be sent to error tracking service (Sentry - future)

---

## 🧪 Testing Examples

### Test API Call in Component

```javascript
'use client';

import { useState } from 'react';
import { get, post } from '@/utils/axiosInstance';
import MDButton from '@/components/MDButton';
import MDBox from '@/components/MDBox';

export default function TestApiPage() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const response = await get('/api/users');
      setUsers(response.data);
    } catch (error) {
      // Error handled globally
      console.log('Fetch failed');
    }
  };

  const createUser = async () => {
    try {
      const newUser = { name: 'John Doe', email: 'john@example.com' };
      const response = await post('/api/users', newUser);
      console.log('User created:', response.data);
      fetchUsers(); // Refresh list
    } catch (error) {
      // Error handled globally
    }
  };

  return (
    <MDBox p={4}>
      <MDButton onClick={fetchUsers} variant="contained" color="primary">
        Fetch Users
      </MDButton>
      <MDButton onClick={createUser} variant="contained" color="success" sx={{ ml: 2 }}>
        Create User
      </MDButton>

      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </MDBox>
  );
}
```

---

## 📊 Benefits

✅ **No repetitive code** - Token injection automatic
✅ **Consistent error handling** - All errors handled in one place
✅ **Better UX** - Auto loader + friendly error messages
✅ **Easy debugging** - Development mode logging
✅ **Secure** - Auto logout on 401
✅ **Backward compatible** - Old apiClient still works

---

## 🔄 Migration Guide

### Old Code:
```javascript
import axios from 'axios';

const fetchData = async () => {
  try {
    const token = getTokenFromSomewhere();
    const response = await axios.get('/api/data', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  } catch (error) {
    console.error('Error:', error);
    alert('Something went wrong');
  }
};
```

### New Code:
```javascript
import { get } from '@/utils/axiosInstance';

const fetchData = async () => {
  try {
    const response = await get('/api/data');
    return response.data;
  } catch (error) {
    // Error handled globally - no need for alert
  }
};
```

---

## 🚀 Next Steps

1. Replace all direct axios calls with axiosInstance
2. Remove manual token injection code
3. Remove manual error handling (alert/console.error)
4. Test 401 flow (token expiration)
5. Test error messages in SnackBar

**All API calls ab automatically:**
- Token inject karenge
- Errors handle karenge
- Loader show/hide karenge
- User-friendly messages show karenge

**Koi manual error handling nahi chahiye!** 🎉
