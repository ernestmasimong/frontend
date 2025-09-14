import React, { useState } from 'react';
import '../styles/Customers.css';

const Customers = () => {
  const [customers, setCustomers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '555-1234', joinDate: '2023-01-15', purchases: 12 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '555-5678', joinDate: '2023-02-20', purchases: 8 },
    { id: 3, name: 'Robert Johnson', email: 'robert@example.com', phone: '555-9012', joinDate: '2023-03-10', purchases: 15 },
    { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', phone: '555-3456', joinDate: '2023-04-05', purchases: 5 },
    { id: 5, name: 'Michael Brown', email: 'michael@example.com', phone: '555-7890', joinDate: '2023-05-12', purchases: 20 }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="customers">
      <h1>Customer Management</h1>
      
      <div className="customers-header">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="add-customer-btn">Add New Customer</button>
      </div>
      
      <div className="customers-table-container">
        <table className="customers-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Join Date</th>
              <th>Purchases</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map(customer => (
              <tr key={customer.id}>
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>{customer.joinDate}</td>
                <td>{customer.purchases}</td>
                <td>
                  <button className="view-btn">View</button>
                  <button className="edit-btn">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customers;