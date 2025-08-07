import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import { Movie } from '../../types';
import { useNavigate } from 'react-router-dom';

const MovieBanner = ({ movie }) => {
  const [isMuted, setIsMuted] = useState(true);
  const navigate = useNavigate();

  const handlePlayClick = () => {
    navigate(`/watch/${movie.id}`);
  };

  const handleInfoClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={movie.bannerUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-2xl ml-8 md:ml-16 space-y-6">
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            className="text-white text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
          >
            {movie.title}
          </motion.h1>

          {/* Rating and Year */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex items-center space-x-4"
          >
            <span className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-3 py-1 rounded text-sm font-medium">
              {movie.rating}
            </span>
            <span className="text-white font-medium">{movie.year}</span>
            <span className="text-white">{movie.duration}</span>
            <div className="flex space-x-2">
              {movie.genre.slice(0, 3).map((genre) => (
                <span
                  key={genre}
                  className="text-white/80 text-sm"
                >
                  {genre}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="text-white text-lg md:text-xl leading-relaxed max-w-xl line-clamp-3"
          >
            {movie.description}
          </motion.p>

          {/* Buttons */}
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
              className="flex items-center space-x-2 bg-white hover:bg-white/90 text-black font-semibold px-8 py-3 rounded transition-all duration-200"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Play</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleInfoClick}
              className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold px-8 py-3 rounded transition-all duration-200"
            >
              <Info className="w-5 h-5" />
              <span>More Info</span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Volume Control */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.4 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-8 right-8 p-3 bg-black/50 hover:bg-black/70 backdrop-blur-sm border border-white/20 rounded-full text-white transition-all duration-200"
      >
        {isMuted ? (
          <VolumeX className="w-6 h-6" />
        ) : (
          <Volume2 className="w-6 h-6" />
        )}
      </motion.button>

      {/* Age Rating Badge */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="absolute bottom-8 left-8 md:left-16"
      >
        <div className="bg-red-600 text-white font-bold px-4 py-2 rounded-lg text-lg shadow-lg">
          {movie.rating}
        </div>
      </motion.div>
    </div>
  );
};

export default MovieBanner;