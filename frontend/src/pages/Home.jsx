import React, { useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import MovieBanner from '../components/home/MovieBanner';
import MovieRow from '../components/home/MovieRow';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useApp }  from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

const Home = () => {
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
    fetchMovies();
  }, [fetchMovies]);

  const movieCategories = useMemo(() => {
    if (!movies.length) return {};
    const featuredMovie = movies.find(m => m.isFeatured) || movies[0];
    return {
      featuredMovie,
      trending:     movies.filter(m => m.category === 'trending'),
      action:       movies.filter(m => m.category === 'action'),
      drama:        movies.filter(m => m.category === 'drama'),
      anime:        movies.filter(m => m.category === 'anime'),
      popular:      movies.slice(0, 8),
      newReleases:  [...movies].reverse().slice(0, 8)
    };
  }, [movies]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!movieCategories.featuredMovie) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white text-xl">No movies available</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Featured Movie Banner */}
      <MovieBanner movie={movieCategories.featuredMovie} />

      {/* Movie Rows */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="relative -mt-32 z-10 space-y-8"
      >
        <MovieRow
          title="Continue Watching"
          movies={movieCategories.popular.slice(0, 5)}
          delay={0.1}
        />
        <MovieRow
          title="Trending Now"
          movies={movieCategories.trending}
          delay={0.2}
        />
        <MovieRow
          title="Popular on Netflix"
          movies={movieCategories.popular}
          delay={0.3}
        />
        <MovieRow
          title="Action & Adventure"
          movies={movieCategories.action}
          delay={0.4}
        />
        <MovieRow
          title="Drama Series"
          movies={movieCategories.drama}
          delay={0.5}
        />
        <MovieRow
          title="Anime"
          movies={movieCategories.anime}
          delay={0.6}
        />
        <MovieRow
          title="New Releases"
          movies={movieCategories.newReleases}
          delay={0.7}
        />
        <MovieRow
          title={`${currentProfile?.name}'s List`}
          movies={movieCategories.popular.slice(2, 6)}
          delay={0.8}
        />
      </motion.div>

      {/* Bottom spacing */}
      <div className="h-20" />
    </div>
  );
};

export default Home;
