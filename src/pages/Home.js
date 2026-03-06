import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', paddingTop: '80px', paddingBottom: '40px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '60px', color: '#000' }}>
        Welcome to PopX
      </h1>
      <Link
        to="/signup"
        style={{
          display: 'inline-block',
          width: '100%',
          padding: '14px',
          background: '#6200ee',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: '8px',
          fontWeight: '600',
          fontSize: '16px',
          marginBottom: '20px',
          boxSizing: 'border-box'
        }}
      >
        Create Account
      </Link>
      <p style={{ fontSize: '14px', color: '#666', marginTop: '30px' }}>
        Already registered?{' '}
        <Link to="/login" style={{ color: '#6200ee', textDecoration: 'none', fontWeight: '600' }}>
          Login
        </Link>
      </p>
    </div>
  );
}
