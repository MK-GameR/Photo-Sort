import './App.css';
import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import { BrowserRouter, Routes, Router,Route } from 'react-router-dom';


function App() {
  return (
    <>
      <Router>
        <Navbar title="PhotoOrganizer" />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </Router>

    </>
  );
}

export default App;
