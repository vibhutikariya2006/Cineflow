
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Star,
  Film,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";
import axios from "axios";

function Movies() {
  const navigate = useNavigate();

  const [allMovies, setAllMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");
  const [sort, setSort] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const moviesPerPage = 10;

  // Fetch movies from backend
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get("/api/movies");

        const movieData =
          response.data.movies ||
          response.data.data ||
          response.data;

        setAllMovies(Array.isArray(movieData) ? movieData : []);
      } catch (err) {
        console.error("Error fetching movies:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load movies. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [retryCount]);

  // Extract available genres and years
  const genres = useMemo(() => {
    return [
      ...new Set(
        allMovies.flatMap((movie) => movie.genre || [])
      ),
    ].sort();
  }, [allMovies]);

  const years = useMemo(() => {
    return [
      ...new Set(
        allMovies
          .map((movie) => movie.releaseYear)
          .filter(Boolean)
      ),
    ].sort((a, b) => b - a);
  }, [allMovies]);

  // Search, filter and sort movies
  const filteredMovies = useMemo(() => {
    let result = [...allMovies];

    // Search by title
    if (search.trim()) {
      result = result.filter((movie) =>
        movie.title
          ?.toLowerCase()
          .includes(search.toLowerCase().trim())
      );
    }

    // Filter by genre
    if (genre) {
      result = result.filter((movie) =>
        movie.genre?.includes(genre)
      );
    }

    // Filter by release year
    if (year) {
      result = result.filter(
        (movie) => String(movie.releaseYear) === year
      );
    }

    // Sorting
    switch (sort) {
      case "oldest":
        result.sort(
          (a, b) => (a.releaseYear || 0) - (b.releaseYear || 0)
        );
        break;

      case "ratingHigh":
        result.sort(
          (a, b) => (b.rating || 0) - (a.rating || 0)
        );
        break;

      case "ratingLow":
        result.sort(
          (a, b) => (a.rating || 0) - (b.rating || 0)
        );
        break;

      case "newest":
      default:
        result.sort(
          (a, b) => (b.releaseYear || 0) - (a.releaseYear || 0)
        );
        break;
    }

    return result;
  }, [allMovies, search, genre, year, sort]);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, genre, year, sort]);

  // Pagination
  const totalPages = Math.ceil(
    filteredMovies.length / moviesPerPage
  );

  const startIndex = (currentPage - 1) * moviesPerPage;

  const currentMovies = filteredMovies.slice(
    startIndex,
    startIndex + moviesPerPage
  );

  return (
    <div className="min-h-screen bg-cineflow-dark text-white pt-28 px-6 pb-16">

      <div className="max-w-7xl mx-auto">

        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold">
            Explore Movies
          </h1>

          <p className="text-gray-400 mt-3">
            Discover your next favorite movie
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-cineflow-card border border-white/10 rounded-2xl p-5 mb-8">

          <div className="flex items-center gap-2 mb-4">
            <SlidersHorizontal size={20} className="text-red-500" />
            <h2 className="font-semibold">Search & Filters</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* Search */}
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />

              <input
                type="text"
                placeholder="Search movies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-black/30 border border-white/10 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-red-600 transition"
              />
            </div>

            {/* Genre */}
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-red-600"
            >
              <option value="">All Genres</option>

              {genres.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* Release Year */}
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-red-600"
            >
              <option value="">All Years</option>

              {years.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            {/* Sorting */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-black/30 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-red-600"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="ratingHigh">Highest Rated</option>
              <option value="ratingLow">Lowest Rated</option>
            </select>

          </div>

          {/* Clear Filters */}
          {(search || genre || year || sort !== "newest") && (
            <button
              onClick={() => {
                setSearch("");
                setGenre("");
                setYear("");
                setSort("newest");
              }}
              className="text-red-400 hover:text-red-300 text-sm mt-4"
            >
              Clear All Filters
            </button>
          )}

        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-20">
            <p className="text-red-500 text-lg">{error}</p>

            <button
              onClick={() => setRetryCount((prev) => prev + 1)}
              className="mt-4 bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Movie Grid */}
        {!loading && !error && filteredMovies.length > 0 && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <p className="text-gray-400">
                Showing {startIndex + 1}–
                {Math.min(startIndex + moviesPerPage, filteredMovies.length)}
                {" "}of {filteredMovies.length} movies
              </p>

              <p className="text-gray-500 text-sm">
                Page {currentPage} of {totalPages}
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">

              {currentMovies.map((movie) => (
                <div
                  key={movie._id}
                  className="group bg-cineflow-card rounded-xl overflow-hidden hover:-translate-y-2 transition duration-300"
                >

                  {/* Poster */}
                  <div className="relative aspect-[2/3] overflow-hidden">

                    <img
                      src={
                        movie.poster ||
                        "https://placehold.co/500x750?text=No+Poster"
                      }
                      alt={movie.title}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://placehold.co/500x750?text=No+Poster";
                      }}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />

                    {/* Rating */}
                    <div className="absolute top-3 right-3 bg-black/80 px-3 py-1 rounded-full flex items-center gap-1">
                      <Star
                        size={14}
                        className="text-yellow-400 fill-yellow-400"
                      />

                      <span className="text-sm">
                        {movie.rating || "N/A"}
                      </span>
                    </div>

                    {movie.featured && (
                      <span className="absolute top-3 left-3 bg-red-600 px-2 py-1 rounded-md text-xs font-semibold">
                        FEATURED
                      </span>
                    )}

                  </div>

                  {/* Movie Details */}
                  <div className="p-4">

                    <h3 className="font-bold text-lg truncate">
                      {movie.title}
                    </h3>

                    <p className="text-gray-400 text-sm mt-2">
                      {movie.releaseYear} •{" "}
                      {movie.genre?.[0] || "Movie"}
                    </p>

                    <button
                      onClick={() => navigate(`/movies/${movie._id}`)}
                      className="w-full mt-4 bg-white/10 hover:bg-red-600 py-2 rounded-lg transition"
                    >
                      View Details
                    </button>

                  </div>

                </div>
              ))}

            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-12">

                <button
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg bg-cineflow-card border border-white/10 disabled:opacity-30 hover:bg-red-600 transition"
                >
                  <ChevronLeft size={18} />
                  Previous
                </button>

                <span className="text-gray-300 px-2">
                  {currentPage} / {totalPages}
                </span>

                <button
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1 px-4 py-2 rounded-lg bg-cineflow-card border border-white/10 disabled:opacity-30 hover:bg-red-600 transition"
                >
                  Next
                  <ChevronRight size={18} />
                </button>

              </div>
            )}
          </>
        )}

        {/* No Movies */}
        {!loading && !error && filteredMovies.length === 0 && (
          <div className="text-center py-20">

            <Film
              size={60}
              className="mx-auto text-gray-600 mb-4"
            />

            <h2 className="text-2xl font-semibold">
              No Movies Found
            </h2>

            <p className="text-gray-400 mt-2">
              Try changing your search or filters.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setGenre("");
                setYear("");
                setSort("newest");
              }}
              className="mt-5 bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg"
            >
              Reset Filters
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

export default Movies;
