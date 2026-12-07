import React from 'react';
import ManageAddress from './components/ManageAddress';
import GoogleMapsSearch from './components/GoogleMapsSearch';

function App() {
  return (
    <div className="App">
      <h1>Address Management</h1>
      <GoogleMapsSearch />
      <ManageAddress />
    </div>
  );
}

export default App;