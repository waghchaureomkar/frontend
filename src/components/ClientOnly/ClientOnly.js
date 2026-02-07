'use client';

import { useState, useEffect } from 'react';

/**
 * ClientOnly Component
 * Prevents hydration errors by only rendering children after client mount
 * Use this wrapper for any page that uses MUI components
 */
export default function ClientOnly({ children, fallback = null }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return fallback || (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        fontSize: '1.5rem'
      }}>
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}
