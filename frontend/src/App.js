import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PregnancyTracker from './pages/PregnancyTracker';
import Community from './pages/Community';
import Appointments from './pages/Appointments';
import Chatbot from './pages/Chatbot';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pregnancy-tracker" element={<PregnancyTracker />} />
          <Route path="/community" element={<Community />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;