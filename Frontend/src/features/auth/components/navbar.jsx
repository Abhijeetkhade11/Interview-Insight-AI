import React from 'react';
import { useAuth } from '../hooks/useAuth';
import '../navbar.scss';

const Navbar = () => {
  const { user, handleLogout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span>Welcome, {user?.username}</span>
        <a href="/">Home</a>
        <a href="/interview/123">Interview</a>
      </div>
      <div className="navbar-right">
        
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;