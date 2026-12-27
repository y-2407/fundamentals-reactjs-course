import { useState } from 'react';
import AddTask from './AddTask';
import TodoItem from './TodoItem';

function TodoList() {
  const [tasks, setTasks] = useState([]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text
    };

    setTasks([...tasks, newTask]);
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div>
      <AddTask onAddTask={addTask} />

      <ul>
        {tasks.map(task => (
          <TodoItem
            key={task.id}
            task={task}
            onRemove={removeTask}
          />
        ))}
      </ul>
    </div>
  );
}

export default TodoList;