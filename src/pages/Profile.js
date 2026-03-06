import React from 'react';
import { Link } from 'react-router-dom';

export default function Profile() {
  return (
    <div style={{ padding: '40px 20px', textAlign: 'center' }}>
      <h2>Account Settings</h2>
      <div style={{ marginTop: '30px' }}>
        <img
          src="https://via.placeholder.com/100"
          alt="avatar"
          style={{ borderRadius: '50%' }}
        />
        <p style={{ marginTop: '10px', fontWeight: 600 }}>Marry Doe</p>
        <p style={{ fontSize: '14px', color: '#666' }}>Marry@Gmail.Com</p>
        <p style={{ marginTop: '20px', fontSize: '12px', color: '#333' }}>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed diam nonumy
          eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
          voluptua.
        </p>
      </div>
      <p style={{ marginTop: '40px' }}>
        <Link to="/">Back to home</Link>
      </p>
    </div>
  );
}
