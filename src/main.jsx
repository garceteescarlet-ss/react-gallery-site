import React from 'react';
import ReactDOM from 'react-dom/client';
// 🐉 BrowserRouter lets the app use different URLs for different pages
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 🐉 wrapping App so routing works everywhere inside it */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);