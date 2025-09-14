import React, { useState } from 'react';
import '../styles/Suppliers.css';

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([
    { id: 1, name: 'Chicken Distributors Inc.', contact: 'Kopano Mohapi', phone: '555-1234', email: 'john@chickendist.com', items: 'Chicken Wings' },
    { id: 2, name: 'Fresh Produce Co.', contact: 'Naledi Mokoena', phone: '555-5678', email: 'sarah@freshproduce.com', items: 'Celery, Carrots' },
    { id: 3, name: 'Sauce Masters', contact: 'Teboho Mokoena', phone: '555-9012', email: 'mike@saucemasters.com', items: 'Buffalo Sauce, BBQ Sauce' },
    { id: 4, name: 'Dairy Delights', contact: 'Kopano Mokoena', phone: '555-3456', email: 'emily@dairydelights.com', items: 'Ranch Dressing, Blue Cheese' },
    { id: 5, name: 'Potato Products Ltd.', contact: 'Kopano Mohapi', phone: '555-7890', email: 'david@potatoproducts.com', items: 'French Fries' }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    phone: '',
    email: '',
    items: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingSupplier) {
      // Update existing supplier
      setSuppliers(suppliers.map(supplier => 
        supplier.id === editingSupplier.id 
          ? { ...supplier, ...formData }
          : supplier
      ));
      setEditingSupplier(null);
    } else {
      // Add new supplier
      const newSupplier = {
        id: suppliers.length + 1,
        ...formData
      };
      setSuppliers([...suppliers, newSupplier]);
    }
    
    setFormData({
      name: '',
      contact: '',
      phone: '',
      email: '',
      items: ''
    });
    setShowForm(false);
  };

  const handleEdit = (supplier) => {
    setEditingSupplier(supplier);
    setFormData({
      name: supplier.name,
      contact: supplier.contact,
      phone: supplier.phone,
      email: supplier.email,
      items: supplier.items
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      setSuppliers(suppliers.filter(supplier => supplier.id !== id));
    }
  };

  const cancelEdit = () => {
    setEditingSupplier(null);
    setShowForm(false);
    setFormData({
      name: '',
      contact: '',
      phone: '',
      email: '',
      items: ''
    });
  };

  const handleContact = (supplier) => {
    // In a real app, this would open an email client or phone dialer
    alert(`Contacting ${supplier.contact} at ${supplier.name}\nPhone: ${supplier.phone}\nEmail: ${supplier.email}`);
  };

  return (
    <div className="suppliers">
      <h1>Supplier Management</h1>
      
      <div className="suppliers-header">
        <h2>Suppliers</h2>
        <button 
          className="add-supplier-btn"
          onClick={() => setShowForm(true)}
        >
          + Add Supplier
        </button>
      </div>
      
      {showForm && (
        <div className="supplier-form-container">
          <h3>{editingSupplier ? 'Edit Supplier' : 'Add New Supplier'}</h3>
          <form className="supplier-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Supplier Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Contact Person</label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label>Items Supplied</label>
              <input
                type="text"
                name="items"
                value={formData.items}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-actions">
              <button type="submit" className="save-btn">
                {editingSupplier ? 'Update Supplier' : 'Add Supplier'}
              </button>
              <button 
                type="button" 
                className="cancel-btn" 
                onClick={cancelEdit}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="suppliers-table-container">
        <table className="suppliers-table">
          <thead>
            <tr>
              <th>Supplier Name</th>
              <th>Contact Person</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Items Supplied</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map(supplier => (
              <tr key={supplier.id}>
                <td>{supplier.name}</td>
                <td>{supplier.contact}</td>
                <td>{supplier.phone}</td>
                <td>{supplier.email}</td>
                <td>{supplier.items}</td>
                <td>
                  <div className="supplier-actions">
                    <button 
                      className="edit-btn"
                      onClick={() => handleEdit(supplier)}
                    >
                      Edit
                    </button>
                    <button 
                      className="contact-btn"
                      onClick={() => handleContact(supplier)}
                    >
                      Contact
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => handleDelete(supplier.id)}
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

export default Suppliers;