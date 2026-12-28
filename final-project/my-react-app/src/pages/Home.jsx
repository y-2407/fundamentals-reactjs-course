function Home() {
  return (
    <div className="page">
      <h1>Contact Management App</h1>
      <p>Welcome to my React contact management application!</p>

      <h2>Application Views</h2>

      <h3>1. Home</h3>
      <p>
        This page introduces the application and the details of its views.
      </p>

      <h3>2. Add Contact</h3>
      <p>
        This view contains a form for adding new contacts.
        It includes the name, email, phone number, and address fields.
      </p>

      <h3>3. Contact List</h3>
      <p>
        This view displays existing and newly added contacts.
        It shows the name and phone number of each added contact, as well as a link to view more details.
      </p>

      <h3>4. Contact Details</h3>
      <p>
        This view displays all the information for one specific contact.
        It shows all the details that were entered in the Add Contact form.
      </p>
    </div>
  );
}

export default Home;