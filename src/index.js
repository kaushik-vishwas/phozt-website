// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { CityProvider } from './context/CityContext';
import { SlugProvider } from './context/SlugContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CityProvider>
      <SlugProvider>
        <App />
      </SlugProvider>
    </CityProvider>
  </React.StrictMode>
);

reportWebVitals();