function IncrementButton({ setCount }) {
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Increment
    </button>
  );
}

export default IncrementButton;