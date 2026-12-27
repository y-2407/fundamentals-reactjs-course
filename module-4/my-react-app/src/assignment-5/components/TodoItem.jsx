import styles from '../styles/TodoItem.module.css';

function TodoItem({ task, onRemove }) {
  return (
    <li className={styles.box}>
      {task.text}
      {' '}
      <button onClick={() => onRemove(task.id)}>
        Remove
      </button>
    </li>
  );
}

export default TodoItem;