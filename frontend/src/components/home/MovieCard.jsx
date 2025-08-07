import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { Movie } from '../../types';
import { useNavigate } from 'react-router-dom';


const MovieCard = ({ movie, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  const handlePlayClick = (e) => {
    e.stopPropagation();
    navigate(`/watch/${movie.id}`);
  };

  const handleMoreInfoClick = (e) => {
    e.stopPropagation();
    navigate(`/movie/${movie.id}`);
  };

  const handleCardClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      className="relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      <motion.div
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative w-64 h-36 md:w-80 md:h-44 rounded-lg overflow-hidden shadow-2xl group-hover:shadow-red-500/20"
      >
        <img
          src={movie.imageUrl}
          alt={movie.title}
          className="w-full h-full object-cover transition-all duration-300 group-hover:brightness-110"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Play button overlay */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={handlePlayClick}
                className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-2xl"
              >
                <Play className="w-8 h-8 text-black fill-current ml-1" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Rating badge */}
        <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
          {movie.rating}
        </div>
      </motion.div>

      {/* Hover card details */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, delay: 0.1 }}
            className="absolute top-full left-0 w-80 bg-black/95 backdrop-blur-md border border-white/10 rounded-lg p-4 shadow-2xl z-50 mt-2"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handlePlayClick}
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center"
                  >
                    <Play className="w-4 h-4 text-black fill-current ml-0.5" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors duration-200"
                  >
                    <Plus className="w-4 h-4 text-gray-400 hover:text-white transition-colors duration-200" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors duration-200"
                  >
                    <ThumbsUp className="w-4 h-4 text-gray-400 hover:text-white transition-colors duration-200" />
                  </motion.button>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleMoreInfoClick}
                  className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center hover:border-white transition-colors duration-200"
                >
                  <ChevronDown className="w-4 h-4 text-gray-400 hover:text-white transition-colors duration-200" />
                </motion.button>
              </div>

              <div className="space-y-2">
                <h3 className="text-white font-semibold text-lg">{movie.title}</h3>
                
                <div className="flex items-center space-x-2 text-sm">
                  <span className="text-green-500 font-medium">98% Match</span>
                  <span className="border border-gray-400 text-gray-300 px-1 text-xs">
                    {movie.rating}
                  </span>
                  <span className="text-gray-400">{movie.year}</span>
                  <span className="text-gray-400">{movie.duration}</span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {movie.genre.slice(0, 3).map((genre) => (
                    <span
                      key={genre}
                      className="text-gray-300 text-xs bg-gray-800 px-2 py-1 rounded"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MovieCard;