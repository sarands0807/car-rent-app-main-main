
import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import MainRouting from './MainRouting';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <MainRouting />
      </div>
    </Router>
  );
}

export default App;