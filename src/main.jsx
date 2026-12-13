import React, { StrictMode } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './context/AuthContext';
import { createRoot } from 'react-dom/client';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App/>
  </AuthProvider>
  </StrictMode>,
  
);

