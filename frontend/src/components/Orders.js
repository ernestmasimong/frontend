import React, { useState } from 'react';
import '../styles/Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([
    { id: 1245, customer: 'Kopano Mohapi', items: '2x Buffalo Wings, Fries', total: 25.97, status: 'Preparing', time: '10:30 AM' },
    { id: 1244, customer: 'Naledi Mokoena', items: '3x BBQ Wings, Celery, Blue Cheese', total: 38.96, status: 'Ready', time: '10:15 AM' },
    { id: 1243, customer: 'Teboho Mokoena', items: '1x Plain Wings, Fries, Ranch', total: 18.97, status: 'Delivered', time: '09:45 AM' },
    { id: 1242, customer: 'Sarah Williams', items: '4x Garlic Parmesan Wings, Carrots', total: 51.95, status: 'Delivered', time: '09:20 AM' }
  ]);

  const [showNewOrderForm, setShowNewOrderForm] = useState(false);
  const [newOrder, setNewOrder] = useState({
    customer: '',
    items: '',
    total: ''
  });

  const updateOrderStatus = (id, status) => {
    setOrders(orders.map(order => 
      order.id === id ? { ...order, status } : order
    ));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewOrder({
      ...newOrder,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const order = {
      id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1,
      customer: newOrder.customer,
      items: newOrder.items,
      total: parseFloat(newOrder.total),
      status: 'Preparing',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setOrders([...orders, order]);
    setNewOrder({ customer: '', items: '', total: '' });
    setShowNewOrderForm(false);
  };

  return (
    <div className="orders">
      <h1>Order Management</h1>
      
      <div className="orders-header">
        <h2>Current Orders</h2>
        <button 
          className="new-order-btn"
          onClick={() => setShowNewOrderForm(true)}
        >
          + New Order
        </button>
      </div>
      
      {showNewOrderForm && (
        <div className="order-form-container">
          <h3>Add New Order</h3>
          <form className="order-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Customer Name</label>
              <input
                type="text"
                name="customer"
                value={newOrder.customer}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Items</label>
              <textarea
                name="items"
                value={newOrder.items}
                onChange={handleInputChange}
                required
                rows="3"
              />
            </div>
            
            <div className="form-group">
              <label>Total (R)</label>
              <input
                type="number"
                step="0.01"
                name="total"
                value={newOrder.total}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-actions">
              <button type="submit" className="save-btn">
                Add Order
              </button>
              <button 
                type="button" 
                className="cancel-btn" 
                onClick={() => setShowNewOrderForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="orders-table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Time</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.items}</td>
                <td>R{order.total.toFixed(2)}</td>
                <td>
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
                <td>{order.time}</td>
                <td>
                  <div className="order-actions">
                    {order.status === 'Preparing' && (
                      <button 
                        className="status-btn ready"
                        onClick={() => updateOrderStatus(order.id, 'Ready')}
                      >
                        Mark Ready
                      </button>
                    )}
                    {order.status === 'Ready' && (
                      <button 
                        className="status-btn delivered"
                        onClick={() => updateOrderStatus(order.id, 'Delivered')}
                      >
                        Mark Delivered
                      </button>
                    )}
                    <button className="edit-btn">Edit</button>
                    <button 
                      className="delete-btn"
                      onClick={() => setOrders(orders.filter(o => o.id !== order.id))}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;