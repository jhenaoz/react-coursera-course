import React from 'react';
import './App.css'
import Rating from './components/Rating'

const Counter = () => {
  const [count, setCount] = React.useState(() => {
    console.log('Init count state...');
    return 0;
  });

  const increment = () => {
    setCount((c) => c + 1);
  }

  return (
    <>
      <h2>count: {count}</h2>
      <button onClick={increment}>Increment</button>
    </>
  )
}

function App() {
  return (
    <div>
      <Rating/>
    </div>
  )
}

export default App
