// import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CustomersList from './pages/Customers/CustomersList';
import AddCustomer from './pages/Customers/AddCustomer';
import OrdersList from './pages/Orders/OrdersList';
import QuestionsList from './pages/Questions/QuestionsList';
import AddQuestion from './pages/Questions/AddQuestion';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="customers" element={<CustomersList />} />
            <Route path="customers/add" element={<AddCustomer />} />
            <Route path="orders" element={<OrdersList />} />
            <Route path="questions" element={<QuestionsList />} />
            <Route path="questions/add" element={<AddQuestion />} />
          </Route>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;