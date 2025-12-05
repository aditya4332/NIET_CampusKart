import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Signup from './components/Signup';
import Login from './components/Login';
import AddItem from './components/AddItem';
import EditItem from './components/EditItem';
import Marketplace from './components/Marketplace';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './components/LandingPage';

// Create a wrapper layout to handle Navbar visibility
function Layout() {
  const location = useLocation();

  // Hide navbar only on landing page "/"
  const hideNavbar = location.pathname === "/";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<LandingPage />} />

        {/* Marketplace / Home */}
        <Route path="/marketplace" element={<Marketplace />} />

        {/* Auth */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Add/Edit Items */}
        <Route path="/add-item" element={<ProtectedRoute><AddItem /></ProtectedRoute>} />
        <Route path="/edit-item/:id" element={<ProtectedRoute><EditItem /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}

export default App;
