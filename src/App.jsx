import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';

// 1. You imported it with a lowercase 's' here:
import Techskill from './components/Techskill'; 

import Certifications from './components/Certifications';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="d-flex">
        <Navbar />

        <main className="main-content-area flex-grow-1">
          <Routes>
            <Route path="/" element={<Portfolio />} />
            
            {/* 2. FIX: This MUST match the import name exactly (Techskills) */}
            <Route path="/skills" element={<Techskill />} /> 
            
            <Route path="/certifications" element={<Certifications />} /> 
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;