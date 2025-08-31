import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'; // Make sure this imports the correct file
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />  {/* This should be <App /> */}
  </React.StrictMode>,
);