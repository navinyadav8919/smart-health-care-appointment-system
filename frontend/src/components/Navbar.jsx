import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Calendar, AlertCircle, FileText, Activity } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          <Activity size={32} />
          Smart Healthcare
        </Link>
        <ul className="navbar-nav">
          <li>
            <Link to="/" className="nav-link">
              <Home size={20} />
              Home
            </Link>
          </li>
          <li>
            <Link to="/appointments" className="nav-link">
              <Calendar size={20} />
              Appointments
            </Link>
          </li>
          <li>
            <Link to="/emergency" className="nav-link">
              <AlertCircle size={20} />
              Emergency
            </Link>
          </li>
          <li>
            <Link to="/records" className="nav-link">
              <FileText size={20} />
              Records
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
