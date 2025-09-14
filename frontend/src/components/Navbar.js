import React from 'react';
import '../styles/Navbar.css';

const Navbar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'orders', label: 'Orders' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'menu', label: 'Menu' },
    { id: 'reports', label: 'Reports' },
    { id: 'suppliers', label: 'Suppliers' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h2>Wing Cafe Inventory</h2>
      </div>
      <ul className="navbar-nav">
        {tabs.map(tab => (
          <li key={tab.id} className="nav-item">
            <button 
              className={activeTab === tab.id ? 'nav-link active' : 'nav-link'}
              onClick={() => setActiveTab(tab.id)}
            >
              {/* Icons removed as requested */}
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;