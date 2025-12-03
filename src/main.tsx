import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './App.css'; // Ou App.css, dependendo de onde o CSS global foi colocado

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
