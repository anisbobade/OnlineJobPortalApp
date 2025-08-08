import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';        // Optional, if you have global styles
import App from './App.jsx'; // Your main App component

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
