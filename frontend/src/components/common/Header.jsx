import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, User, LogOut, Settings, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSearchBar, setShowSearchBar] = useState(false);
  const { user, currentProfile, signOut } = useAuth();
  const { setSearchQuery } = useApp();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.length > 0) {
      navigate('/search');
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black via-black/80 to-transparent backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        {/* Logo */}
        <Link to="/home">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="text-red-600 text-2xl md:text-3xl font-bold cursor-pointer"
          >
            NETFLIX
          </motion.div>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8 ml-12">
          {['Home', 'TV Shows', 'Movies', 'New & Popular', 'My List'].map((item) => (
            <Link
              key={item}
              to={item === 'Home' ? '/home' : `/${item.toLowerCase().replace(' ', '-')}`}
              className="text-white hover:text-gray-300 transition-colors duration-200 text-sm font-medium"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <AnimatePresence>
              {showSearchBar ? (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 240, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center bg-black border border-white/20 rounded px-3 py-2"
                >
                  <Search className="w-4 h-4 text-white mr-2 flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Titles, people, genres"
                    className="bg-transparent text-white text-sm outline-none flex-1"
                    onChange={(e) => handleSearch(e.target.value)}
                    onBlur={() => setShowSearchBar(false)}
                    autoFocus
                  />
                </motion.div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowSearchBar(true)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200"
                >
                  <Search className="w-5 h-5 text-white" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200 relative"
          >
            <Bell className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full"></span>
          </motion.button>

          {/* Profile Menu */}
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-2 hover:bg-white/10 rounded px-2 py-1 transition-colors duration-200"
            >
              <img
                src={currentProfile?.avatar || 'https://images.pexels.com/photos/1816654/pexels-photo-1816654.jpeg'}
                alt="Profile"
                className="w-8 h-8 rounded object-cover"
              />
              <ChevronDown className="w-4 h-4 text-white" />
            </motion.button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-56 bg-black/90 backdrop-blur-md border border-white/10 rounded-lg shadow-2xl overflow-hidden"
                >
                  <div className="p-4 border-b border-white/10">
                    <div className="flex items-center space-x-3">
                      <img
                        src={currentProfile?.avatar || 'https://images.pexels.com/photos/1816654/pexels-photo-1816654.jpeg'}
                        alt="Profile"
                        className="w-10 h-10 rounded object-cover"
                      />
                      <div>
                        <div className="text-white font-medium">{currentProfile?.name || 'Profile'}</div>
                        <div className="text-gray-400 text-sm">{user?.email}</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="py-2">
                    <Link
                      to="/profiles/manage"
                      className="flex items-center space-x-3 px-4 py-2 text-white hover:bg-white/10 transition-colors duration-200"
                    >
                      <Settings className="w-4 h-4" />
                      <span>Manage Profiles</span>
                    </Link>
                    <Link
                      to="/profiles"
                      className="flex items-center space-x-3 px-4 py-2 text-white hover:bg-white/10 transition-colors duration-200"
                    >
                      <User className="w-4 h-4" />
                      <span>Switch Profiles</span>
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="flex items-center space-x-3 px-4 py-2 text-white hover:bg-white/10 transition-colors duration-200 w-full"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;