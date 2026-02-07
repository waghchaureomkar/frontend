'use client';

import React from 'react';
import MDBox from '@/components/MDBox';
import MDButton from '@/components/MDButton';
import MDTypography from '@/components/MDTypography';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so next render shows fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error to console (later we can send to monitoring service)
    console.error('❌ Error Boundary Caught:', error, errorInfo);

    this.setState({
      error,
      errorInfo
    });

    // TODO: Send to error tracking service (Sentry, etc.)
    // logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    });

    // Redirect to home page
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
          sx={{ backgroundColor: '#f5f5f5' }}
        >
          <MDBox
            p={4}
            borderRadius="xl"
            sx={{
              backgroundColor: 'white',
              maxWidth: 600,
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            <MDTypography variant="h2" color="error" mb={2} textAlign="center">
              😕 Oops! Something went wrong
            </MDTypography>

            <MDTypography variant="body1" color="text" mb={3} textAlign="center">
              We're sorry for the inconvenience. The application encountered an unexpected error.
            </MDTypography>

            <MDBox display="flex" justifyContent="center" gap={2}>
              <MDButton
                variant="contained"
                color="primary"
                onClick={this.handleReset}
              >
                Go to Home
              </MDButton>

              <MDButton
                variant="outlined"
                color="secondary"
                onClick={() => window.location.reload()}
              >
                Reload Page
              </MDButton>
            </MDBox>

            {/* Show error details in development mode */}
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <MDBox
                mt={4}
                p={2}
                borderRadius="lg"
                sx={{
                  backgroundColor: '#ffebee',
                  border: '1px solid #ef5350',
                  maxHeight: 300,
                  overflow: 'auto'
                }}
              >
                <MDTypography variant="caption" color="error" fontWeight="bold" mb={1}>
                  🐛 Development Error Details:
                </MDTypography>
                <MDTypography
                  variant="caption"
                  color="error"
                  component="pre"
                  sx={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    fontFamily: 'monospace',
                    fontSize: '0.75rem'
                  }}
                >
                  {this.state.error.toString()}
                  {this.state.errorInfo && this.state.errorInfo.componentStack}
                </MDTypography>
              </MDBox>
            )}
          </MDBox>
        </MDBox>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
