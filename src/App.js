import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PasswordPage from './Pages/PasswordPage';
import HomePage from './Pages/home'; // Use capitalized component name

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<PasswordPage />} />
      <Route path="/home" element={<HomePage />} /> {/* Capital H */}
    </Routes>
  );
};

export default App;
