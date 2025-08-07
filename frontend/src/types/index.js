// User object structure
// {
//   uid: string,
//   email: string,
//   displayName?: string
// }

// Profile object structure
// {
//   id: string,
//   name: string,
//   avatar: string,
//   userId: string,
//   isKids: boolean,
//   createdAt: Date
// }

// Movie object structure
// {
//   id: string,
//   title: string,
//   description: string,
//   genre: string[],
//   year: number,
//   rating: string,
//   duration: string,
//   cast: string[],
//   director: string,
//   imageUrl: string,
//   bannerUrl: string,
//   trailerUrl: string,
//   isFeatured?: boolean,
//   category: 'trending' | 'action' | 'comedy' | 'drama' | 'horror' | 'anime' | 'documentaries'
// }

// AuthContext object example
// {
//   user: null | User,
//   currentProfile: null | Profile,
//   loading: boolean,
//   signIn: async (email, password) => void,
//   signUp: async (email, password, displayName?) => void,
//   signOut: async () => void,
//   setCurrentProfile: (profile) => void
// }

// AppContext object example
// {
//   movies: [],
//   profiles: [],
//   loading: boolean,
//   searchQuery: string,
//   selectedGenre: string,
//   setSearchQuery: (query) => void,
//   setSelectedGenre: (genre) => void,
//   fetchMovies: async () => void,
//   fetchProfiles: async () => void,
//   createProfile: async (profileData) => void,
//   updateProfile: async (id, profileData) => void,
//   deleteProfile: async (id) => void
// }
