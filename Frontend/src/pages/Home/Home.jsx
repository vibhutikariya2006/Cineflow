
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Play, Info, Star, Film } from "lucide-react";
import axios from "axios";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch movies from MongoDB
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

        setMovies(Array.isArray(movieData) ? movieData : []);
      } catch (err) {
        console.error("Home movies error:", err);

        setError(
          err.response?.data?.message ||
          "Unable to load movies."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Featured movie for hero section
  const featuredMovie =
    movies.find((movie) => movie.featured) || movies[0];

  // Latest movies for trending section
  const trendingMovies = [...movies]
    .sort((a, b) => {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    })
    .slice(0, 8);

  return (
    <div className="min-h-screen bg-cineflow-dark text-white">

      {/* Hero Section */}
      <section
        className="relative min-h-[650px] flex items-center bg-cover bg-center"
        style={{
          backgroundImage: `url('${
            featuredMovie?.banner ||
            featuredMovie?.poster ||
            "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa"
          }')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-cineflow-dark via-transparent to-black/30" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-24">

          <span className="text-red-500 font-semibold uppercase tracking-[4px] text-sm">
            Welcome to Cineflow
          </span>

          <h1 className="text-5xl md:text-7xl font-bold mt-5 mb-6 max-w-3xl">
            {featuredMovie
              ? featuredMovie.title
              : "Discover Your Next Favorite Movie"}
          </h1>

          <p className="text-gray-300 text-lg max-w-xl leading-relaxed">
            {featuredMovie?.description ||
              "Explore incredible stories, legendary movies, and unforgettable cinematic experiences. Your next movie night starts here."}
          </p>

          {featuredMovie && (
            <div className="flex items-center gap-4 mt-5 text-gray-300">
              <span>{featuredMovie.releaseYear}</span>
              <span>•</span>
              <span>{featuredMovie.genre?.join(", ")}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-yellow-400">
                <Star size={16} fill="currentColor" />
                {featuredMovie.rating || "N/A"}
              </span>
            </div>
          )}

          <div className="flex flex-wrap gap-4 mt-8">

            <Link
              to={
                featuredMovie
                  ? `/movies/${featuredMovie._id}`
                  : "/movies"
              }
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-7 py-3 rounded-lg font-semibold transition"
            >
              <Play size={20} fill="white" />
              {featuredMovie ? "View Featured Movie" : "Explore Movies"}
            </Link>

            <Link
              to="/movies"
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-7 py-3 rounded-lg font-semibold transition"
            >
              <Info size={20} />
              Discover More
            </Link>

          </div>
        </div>
      </section>

      {/* Trending Movies */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="flex items-center justify-between mb-8">

          <div>
            <h2 className="text-3xl font-bold">
              Trending Movies
            </h2>

            <p className="text-gray-400 mt-2">
              Movies you don't want to miss
            </p>
          </div>

          <Link
            to="/movies"
            className="text-red-500 hover:text-red-400 font-medium"
          >
            View All →
          </Link>

        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-16">
            <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-12">
            <p className="text-red-500">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 bg-red-600 px-6 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Movie Grid */}
        {!loading && !error && trendingMovies.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            {trendingMovies.map((movie) => (
              <div
                key={movie._id}
                className="group bg-cineflow-card rounded-xl overflow-hidden hover:scale-105 transition duration-300"
              >

                <div className="relative overflow-hidden aspect-[2/3]">

                  <img
                    src={
                      movie.poster ||
                      "https://placehold.co/500x750?text=No+Poster"
                    }
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />

                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/80 px-3 py-1 rounded-full">
                    <Star
                      size={14}
                      className="text-yellow-400 fill-yellow-400"
                    />

                    <span className="text-sm font-semibold">
                      {movie.rating || "N/A"}
                    </span>
                  </div>

                  {movie.featured && (
                    <span className="absolute top-3 left-3 bg-red-600 px-3 py-1 rounded-full text-xs font-bold">
                      FEATURED
                    </span>
                  )}

                </div>

                <div className="p-4">

                  <h3 className="text-lg font-bold truncate">
                    {movie.title}
                  </h3>

                  <div className="flex items-center gap-2 text-gray-400 text-sm mt-2">
                    <span>{movie.releaseYear}</span>
                    <span>•</span>
                    <span>{movie.genre?.[0] || "Movie"}</span>
                  </div>

                  <Link
                    to={`/movies/${movie._id}`}
                    className="block text-center bg-white/10 hover:bg-red-600 mt-4 py-2 rounded-lg transition"
                  >
                    View Details
                  </Link>

                </div>

              </div>
            ))}

          </div>
        )}

        {/* No Movies */}
        {!loading && !error && trendingMovies.length === 0 && (
          <div className="text-center py-16">
            <Film
              size={60}
              className="mx-auto text-gray-600 mb-4"
            />

            <h3 className="text-2xl font-bold">
              No Movies Available
            </h3>

            <p className="text-gray-400 mt-2">
              Movies added by the admin will appear here.
            </p>

          </div>
        )}

      </section>

    </div>
  );
}

export default Home;
