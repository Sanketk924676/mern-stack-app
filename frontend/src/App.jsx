import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AuthProvider from './contexts/AuthContext';
import Register from './components/Register';
import Login from './components/Login';
import NotesList from './components/NotesList';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav>
          <Link to="/">Home</Link> | <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
        </nav>
        <Routes>
          <Route path="/" element={<ProtectedRoute><NotesList /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
