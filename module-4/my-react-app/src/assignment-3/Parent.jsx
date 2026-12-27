import { useState } from 'react';
import Display from './Display';
import IncrementButton from './IncrementButton';

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Display count={count} />
      <IncrementButton setCount={setCount} />
    </div>
  );
}

export default Parent;