import { useState } from 'react';

function NameForm() {
  const [name, setName] = useState('');

  const handleClick = () => {
    alert(name);
  };

  return (
    <div>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <button onClick={handleClick}>Show Name</button>
    </div>
  );
}

export default NameForm;
