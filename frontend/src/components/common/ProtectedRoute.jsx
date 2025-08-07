import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const ProtectedRoute = ({ children, requireProfile = false }) => {
  const { user, currentProfile, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  if (requireProfile && !currentProfile) {
    return <Navigate to="/profiles" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
