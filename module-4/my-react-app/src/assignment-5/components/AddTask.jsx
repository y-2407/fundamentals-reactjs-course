import { useState } from 'react';

function AddTask({ onAddTask }) {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim() === '') {
      return;
    }

    onAddTask(text);
    setText('');
  };

  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={handleAdd}>Add Task</button>
    </div>
  );
}

export default AddTask;