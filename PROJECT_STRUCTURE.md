# Frontend App - Project Structure

## 🚀 Tech Stack

- **Next.js 16.1.6** - React Framework with App Router
- **React 19.2.3** - UI Library
- **Redux Toolkit** - State Management
- **Redux Persist** - State Persistence (Session Storage)
- **Material-UI (MUI)** - Component Library
- **Emotion** - CSS-in-JS
- **Sass** - CSS Preprocessor
- **React Hook Form** - Form Management
- **Yup** - Form Validation
- **Axios** - HTTP Client
- **Day.js** - Date/Time Utilities

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.js          # Root layout with Providers
│   │   └── page.js            # Home page
│   │
│   ├── components/            # Reusable React Components
│   │   └── Providers/         # Redux & Emotion Providers
│   │       └── Providers.js
│   │
│   ├── store/                 # Redux Store
│   │   ├── index.js          # Store configuration
│   │   └── slice/            # Redux Slices
│   │       ├── config.js     # App configuration state
│   │       ├── loader.js     # Loading state
│   │       ├── login.js      # Authentication state
│   │       └── snackbar.js   # Notification state
│   │
│   ├── services/             # API Services
│   │   ├── endpoints.js      # API endpoints configuration
│   │   └── commonApiFunction.js  # Common API functions
│   │
│   ├── utils/                # Utility Functions
│   │   ├── apiClient.js      # Axios API client
│   │   ├── validation.js     # Validation utilities
│   │   └── dateFormats.js    # Date formatting utilities
│   │
│   ├── routes/               # Route Configuration
│   │   └── index.js          # Routes definition
│   │
│   ├── lib/                  # Libraries
│   │   ├── constants/        # App constants
│   │   └── validation/       # Validation schemas
│   │
│   └── assets/               # Static Assets
│       ├── styles/           # SCSS styles
│       │   └── main.scss     # Global styles
│       ├── images/           # Images & icons
│       ├── fonts/            # Custom fonts
│       └── theme/            # MUI theme config
│
├── public/                   # Public static files
├── config.js                 # Environment configuration
├── .env                      # Environment variables
├── .env.example             # Environment variables example
├── package.json             # Dependencies
└── next.config.mjs          # Next.js configuration

```

## 🔧 Configuration Files

### config.js
Centralizes environment configuration and provides easy access to environment variables.

### .env
Environment variables for development:
- `DOMAIN_URL` - API base URL
- `API_PORT` - API port number
- `HASHKEY` - Hashing key for security
- `ENCDECKEY` - Encryption/Decryption key

## 🎯 Redux Store Slices

### 1. Config Slice
Manages app-wide configuration (theme, language, etc.)

### 2. Login Slice
Manages authentication state (user, token, isAuthenticated)

### 3. Loader Slice
Manages global loading state

### 4. Snackbar Slice
Manages notification/toast messages

## 🛠️ Utility Functions

### API Client
- `apiClient()` - Main API client function
- Supports GET, POST, PUT, DELETE methods
- Automatic base URL and port configuration

### Validation
- `validateEmail()` - Email validation
- `validatePhone()` - Phone number validation
- `validatePassword()` - Password strength validation
- `validateRequired()` - Required field validation
- `validateURL()` - URL validation

### Date Formatting
- `formatDate()` - DD/MM/YYYY
- `formatDateWithMonth()` - DD MMM YYYY
- `formatDateTime()` - DD/MM/YYYY HH:mm:ss
- `formatTime()` - HH:mm:ss

## 📦 NPM Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🚀 Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

3. Update `.env` with your configuration

4. Run development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## 📝 Notes

- Redux store uses **session storage** for persistence
- All API calls go through the centralized `apiClient`
- Environment variables are loaded via `config.js`
- Material-UI with Emotion for styling
- App Router structure (Next.js 13+)

## 👨‍💻 Author

Omkar Waghchaure
