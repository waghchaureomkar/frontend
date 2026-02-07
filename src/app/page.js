'use client';

export default function Home() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '2rem'
    }}>
      <h1>Welcome to Frontend App</h1>
      <p>Next.js 16 with Redux, MUI, and more!</p>
      <p style={{ marginTop: '1rem', color: '#666' }}>
        Start building your application...
      </p>
      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
        <a
          href="/test"
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#1976d2',
            color: 'white',
            borderRadius: '4px',
            textDecoration: 'none'
          }}
        >
          Go to Test Page
        </a>
        <a
          href="/demo"
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: '#2e7d32',
            color: 'white',
            borderRadius: '4px',
            textDecoration: 'none'
          }}
        >
          Go to Demo Page
        </a>
      </div>
    </div>
  );
}
