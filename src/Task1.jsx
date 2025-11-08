import React, { useState } from 'react'

function Task1() {
  const [count, setCount] = useState(0);

  const containerStyle = {
    textAlign: 'center',
    marginTop: '100px',
    backgroundColor: '#f5f5f5',
    padding: '40px',
    borderRadius: '15px',
    width: '300px',
    marginLeft: 'auto',
    marginRight: 'auto',
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
  };

  const btnStyle = {
    margin: '10px',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ color: '#333' }}>{count}</h1>
      
      <button 
        style={{ ...btnStyle, backgroundColor: '#4CAF50', color: 'white' }}
        onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button 
        style={{ ...btnStyle, backgroundColor: '#f44336', color: 'white' }}
        onClick={() => setCount(count - 1)}>
        Decrement
      </button>

      <button 
        style={{ ...btnStyle, backgroundColor: '#2196F3', color: 'white' }}
        onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default Task1;
