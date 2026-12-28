import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/add-contact">Add Contact</Link>
      <Link to="/contacts">Contact List</Link>
    </nav>
  );
}

export default Navbar;