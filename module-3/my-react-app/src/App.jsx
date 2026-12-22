import { useState } from 'react';
import Counter from './exercises/Counter';
import FocusInput from './exercises/FocusInput';
import Clock from './exercises/Clock';
import ThemeContext from './ThemeContext';
import ThemeDisplay from './ThemeDisplay';

function App() {
  const [theme, setTheme] = useState('light');

  return (
    <div>
      <h2>Assignment 1 - Counter</h2>
      <Counter />

      <h2>Assignment 2 - Focus Input</h2>
      <FocusInput />

      <h2>Assignment 3 - Theme Context</h2>

      <ThemeContext.Provider value={theme}>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Switch Theme
        </button>

        <ThemeDisplay />
      </ThemeContext.Provider>

      <h2>Assignment 4 - Current Time</h2>
      <Clock />
    </div>
  );
}

export default App;