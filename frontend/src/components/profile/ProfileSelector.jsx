import React from 'react';
import { motion } from 'framer-motion';
import { Plus }   from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp }  from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../common/LoadingSpinner';

const ProfileSelector = () => {
  const { setCurrentProfile } = useAuth();
  const { profiles = [], loading } = useApp();
  const navigate = useNavigate();

  // Show spinner while profiles are loading
  if (loading) {
    return <LoadingSpinner />;
  }

  // Safety: ensure profiles is an array
  if (!Array.isArray(profiles)) {
    return <p className="text-white">Error loading profiles</p>;
  }

  const handleProfileSelect = (profile) => {
    setCurrentProfile(profile);
    navigate('/home');
  };

  const handleAddProfile = () => {
    navigate('/profiles/manage');
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      {/* Background animation */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-red-900/10 via-transparent to-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-white text-4xl md:text-5xl font-light mb-8"
        >
          Who’s watching?
        </motion.h1>

        <div className="flex flex-wrap justify-center items-center gap-8 max-w-4xl mx-auto px-4">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.6, ease: "easeOut" }}
              whileHover={{ scale: 1.1, y: -10 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleProfileSelect(profile)}
              className="cursor-pointer group"
            >
              {/* …profile card UI… */}
            </motion.div>
          ))}

          {profiles.length < 5 && (
            <motion.div
              key="add"
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.4 + profiles.length * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.1, y: -10 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddProfile}
              className="cursor-pointer group"
            >
              {/* …add profile UI… */}
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-12"
        >
          <button
            onClick={handleAddProfile}
            className="text-gray-400 hover:text-white text-lg border border-gray-600 hover:border-white px-8 py-2 transition-all duration-200"
          >
            Manage Profiles
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProfileSelector;
