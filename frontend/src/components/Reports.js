import React, { useState } from 'react';
import '../styles/Reports.css';

const Reports = () => {
  const [activeReport, setActiveReport] = useState('sales');

  const salesData = [
    { date: '2025-06-01', amount: 1245.67, orders: 42 },
    { date: '2025-06-02', amount: 987.32, orders: 35 },
    { date: '2025-06-03', amount: 1567.89, orders: 54 },
    { date: '2025-06-04', amount: 765.43, orders: 28 },
    { date: '2025-06-05', amount: 1987.65, orders: 62 },
    { date: '2025-06-06', amount: 1123.45, orders: 47 },
    { date: '2025-06-07', amount: 876.54, orders: 32 }
  ];

  const productData = [
    { name: 'Buffalo Wings', sales: 85, revenue: 1104.15 },
    { name: 'BBQ Wings', sales: 72, revenue: 935.28 },
    { name: 'Garlic Parmesan Wings', sales: 63, revenue: 881.37 },
    { name: 'French Fries', sales: 98, revenue: 489.02 },
    { name: 'Celery Sticks', sales: 45, revenue: 179.55 }
  ];

  const inventoryData = [
    { name: 'Chicken Wings', current: 150, min: 30, status: 'Good' },
    { name: 'Celery Sticks', current: 5, min: 10, status: 'Low' },
    { name: 'Blue Cheese Dressing', current: 6, min: 8, status: 'Warning' },
    { name: 'Buffalo Sauce', current: 18, min: 8, status: 'Good' },
    { name: 'French Fries', current: 80, min: 20, status: 'Good' }
  ];

  const renderReport = () => {
    switch (activeReport) {
      case 'sales':
        return (
          <div className="report-content">
            <h2>Sales Report</h2>
            <div className="report-table-container">
              <table className="report-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Orders</th>
                    <th>Amount</th>
                    <th>Average Order</th>
                  </tr>
                </thead>
                <tbody>
                  {salesData.map((item, index) => (
                    <tr key={index}>
                      <td>{item.date}</td>
                      <td>{item.orders}</td>
                      <td>Maluti {item.amount.toFixed(2)}</td>
                      <td>Maluti {(item.amount / item.orders).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'products':
        return (
          <div className="report-content">
            <h2>Product Performance</h2>
            <div className="report-table-container">
              <table className="report-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Units Sold</th>
                    <th>Revenue</th>
                    <th>Avg. Price</th>
                  </tr>
                </thead>
                <tbody>
                  {productData.map((item, index) => (
                    <tr key={index}>
                      <td>{item.name}</td>
                      <td>{item.sales}</td>
                      <td>Maluti {item.revenue.toFixed(2)}</td>
                      <td>Maluti {(item.revenue / item.sales).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'inventory':
        return (
          <div className="report-content">
            <h2>Inventory Status Report</h2>
            <div className="report-table-container">
              <table className="report-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Current Stock</th>
                    <th>Minimum Stock</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {inventoryData.map((item, index) => (
                    <tr key={index} className={item.status.toLowerCase()}>
                      <td>{item.name}</td>
                      <td>{item.current}</td>
                      <td>{item.min}</td>
                      <td>
                        <span className={`status-badge ${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      default:
        return <div className="report-content">Select a report type</div>;
    }
  };

  return (
    <div className="reports">
      <h1>Reports & Analytics</h1>
      
      <div className="reports-container">
        <div className="report-sidebar">
          <button 
            className={activeReport === 'sales' ? 'report-btn active' : 'report-btn'}
            onClick={() => setActiveReport('sales')}
          >
            Sales Report
          </button>
          <button 
            className={activeReport === 'products' ? 'report-btn active' : 'report-btn'}
            onClick={() => setActiveReport('products')}
          >
            Product Performance
          </button>
          <button 
            className={activeReport === 'inventory' ? 'report-btn active' : 'report-btn'}
            onClick={() => setActiveReport('inventory')}
          >
            Inventory Status
          </button>
        </div>
        
        <div className="report-main">
          {renderReport()}
        </div>
      </div>
    </div>
  );
};

export default Reports;