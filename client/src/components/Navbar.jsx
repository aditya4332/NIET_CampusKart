import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav>
      {/* Home / Landing Page */}
      <Link to="/">Home</Link> | 

      {/* Marketplace */}
      <Link to="/marketplace">Marketplace</Link> | 

      {/* Signup/Login */}
      <Link to="/signup">Signup</Link> | 
      {!token && <Link to="/login">Login</Link>}

      {/* Add Item / Logout for logged-in users */}
      {token && <>
        <Link to="/add-item">Add Item</Link> | 
        <button onClick={handleLogout}>Logout</button>
      </>}
    </nav>
  );
};

export default Navbar;
