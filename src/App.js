import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PasswordPage from './Pages/PasswordPage';


const App = () => {
  return (
    <Routes>
      <Route path="/" element={<PasswordPage />} />
   
    </Routes>
  );
};

export default App;
