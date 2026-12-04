import React from 'react';
import { Link } from 'react-router-dom';
import { IconArrowL } from '../assets/icons';

export const NotFoundPage = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '2rem',
      background: 'var(--bg)',
      color: 'var(--text)'
    }}>
      <h1 style={{
        fontSize: 'clamp(5rem, 15vw, 10rem)',
        fontWeight: 400,
        letterSpacing: '6px',
        fontFamily: 'var(--font-display)',
        background: 'var(--gradient-title)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        WebkitTextStroke: '5px var(--ink)',
        paintOrder: 'stroke fill',
        filter: 'drop-shadow(8px 8px 0 var(--ink))',
        margin: 0
      }}>
        404
      </h1>
      <h2 style={{
        fontSize: '1.85rem',
        fontFamily: 'var(--font-display)',
        textTransform: 'uppercase',
        letterSpacing: '3px',
        marginTop: '1rem',
        marginBottom: '0.5rem'
      }}>
        Page Not Found
      </h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '420px', marginBottom: '2rem', fontWeight: 600 }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn btn--primary" data-magnetic>
        <IconArrowL className="i" />
        <span>Return to Home</span>
      </Link>
    </div>
  );
};
