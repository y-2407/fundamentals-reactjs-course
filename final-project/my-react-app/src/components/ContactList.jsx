import { Link } from 'react-router-dom';

function ContactList({ contacts }) {
  return (
    <div className="page">
      <h2>Contact List</h2>

      <ul className="contact-list">
        {contacts.map((contact) => (
          <li key={contact.id}>
            <Link to={`/contacts/${contact.id}`}>
              {contact.name}
            </Link>
            <p>{contact.phone}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ContactList;