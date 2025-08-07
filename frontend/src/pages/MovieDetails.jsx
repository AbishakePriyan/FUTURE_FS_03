import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Plus, ThumbsUp, ThumbsDown, ArrowLeft, Star } from 'lucide-react';
import Header from '../components/common/Header';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies, loading, fetchMovies } = useApp();
  const { currentProfile } = useAuth();

  // Redirect if no profile selected
  useEffect(() => {
    if (!currentProfile) {
      navigate('/profiles');
    }
  }, [currentProfile, navigate]);

  // Ensure movies are loaded
  useEffect(() => {
    if (!movies.length) fetchMovies();
  }, [movies, fetchMovies]);

  if (loading || !movies.length) {
    return <LoadingSpinner />;
  }

  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white text-xl">Movie not found</p>
      </div>
    );
  }

  const handlePlayClick = () => {
    navigate(`/watch/${movie.id}`);
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />
      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          src={movie.bannerUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(-1)}
          className="absolute top-24 left-8 z-20 p-3 bg-black/50 hover:bg-black/70 backdrop-blur-sm border border-white/20 rounded-full text-white transition-all duration-200"
        >
          <ArrowLeft className="w-6 h-6" />
        </motion.button>
        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-4xl ml-8 md:ml-16 space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-white text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
            >
              {movie.title}
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex items-center space-x-6"
            >
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="text-white font-semibold">4.8</span>
              </div>
              <span className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-3 py-1 rounded text-sm font-medium">
                {movie.rating}
              </span>
              <span className="text-white font-medium">{movie.year}</span>
              <span className="text-white">{movie.duration}</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="text-white text-xl leading-relaxed max-w-3xl"
            >
              {movie.description}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="flex items-center space-x-4"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handlePlayClick}
                className="flex items-center space-x-3 bg-white hover:bg-white/90 text-black font-semibold px-10 py-4 rounded-lg text-lg transition-all duration-200"
              >
                <Play className="w-6 h-6 fill-current" />
                <span>Play</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold px-6 py-4 rounded-lg text-lg transition-all duration-200"
              >
                <Plus className="w-5 h-5" />
                <span>My List</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 rounded-full text-white transition-all duration-200"
              >
                <ThumbsUp className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/20 rounded-full text-white transition-all duration-200"
              >
                <ThumbsDown className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
      {/* Details Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative z-10 bg-black px-8 md:px-16 py-16"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-8">
              <div>
                <h2 className="text-white text-2xl font-semibold mb-4">About {movie.title}</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {movie.description}
                </p>
              </div>
              <div>
                <h3 className="text-white text-xl font-semibold mb-4">Cast</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map(actor => (
                    <span
                      key={actor}
                      className="bg-gray-800 text-white px-3 py-2 rounded-full text-sm"
                    >
                      {actor}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-white text-xl font-semibold mb-4">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {movie.genre.map(genre => (
                    <span
                      key={genre}
                      className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-gray-900/50 backdrop-blur-sm border border-white/10 rounded-lg p-6">
                <h3 className="text-white text-lg font-semibold mb-4">Details</h3>
                <div className="space-y-3">
                  <div>
                    <span className="text-gray-400">Director:</span>
                    <span className="text-white ml-2">{movie.director}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Year:</span>
                    <span className="text-white ml-2">{movie.year}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Duration:</span>
                    <span className="text-white ml-2">{movie.duration}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Rating:</span>
                    <span className="text-white ml-2">{movie.rating}</span>
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
              >
                Watch Trailer
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MovieDetails;
