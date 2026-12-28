import { useState } from 'react';
import { Link } from 'react-router-dom';

function AddContact({ onAddContact }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() ||
        !email.includes('@') || !address.trim()) {
      setMessage('Please enter all fields and a valid email.');
      return;
    }

    onAddContact({
      name: name,
      phone: phone,
      email: email,
      address: address
    });

    setName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setMessage('Contact added successfully!');
  };

  return (
    <div className="page">
      <h2>Add Contact</h2>

      <form onSubmit={handleSubmit} className="contact-form" noValidate>
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Phone Number:</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Address:</label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <button type="submit">Add Contact</button>
      </form>

      <p>{message}</p>

      {message === 'Contact added successfully!' && (
        <Link to="/contacts">View Contact List</Link>
      )}
    </div>
  );
}

export default AddContact;