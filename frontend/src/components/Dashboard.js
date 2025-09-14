import React, { useState, useEffect } from 'react';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    lowStockItems: 0,
    totalInventoryValue: 0,
    todayOrders: 0,
    pendingOrders: 0
  });

  useEffect(() => {
    // Simulate fetching data
    setStats({
      lowStockItems: 3,
      totalInventoryValue: 2456.78,
      todayOrders: 24,
      pendingOrders: 5
    });
  }, []);

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">⚠️</div>
          <h3>Low Stock Items</h3>
          <p className="stat-number">{stats.lowStockItems}</p>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <h3>Inventory Value</h3>
          <p className="stat-number">M {stats.totalInventoryValue.toFixed(2)}</p>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🍗</div>
          <h3>Today's Orders</h3>
          <p className="stat-number">{stats.todayOrders}</p>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <h3>Pending Orders</h3>
          <p className="stat-number">{stats.pendingOrders}</p>
        </div>
      </div>
      
      <div className="dashboard-content">
        <div className="recent-activity">
          <h2>Recent Activity</h2>
          <div className="activity-list">
            <div className="activity-item">
              <span className="activity-time">Today, 10:30 AM</span>
              <span className="activity-desc">Order #1245: 2x Buffalo Wings, Fries</span>
            </div>
            <div className="activity-item">
              <span className="activity-time">Today, 09:15 AM</span>
              <span className="activity-desc">Inventory updated: Added 20lbs of Chicken Wings</span>
            </div>
            <div className="activity-item">
              <span className="activity-time">Yesterday, 04:45 PM</span>
              <span className="activity-desc">Order #1242: 3x BBQ Wings, Celery, Blue Cheese</span>
            </div>
          </div>
        </div>
        
        <div className="low-stock-alerts">
          <h2>Low Stock Alerts</h2>
          <div className="alert-list">
            <div className="alert-item critical">
              <span className="alert-product">Celery Sticks</span>
              <span className="alert-details">Only 5lbs left (min: 10lbs)</span>
            </div>
            <div className="alert-item warning">
              <span className="alert-product">Blue Cheese Dressing</span>
              <span className="alert-details">Only 6 gallons left (min: 8 gallons)</span>
            </div>
            <div className="alert-item warning">
              <span className="alert-product">Carrot Sticks</span>
              <span className="alert-details">Only 8lbs left (min: 10lbs)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;