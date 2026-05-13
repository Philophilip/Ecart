import React from 'react'
import { Link } from 'react-router-dom'

function PageNotFound() {
  return (
    <div 
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{ height: '100vh' }}
    >
      <img 
        src="https://404-pagenotfound.firebaseapp.com/img/logo.png" 
        alt="Page Not Found" 
        style={{ maxWidth: '300px' }}
      />

      <h2 className="mt-3">404 - Page Not Found</h2>

      <Link to="/" className="btn btn-dark mt-3">
        Back to Home
      </Link>
    </div>
  );
}

export default PageNotFound;