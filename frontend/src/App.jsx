import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Landing from './pages/Landing';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import ProfileSelector from './components/profile/ProfileSelector';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';

const App = () => {
  return (
    <AuthProvider>
      <AppProvider>
          <div className="min-h-screen bg-black">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              
              <Route 
                path="/profiles" 
                element={
                  <ProtectedRoute>
                    <ProfileSelector />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/home" 
                element={
                  <ProtectedRoute requireProfile={true}>
                    <Home />
                  </ProtectedRoute>
                } 
              />
              
              <Route 
                path="/movie/:id" 
                element={
                  <ProtectedRoute requireProfile={true}>
                    <MovieDetails />
                  </ProtectedRoute>
                } 
              />
              
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
      </AppProvider>
    </AuthProvider>
  );
};

export default App;