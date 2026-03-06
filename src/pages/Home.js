import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', paddingTop: '100px' }}>
      <h1>Welcome to PopX</h1>
      <p>
        <Link to="/login">Login</Link> or{' '}
        <Link to="/signup">Sign up</Link> to continue.
      </p>
    </div>
  );
}
