import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './LandingPage';
import LiveAgent from './LiveAgent';
import Docs from './Docs';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/app" element={<LiveAgent />} />
        <Route path="/docs" element={<Docs />} />
      </Routes>
    </Router>
  );
}
