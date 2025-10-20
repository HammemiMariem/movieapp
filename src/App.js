import React, { useState, useMemo, useCallback } from 'react';
import { Search, Star, PlusCircle, Trash2, ArrowLeft } from 'lucide-react';

// --- Default Movie Data (Updated with trailerLink) ---
const initialMovies = [
  {
    id: 1,
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology.",
    posterURL: "https://placehold.co/400x600/1e293b/ffffff?text=Inception",
    rating: 5,
    trailerLink: "https://www.youtube.com/embed/YoHd9ERiJ0U", // Example trailer embed
  },
  {
    id: 2,
    title: "The Matrix",
    description: "A computer hacker learns from mysterious rebels about the true nature of his reality. When fully revealed, this reality is a simulated one, where humans are unknowingly enslaved by sentient machines.",
    posterURL: "https://placehold.co/400x600/064e3b/ffffff?text=The+Matrix",
    rating: 4,
    trailerLink: "https://www.youtube.com/embed/vKQi3bBA1y8", // Example trailer embed
  },
  {
    id: 3,
    title: "Interstellar",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival, leaving a dying Earth behind.",
    posterURL: "https://placehold.co/400x600/3730a3/ffffff?text=Interstellar",
    rating: 5,
    trailerLink: "https://www.youtube.com/embed/zSWdZVtXT7E", // Example trailer embed
  },
];


// ====================================================================
// 1. MovieCard Component (Updated for click/navigation)
// ====================================================================
const MovieCard = ({ movie, onSelect, onDelete }) => {
  
  // Prevents the onSelect handler (which navigates) from firing when the delete button is clicked.
  const handleDeleteClick = (e) => {
    e.stopPropagation(); // Stop the click event from bubbling up to the card div
    onDelete(movie.id);
  };
  
  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transition-transform duration-300 hover:scale-[1.02] border border-gray-100 cursor-pointer hover:shadow-2xl"
      onClick={() => onSelect(movie.id)} // Selects the movie and triggers navigation
    >
      <div className="relative h-64">
        <img
          src={movie.posterURL}
          alt={`${movie.title} Poster`}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null; 
            e.target.src = "https://placehold.co/400x600/cccccc/333333?text=No+Poster";
          }}
        />
        <div className="absolute top-2 right-2 bg-yellow-500 text-white p-2 rounded-full flex items-center shadow-md">
          <Star className="w-4 h-4 mr-1 fill-white" />
          <span className="font-bold text-sm">{movie.rating}</span>
        </div>
        <button
          onClick={handleDeleteClick} // Uses the stopPropagation handler
          className="absolute bottom-2 left-2 p-2 bg-red-600 text-white rounded-full opacity-80 hover:opacity-100 transition duration-200 shadow-lg"
          title="Remove Movie"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      <div className="p-4 flex-grow">
        <h3 className="text-xl font-bold text-gray-900 mb-1">{movie.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-3">{movie.description}</p>
      </div>
    </div>
  );
};


// ====================================================================
// 2. MovieDetailPage Component (New Component)
// ====================================================================
const MovieDetailPage = ({ movie, onBack }) => {
  return (
    <div className="w-full max-w-5xl bg-white rounded-xl shadow-2xl p-6 sm:p-10 my-8">
      
      <button 
        onClick={onBack}
        className="flex items-center text-indigo-600 hover:text-indigo-800 font-semibold mb-6 transition duration-150"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Movie List
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Poster Column */}
        <div className="lg:col-span-1 flex justify-center">
          <img
            src={movie.posterURL}
            alt={`${movie.title} Poster`}
            className="w-full max-w-xs rounded-xl shadow-xl h-auto"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = "https://placehold.co/400x600/cccccc/333333?text=No+Poster";
            }}
          />
        </div>

        {/* Description Column */}
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3">{movie.title}</h1>
          <div className="flex items-center mb-6">
            <Star className="w-6 h-6 mr-2 text-yellow-500 fill-yellow-500" />
            <span className="text-2xl font-bold text-gray-700">{movie.rating} / 5</span>
          </div>
          
          <h2 className="text-xl font-semibold text-indigo-600 mb-2">Description</h2>
          <p className="text-gray-600 leading-relaxed mb-8">{movie.description}</p>
          
          {/* Trailer Section */}
          <h2 className="text-xl font-semibold text-indigo-600 mb-4">Trailer</h2>
          <div className="aspect-w-16 aspect-h-9 w-full rounded-xl overflow-hidden shadow-2xl" style={{ position: 'relative', width: '100%', paddingTop: '56.25%' /* 16:9 Aspect Ratio */ }}>
            <iframe
              title={`${movie.title} Trailer`}
              src={movie.trailerLink}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};


// ====================================================================
// 3. Filter Component
// ====================================================================
const Filter = ({ titleFilter, ratingFilter, onTitleChange, onRatingChange }) => (
  <div className="flex flex-col md:flex-row gap-4 p-6 bg-white rounded-xl shadow-xl border-t-4 border-indigo-500 mb-8 w-full max-w-4xl">
    <div className="relative w-full md:w-1/2">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
      <input
        type="text"
        placeholder="Filter by title..."
        value={titleFilter}
        onChange={(e) => onTitleChange(e.target.value)}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
      />
    </div>
    <div className="relative w-full md:w-1/2">
      <Star className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-yellow-500 fill-yellow-500" />
      <input
        type="number"
        placeholder="Filter by minimum rating (1-5)..."
        value={ratingFilter}
        onChange={(e) => onRatingChange(e.target.value)}
        min="1"
        max="5"
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
      />
    </div>
  </div>
);


// ====================================================================
// 4. AddMovie Form Component
// ====================================================================
const AddMovieForm = ({ onAddMovie }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: 3,
    trailerLink: '', // Added trailer link input
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? Math.max(1, Math.min(5, Number(value))) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.description && formData.rating) {
      onAddMovie({
        ...formData,
        id: Date.now(),
        rating: Number(formData.rating),
      });
      // Reset form
      setFormData({
        title: '',
        description: '',
        posterURL: '',
        rating: 3,
        trailerLink: '',
      });
    } else {
      console.error("Please fill required fields (Title, Description, Rating).");
    }
  };

  return (
    <div className="w-full max-w-4xl bg-gray-50 p-6 rounded-xl shadow-inner border border-gray-200 mb-8">
      <h2 className="text-2xl font-bold text-indigo-700 mb-4 flex items-center">
        <PlusCircle className="w-6 h-6 mr-2" />
        Add New Movie
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="title"
          placeholder="Title (Required)"
          value={formData.title}
          onChange={handleChange}
          className="col-span-1 md:col-span-2 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
        <input
          type="url"
          name="posterURL"
          placeholder="Poster Image URL (Optional)"
          value={formData.posterURL}
          onChange={handleChange}
          className="col-span-1 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
        />
        <input
          type="number"
          name="rating"
          placeholder="Rating (1-5)"
          value={formData.rating}
          onChange={handleChange}
          min="1"
          max="5"
          className="col-span-1 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
        <input
          type="url"
          name="trailerLink"
          placeholder="Trailer Embed URL (Optional, e.g., YouTube embed link)"
          value={formData.trailerLink}
          onChange={handleChange}
          className="col-span-1 md:col-span-2 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
        />
        <textarea
          name="description"
          placeholder="Description (Required)"
          value={formData.description}
          onChange={handleChange}
          rows="3"
          className="col-span-1 md:col-span-2 p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
        <button
          type="submit"
          className="col-span-1 md:col-span-2 w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition duration-200 shadow-md hover:shadow-lg mt-2"
        >
          Add Movie to Collection
        </button>
      </form>
    </div>
  );
};


// ====================================================================
// 5. MovieList Component (Updated to pass onSelect)
// ====================================================================
const MovieList = ({ movies, onDelete, onSelect }) => {
  if (movies.length === 0) {
    return (
      <div className="text-center p-10 bg-white rounded-xl shadow-lg border-2 border-dashed border-gray-300 w-full max-w-4xl">
        <h3 className="text-2xl font-semibold text-gray-500">No movies found.</h3>
        <p className="text-gray-400 mt-2">Try adjusting your filter settings or add a new movie.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-7xl">
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} onDelete={onDelete} onSelect={onSelect} />
      ))}
    </div>
  );
};


// ====================================================================
// 6. Main App Component (Implements internal routing)
// ====================================================================
const App = () => {
  const [movies, setMovies] = useState(initialMovies);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  
  // New state for routing/view management
  const [currentView, setCurrentView] = useState('list'); // 'list' or 'details'
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  // Handler to switch to details view
  const handleSelectMovie = useCallback((id) => {
    setSelectedMovieId(id);
    setCurrentView('details');
  }, []);

  // Handler to switch back to list view (Home Page)
  const handleBack = useCallback(() => {
    setCurrentView('list');
    setSelectedMovieId(null);
  }, []);
  
  // Handler to add a new movie
  const handleAddMovie = useCallback((newMovie) => {
    setMovies(prevMovies => [newMovie, ...prevMovies]);
  }, []);

  // Handler to delete a movie
  const handleDeleteMovie = useCallback((id) => {
    setMovies(prevMovies => prevMovies.filter(movie => movie.id !== id));
  }, []);

  // Filtering Logic
  const filteredMovies = useMemo(() => {
    const minRating = Number(ratingFilter) || 0;
    const titleRegex = new RegExp(titleFilter, 'i');

    return movies.filter(movie => {
      const titleMatch = titleRegex.test(movie.title);
      const ratingMatch = movie.rating >= minRating;
      return titleMatch && ratingMatch;
    });
  }, [movies, titleFilter, ratingFilter]);


  // Conditional Rendering Logic (Internal Router)
  if (currentView === 'details') {
    const selectedMovie = movies.find(m => m.id === selectedMovieId);

    if (!selectedMovie) {
      // Handles case where movie might be deleted or ID is invalid
      return (
        <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
          <p className="text-xl text-red-600 mb-4">Error: Movie details not found.</p>
          <button onClick={handleBack} className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-200">
            Go Back to List
          </button>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-100 p-4 sm:p-8 flex flex-col items-center">
        <MovieDetailPage movie={selectedMovie} onBack={handleBack} />
      </div>
    );
  }


  // Default View: Movie List (Home Page)
  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-8 flex flex-col items-center">
      <header className="text-center mb-10 w-full max-w-4xl">
        <h1 className="text-5xl font-extrabold text-indigo-600 drop-shadow-md">
          My Movie & TV Collection
        </h1>
        <p className="text-xl text-gray-500 mt-2">Home Page</p>
      </header>

      {/* Add Movie Section */}
      <AddMovieForm onAddMovie={handleAddMovie} />

      {/* Filter Section */}
      <Filter
        titleFilter={titleFilter}
        ratingFilter={ratingFilter}
        onTitleChange={setTitleFilter}
        onRatingChange={setRatingFilter}
      />

      {/* Movie List Section */}
      <MovieList 
        movies={filteredMovies} 
        onDelete={handleDeleteMovie} 
        onSelect={handleSelectMovie} // Pass the navigation handler
      />
      
      <footer className="mt-10 text-gray-400 text-sm">
        Total Movies in Collection: {movies.length}
      </footer>
    </div>
  );
};

export default App;
