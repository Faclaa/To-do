import React from 'react'
import { RiH4 } from 'react-icons/ri';

function App() {
  const isLoggedIn = true;

  return (
    <div>
      {isLoggedIn ? <h1>welcome!</h1> : <h1>please login</h1>}
    </div>
  );
    
  
}

export default App;
