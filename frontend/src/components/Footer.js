import React, { useState } from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactData({
      ...contactData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send the contact form data to a server
    alert(`Thank you for your message, ${contactData.name}! We'll get back to you soon.`);
    setContactData({ name: '', email: '', message: '' });
    setShowContactForm(false);
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <p>&copy; 2025 Wing Cafe Inventory System. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#contact" onClick={(e) => { e.preventDefault(); setShowContactForm(true); }}>
            Contact Us
          </a>
        </div>
      </div>

      {showContactForm && (
        <div className="contact-modal">
          <div className="contact-modal-content">
            <h3>Contact Us</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={contactData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={contactData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  value={contactData.message}
                  onChange={handleInputChange}
                  required
                  rows="4"
                />
              </div>
              
              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
                <button 
                  type="button" 
                  className="cancel-btn" 
                  onClick={() => setShowContactForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;