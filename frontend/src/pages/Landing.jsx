import React, { useState, useEffect } from 'react';
import { motion }        from 'framer-motion';
import { Play, Info, ChevronRight } from 'lucide-react';
import { useNavigate }   from 'react-router-dom';
import { useAuth }       from '../context/AuthContext';

const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [email, setEmail] = useState('');

  // Redirect if already signed in
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleGetStarted = () => {
    // Pass email to signup page via state
    navigate('/signup', { state: { email } });
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Hero Background */}
      <div className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "easeOut" }}
          src="https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg"
          alt="Netflix Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex items-center justify-between px-8 md:px-16 py-6"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-red-600 text-3xl md:text-4xl font-bold cursor-pointer"
        >
          NETFLIX
        </motion.div>

        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/signin')}
            className="text-white hover:text-gray-300 transition-colors duration-200 font-medium"
          >
            Sign In
          </motion.button>
        </div>
      </motion.nav>

      {/* Hero Content */}
      <div className="relative z-10 flex items-center min-h-[80vh]">
        <div className="max-w-4xl ml-8 md:ml-16 space-y-8">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            className="text-white text-4xl md:text-6xl lg:text-8xl font-bold leading-tight"
          >
            Unlimited movies, TV shows, and more
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-white text-lg md:text-2xl font-light max-w-2xl leading-relaxed"
          >
            Watch anywhere. Cancel anytime. Ready to watch? Enter your email to create or restart your membership.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 max-w-2xl"
          >
            <input
              type="email"
              placeholder="Email address"
              className="w-full md:flex-1 bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-gray-300 px-6 py-4 rounded-lg text-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/20 transition-all duration-200"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/signup')}
              className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <span>Get Started</span>
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="relative z-10 border-t border-gray-800 bg-black/50 backdrop-blur-sm"
      >
        <div className="max-w-6xl mx-auto px-8 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Play,
                title: "Endless Entertainment",
                description: "Stream unlimited movies and TV shows on any device, anywhere."
              },
              {
                icon: Info,
                title: "No Commitments",
                description: "Watch anywhere. Cancel anytime. No ads, no commitment."
              },
              {
                icon: ChevronRight,
                title: "Watch Everywhere",
                description: "Stream on your phone, tablet, laptop, and TV."
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.8 + index * 0.2, duration: 0.6 }}
                className="text-center space-y-4"
              >
                <div className="flex justify-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h3 className="text-white text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Landing;