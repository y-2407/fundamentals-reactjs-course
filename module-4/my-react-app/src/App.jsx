import NameParent from './assignment-1/Parent';
import LoginToggle from './assignment-2/LoginToggle';
import CounterParent from './assignment-3/Parent';
import StyledBox from './assignment-4/StyledBox';
import TodoList from './assignment-5/components/TodoList';

function App() {
  return (
    <div>
      <h2>Assignment 1</h2>
      <NameParent name="Yousra" />

      <h2>Assignment 2</h2>
      <LoginToggle />

      <h2>Assignment 3</h2>
      <CounterParent />

      <h2>Assignment 4</h2>
      <StyledBox />

      <h2>Assignment 5</h2>
      <TodoList />
    </div>
  );
}

export default App;