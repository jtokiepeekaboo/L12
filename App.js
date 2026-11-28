// Line 1: Brings in React (the engine that builds the app)
import React from 'react';
// Line 2: Brings in your Page Flipper from Navigation.js
import Navigation from './Navigation.js';

// Line 4: Creates the main App screen
const App = () => {
  // Line 5-7: Shows the Navigation component on the phone screen
  return (
      <Navigation/>
  );
};
// Line 10: Lets the phone launch this App file first
export default App;