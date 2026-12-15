import React, { StrictMode } from 'react'
import App from './App';
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './context/AuthContext';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    
      <BrowserRouter>
    <AuthProvider>
        <App />
  </AuthProvider>
      </BrowserRouter>
  
  </StrictMode>,
  
)

