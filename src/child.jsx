import React from 'react';

const Child = ({ state }) => {
  return (
    <div><h1>Child State: {state.count}</h1></div>
  )
}

export default Child