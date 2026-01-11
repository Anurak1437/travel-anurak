import React from 'react'
import MainLayout from './Template/MainLayout'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Contact from './Pages/Contact'
import Package from './Pages/Package'
import Tips from './Pages/Tips'
import NotFound from './Pages/NotFound'
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/package" element={<Package/>} />
        <Route path="/tips" element={<Tips/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
    </Router>
  );
};

export default App;