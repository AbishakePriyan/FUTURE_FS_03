import React, { createContext, useContext, useEffect, useState } from 'react';
import { db } from '../firebase/config';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  arrayUnion,
  arrayRemove,
  serverTimestamp
} from 'firebase/firestore';
import { useAuth } from './AuthContext';

const AppContext = createContext({});

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const { user } = useAuth();
  const [movies, setMovies] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');

  // Fetch movies from Firestore 'movies' collection
  const fetchMovies = async () => {
    setLoading(true);
    try {
      const moviesCol = collection(db, 'movies');
      const movieSnapshot = await getDocs(moviesCol);
      const movieList = movieSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMovies(movieList);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user profiles from Firestore 'users/{uid}' document
  const fetchProfiles = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userDocRef);
      if (userSnap.exists()) {
        const data = userSnap.data();
        setProfiles(data.profiles || []);
      } else {
        // Initialize user doc
        await setDoc(userDocRef, { profiles: [], createdAt: serverTimestamp() });
        setProfiles([]);
      }
    } catch (error) {
      console.error('Error fetching profiles:', error);
    } finally {
      setLoading(false);
    }
  };

  // Create a new profile (max 5)
  const createProfile = async (profileData) => {
    if (!user) throw new Error('User not authenticated');
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const newProfile = {
        ...profileData,
        id: Date.now().toString(),
        createdAt: serverTimestamp()
      };
      await updateDoc(userDocRef, {
        profiles: arrayUnion(newProfile)
      });
      setProfiles(prev => [...prev, newProfile]);
    } catch (error) {
      console.error('Error creating profile:', error);
      throw error;
    }
  };

  // Update an existing profile
  const updateProfile = async (id, profileData) => {
    if (!user) throw new Error('User not authenticated');
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const oldProfile = profiles.find(p => p.id === id);
      if (oldProfile) {
        const updatedProfile = { ...oldProfile, ...profileData };
        await updateDoc(userDocRef, {
          profiles: arrayRemove(oldProfile)
        });
        await updateDoc(userDocRef, {
          profiles: arrayUnion(updatedProfile)
        });
        setProfiles(prev => prev.map(p => p.id === id ? updatedProfile : p));
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      throw error;
    }
  };

  // Delete a profile
  const deleteProfile = async (id) => {
    if (!user) throw new Error('User not authenticated');
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const profileToDelete = profiles.find(p => p.id === id);
      if (profileToDelete) {
        await updateDoc(userDocRef, {
          profiles: arrayRemove(profileToDelete)
        });
        setProfiles(prev => prev.filter(p => p.id !== id));
      }
    } catch (error) {
      console.error('Error deleting profile:', error);
      throw error;
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  useEffect(() => {
    if (user) {
      fetchProfiles();
    } else {
      setProfiles([]);
    }
  }, [user]);

  const value = {
    movies,
    profiles,
    loading,
    searchQuery,
    selectedGenre,
    setSearchQuery,
    setSelectedGenre,
    fetchMovies,
    fetchProfiles,
    createProfile,
    updateProfile,
    deleteProfile,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};
