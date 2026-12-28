import { useParams, Link } from 'react-router-dom';

function ContactDetails({ contacts }) {
  const { id } = useParams();

  const contact = contacts.find(
    (contact) => String(contact.id) === id
  );

  if (!contact) {
    return (
      <div className="page">
        <h2>Contact not found</h2>
        <Link to="/contacts">Back to Contact List</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Contact Details</h2>

      <p><strong>Name:</strong> {contact.name}</p>
      <p><strong>Phone:</strong> {contact.phone}</p>
      <p><strong>Email:</strong> {contact.email}</p>
      <p><strong>Address:</strong> {contact.address}</p>

      <Link to="/contacts">Back to Contact List</Link>
    </div>
  );
}

export default ContactDetails;