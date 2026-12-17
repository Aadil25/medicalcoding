import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/site.css';
import './styles/fixes.css';
import './styles/sizing.css';

const rootElement = document.getElementById('root');

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

