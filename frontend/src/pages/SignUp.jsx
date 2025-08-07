import React, { useEffect } from 'react';
import { useAuth }     from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import AuthForm        from '../components/auth/AuthForm';

const SignUp = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // If already signed in, go straight to profile selection
  useEffect(() => {
    if (user) {
      navigate('/profiles');
    }
  }, [user, navigate]);

  return <AuthForm mode="signup" />;
};

export default SignUp;
