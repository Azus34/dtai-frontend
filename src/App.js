import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './AppRoutes';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <React.StrictMode>
        <Router>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </Router>
    </React.StrictMode>
  );
}

export default App;