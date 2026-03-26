import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

// Components
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Marketplace from './pages/Marketplace';
import FertilizerMarketplace from './pages/FertilizerMarketplace';
import EquipmentRental from './pages/EquipmentRental';
import JobsMarketplace from './pages/JobsMarketplace';
import PlantMonitoring from './pages/PlantMonitoring';
import AdminDashboard from './pages/AdminDashboard';

function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function AppContent() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/fertilizers" element={<FertilizerMarketplace />} />
        <Route path="/equipment" element={<EquipmentRental />} />
        <Route path="/jobs" element={<JobsMarketplace />} />
        <Route
          path="/monitoring"
          element={
            <PrivateRoute>
              <PlantMonitoring />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
