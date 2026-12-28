import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import initialContacts from './data/initialContacts';
import Navbar from './components/Navbar';
import AddContact from './components/AddContact';
import ContactList from './components/ContactList';
import ContactDetails from './components/ContactDetails';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

import './App.css';

function Layout({ contacts, onAddContact }) {
  return (
    <div>
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/add-contact"
            element={<AddContact onAddContact={onAddContact} />}
          />

          <Route
            path="/contacts"
            element={<ContactList contacts={contacts} />}
          />

          <Route
            path="/contacts/:id"
            element={<ContactDetails contacts={contacts} />}
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    setContacts(initialContacts);
  }, []);

  const handleAddContact = (contact) => {
    const newContact = {
      id: Date.now().toString(),
      ...contact
    };

    setContacts((previousContacts) => [
      ...previousContacts,
      newContact
    ]);
  };

  return (
    <Router>
      <Layout
        contacts={contacts}
        onAddContact={handleAddContact}
      />
    </Router>
  );
}

export default App;