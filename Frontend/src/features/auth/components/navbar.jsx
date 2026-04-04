import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { NavLink, useNavigate } from 'react-router';
import { LayoutDashboard, PlusCircle, History, LogOut, User } from 'lucide-react';
import { motion } from 'framer-motion';
import '../navbar.scss';

const Navbar = () => {
  const { user, handleLogout } = useAuth();
  const navigate = useNavigate();

  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="navbar-container">
        <div className="navbar-left" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">
            <div className="logo-inner" />
          </div>
          <span className="brand-name">Interview<span className="highlight">Insight</span></span>
        </div>

        <div className="navbar-center">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/create" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <PlusCircle size={18} />
            <span>New Assessment</span>
          </NavLink>
          <NavLink to="/history" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <History size={18} />
            <span>History</span>
          </NavLink>
        </div>

        <div className="navbar-right">
          <div className="user-profile">
            <div className="user-avatar">
              <User size={16} />
            </div>
            <span className="user-name">@{user?.username || 'user'}</span>
          </div>
          
          <button className="logout-btn" onClick={handleLogout} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;