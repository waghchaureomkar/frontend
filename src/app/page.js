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
    </div>
  );
}
