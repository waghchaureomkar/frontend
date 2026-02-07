# Enterprise Improvements Plan
## (Without TypeScript & Tests)

---

## 🎯 **Phase 1: Security & API Client (Week 1)**

### 1. Enhanced API Client with Interceptors
**Current Issues:**
- No auth token injection
- No timeout configuration
- No retry logic
- Poor error handling
- No request/response interceptors

**Improvements:**
```javascript
// New: /src/utils/axiosInstance.js
import axios from 'axios';
import { store } from '@/store';
import { setLogout } from '@/store/slice/login';
import { showSnackbar } from '@/store/slice/snackbar';

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor - Auto-inject auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = store.getState().login.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor - Handle errors globally
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;

    // 401 - Unauthorized (token expired)
    if (response?.status === 401) {
      store.dispatch(setLogout());
      store.dispatch(showSnackbar({
        type: 'error',
        message: 'Session expired. Please login again.',
      }));
      window.location.href = '/login';
    }

    // 403 - Forbidden
    if (response?.status === 403) {
      store.dispatch(showSnackbar({
        type: 'error',
        message: 'Access denied',
      }));
    }

    // 500 - Server Error
    if (response?.status >= 500) {
      store.dispatch(showSnackbar({
        type: 'error',
        message: 'Server error. Please try again later.',
      }));
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
```

**Files to Create:**
- `/src/utils/axiosInstance.js` - Enhanced axios instance
- `/src/utils/errorHandler.js` - Centralized error handling

---

### 2. Add XSS Protection

**Install:**
```bash
npm install dompurify isomorphic-dompurify
```

**Usage in Components:**
```javascript
// /src/components/SnackBar/index.js
import DOMPurify from 'isomorphic-dompurify';

// Before rendering user content:
const sanitizedMessage = DOMPurify.sanitize(snackBarProps?.message);
```

**Files to Update:**
- SnackBar component
- Any component that renders user input
- MDTypography if used for dynamic content

---

### 3. Environment Variable Validation

**Install:**
```bash
npm install zod
```

**Create:** `/src/config.js` (Enhanced)
```javascript
import { z } from 'zod';

const envSchema = z.object({
  DOMAIN_URL: z.string().url(),
  API_PORT: z.string().regex(/^\d+$/),
  ENCDECKEY: z.string().min(10),
  HASHKEY: z.string().min(10),
  NODE_ENV: z.enum(['development', 'production', 'test']),
});

// Validate on app start
const parsedEnv = envSchema.safeParse({
  DOMAIN_URL: process.env.DOMAIN_URL,
  API_PORT: process.env.API_PORT,
  ENCDECKEY: process.env.ENCDECKEY,
  HASHKEY: process.env.HASHKEY,
  NODE_ENV: process.env.NODE_ENV,
});

if (!parsedEnv.success) {
  console.error('❌ Invalid environment variables:', parsedEnv.error.format());
  throw new Error('Invalid environment configuration');
}

export const envConfig = parsedEnv.data;
```

---

### 4. Add Error Boundary Component

**Create:** `/src/components/ErrorBoundary/ErrorBoundary.js`
```javascript
'use client';

import React from 'react';
import MDBox from '@/components/MDBox';
import MDButton from '@/components/MDButton';
import MDTypography from '@/components/MDTypography';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to console (or send to monitoring service)
    console.error('Error Boundary Caught:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <MDBox
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          minHeight="100vh"
          p={4}
        >
          <MDTypography variant="h1" color="error" mb={2}>
            Oops! Something went wrong
          </MDTypography>
          <MDTypography variant="body1" color="text" mb={4}>
            We're sorry for the inconvenience. Please try again.
          </MDTypography>
          <MDButton variant="contained" color="primary" onClick={this.handleReset}>
            Go to Home
          </MDButton>

          {process.env.NODE_ENV === 'development' && (
            <MDBox mt={4} p={2} bgcolor="grey.100" borderRadius="lg">
              <MDTypography variant="caption" color="error">
                {this.state.error?.toString()}
              </MDTypography>
            </MDBox>
          )}
        </MDBox>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

**Update:** `/src/app/layout.js`
```javascript
import ErrorBoundary from '@/components/ErrorBoundary/ErrorBoundary';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ErrorBoundary>
          <Providers>{children}</Providers>
        </ErrorBoundary>
      </body>
    </html>
  );
}
```

---

## 🎯 **Phase 2: Logging & Monitoring (Week 2)**

### 1. Add Sentry for Error Tracking

**Install:**
```bash
npx @sentry/wizard@latest -i nextjs
```

**Configure:** `sentry.client.config.js`
```javascript
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
  debug: false,

  beforeSend(event) {
    // Filter out sensitive data
    if (event.request) {
      delete event.request.cookies;
    }
    return event;
  },
});
```

**Add to .env:**
```bash
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn_here
```

---

### 2. Add Winston Logger

**Install:**
```bash
npm install winston
```

**Create:** `/src/utils/logger.js`
```javascript
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
  ],
});

// In production, add file transport
if (process.env.NODE_ENV === 'production') {
  logger.add(
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' })
  );
  logger.add(
    new winston.transports.File({ filename: 'logs/combined.log' })
  );
}

export default logger;
```

**Usage:**
```javascript
import logger from '@/utils/logger';

// Instead of console.log
logger.info('User logged in', { userId: user.id });
logger.error('API call failed', { error: error.message, url });
logger.warn('Deprecated feature used', { feature: 'oldAPI' });
```

---

## 🎯 **Phase 3: Authentication & Route Protection (Week 3)**

### 1. Add JWT Token Refresh

**Create:** `/src/utils/tokenManager.js`
```javascript
import axiosInstance from './axiosInstance';
import { store } from '@/store';
import { setLogin, setLogout } from '@/store/slice/login';

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

export const refreshAccessToken = async () => {
  const refreshToken = store.getState().login.refreshToken;

  if (!refreshToken) {
    throw new Error('No refresh token available');
  }

  try {
    const response = await axiosInstance.post('/auth/refresh', {
      refreshToken,
    });

    const { token, user } = response.data;

    store.dispatch(setLogin({ token, user, refreshToken }));

    return token;
  } catch (error) {
    store.dispatch(setLogout());
    throw error;
  }
};

// Add to axios interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(token => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return axiosInstance(originalRequest);
          })
          .catch(err => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const newToken = await refreshAccessToken();
        processQueue(null, newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return axiosInstance(originalRequest);
      } catch (err) {
        processQueue(err, null);
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
```

---

### 2. Add Route Protection Middleware

**Create:** `/src/middleware.js` (Root level)
```javascript
import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('auth_token')?.value;
  const { pathname } = request.nextUrl;

  // Protected routes
  const protectedRoutes = ['/dashboard', '/admin', '/profile'];
  const isProtectedRoute = protectedRoutes.some(route =>
    pathname.startsWith(route)
  );

  // Public routes
  const publicRoutes = ['/login', '/register', '/'];
  const isPublicRoute = publicRoutes.includes(pathname);

  // Redirect to login if accessing protected route without token
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Redirect to dashboard if accessing login with token
  if (isPublicRoute && token && pathname === '/login') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
```

---

### 3. Add Role-Based Access Control (RBAC)

**Create:** `/src/utils/rbac.js`
```javascript
export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  MANAGER: 'manager',
};

export const PERMISSIONS = {
  CREATE_USER: 'create_user',
  DELETE_USER: 'delete_user',
  VIEW_DASHBOARD: 'view_dashboard',
  EDIT_SETTINGS: 'edit_settings',
};

const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: Object.values(PERMISSIONS),
  [ROLES.MANAGER]: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.EDIT_SETTINGS,
  ],
  [ROLES.USER]: [PERMISSIONS.VIEW_DASHBOARD],
};

export const hasPermission = (userRole, permission) => {
  const permissions = ROLE_PERMISSIONS[userRole] || [];
  return permissions.includes(permission);
};

export const canAccess = (userRole, requiredPermission) => {
  return hasPermission(userRole, requiredPermission);
};
```

**Create:** `/src/components/ProtectedRoute/index.js`
```javascript
'use client';

import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { canAccess } from '@/utils/rbac';

export default function ProtectedRoute({
  children,
  requiredPermission
}) {
  const { isAuthenticated, user } = useSelector(state => state.login);
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (requiredPermission && !canAccess(user?.role, requiredPermission)) {
      router.push('/unauthorized');
    }
  }, [isAuthenticated, user, requiredPermission, router]);

  if (!isAuthenticated) {
    return null;
  }

  if (requiredPermission && !canAccess(user?.role, requiredPermission)) {
    return null;
  }

  return children;
}
```

---

## 🎯 **Phase 4: Performance Optimization (Week 4)**

### 1. Add Dynamic Imports (Code Splitting)

**Example:** `/src/app/dashboard/page.js`
```javascript
import dynamic from 'next/dynamic';

// Lazy load heavy components
const DataTable = dynamic(() => import('@/components/DataTable'), {
  loading: () => <Loader />,
  ssr: false,
});

const Chart = dynamic(() => import('@/components/Charts'), {
  loading: () => <Loader />,
});

export default function DashboardPage() {
  return (
    <div>
      <Chart />
      <DataTable />
    </div>
  );
}
```

---

### 2. Add Request Debouncing for Search

**Create:** `/src/hooks/useDebounce.js`
```javascript
import { useEffect, useState } from 'react';

export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}
```

**Usage in Search:**
```javascript
import { useDebounce } from '@/hooks/useDebounce';

function SearchComponent() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    if (debouncedSearchTerm) {
      // API call here
      fetchResults(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm]);

  return (
    <input
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}
```

---

### 3. Add Bundle Analyzer

**Install:**
```bash
npm install -D @next/bundle-analyzer
```

**Update:** `next.config.mjs`
```javascript
import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig = {
  // your config
};

export default withBundleAnalyzer(nextConfig);
```

**Usage:**
```bash
ANALYZE=true npm run build
```

---

## 🎯 **Phase 5: Better ESLint & Code Quality (Week 5)**

### 1. Enhanced ESLint Configuration

**Install:**
```bash
npm install -D eslint-plugin-security eslint-plugin-react-hooks eslint-plugin-jsx-a11y
```

**Update:** `eslint.config.mjs`
```javascript
import security from 'eslint-plugin-security';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default defineConfig([
  ...nextVitals,
  security.configs.recommended,
  {
    plugins: {
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'error',
      'jsx-a11y/alt-text': 'warn',
      'jsx-a11y/anchor-is-valid': 'warn',
    },
  },
  globalIgnores([".next/**", "out/**", "build/**"]),
]);
```

---

### 2. Add Prettier

**Install:**
```bash
npm install -D prettier eslint-config-prettier
```

**Create:** `.prettierrc`
```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "tabWidth": 2,
  "printWidth": 100
}
```

---

## 🎯 **Summary: Files to Create/Update**

### **New Files:**
1. `/src/utils/axiosInstance.js` - Enhanced API client
2. `/src/utils/errorHandler.js` - Centralized error handling
3. `/src/utils/logger.js` - Winston logger
4. `/src/utils/tokenManager.js` - JWT refresh logic
5. `/src/utils/rbac.js` - Role-based access control
6. `/src/components/ErrorBoundary/ErrorBoundary.js` - Error boundary
7. `/src/components/ProtectedRoute/index.js` - Route protection
8. `/src/hooks/useDebounce.js` - Debounce hook
9. `/src/middleware.js` - Next.js middleware
10. `sentry.client.config.js` - Sentry config
11. `.prettierrc` - Code formatting

### **Files to Update:**
1. `/src/config.js` - Add env validation
2. `/src/app/layout.js` - Add ErrorBoundary
3. `/src/utils/apiClient.js` - Use new axiosInstance
4. `/src/components/SnackBar/index.js` - Add XSS protection
5. `eslint.config.mjs` - Enhanced rules
6. `next.config.mjs` - Add bundle analyzer
7. All API service files - Use logger instead of console

### **Dependencies to Install:**
```bash
npm install dompurify isomorphic-dompurify zod winston
npm install -D @sentry/nextjs @next/bundle-analyzer
npm install -D eslint-plugin-security eslint-plugin-react-hooks eslint-plugin-jsx-a11y prettier eslint-config-prettier
```

---

## 📊 **Expected Impact:**

| Improvement | Impact | Effort |
|-------------|--------|--------|
| API Interceptors | HIGH | Medium |
| Error Boundary | HIGH | Low |
| Sentry Integration | HIGH | Low |
| XSS Protection | HIGH | Low |
| JWT Refresh | HIGH | Medium |
| Route Protection | MEDIUM | Medium |
| RBAC | MEDIUM | Medium |
| Code Splitting | MEDIUM | Low |
| Debouncing | LOW | Low |
| Prettier | LOW | Low |

---

## 🚀 **Getting Started:**

Start with Phase 1 (Week 1):
1. Create axiosInstance.js
2. Add ErrorBoundary
3. Install and configure Sentry
4. Add env validation with Zod

This will give immediate security and error handling improvements!
