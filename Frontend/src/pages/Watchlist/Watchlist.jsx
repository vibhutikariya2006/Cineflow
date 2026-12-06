
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, Play, Bookmark, Film } from "lucide-react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

function Watchlist() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch user's watchlist
  const fetchWatchlist = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/api/watchlist", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const watchlist =
        response.data.watchlist ||
        response.data.data ||
        [];

      setMovies(watchlist);
    } catch (err) {
      console.error("Watchlist error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load your watchlist."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchWatchlist();
    }
  }, [token]);

  // Remove movie from watchlist
  const removeMovie = async (movieId) => {
    try {
      await axios.delete(`/api/watchlist/${movieId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMovies((prevMovies) =>
        prevMovies.filter((movie) => movie._id !== movieId)
      );
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to remove movie."
      );
    }
  };

  return (
    <div className="min-h-screen bg-cineflow-dark text-white pt-28 px-6 pb-16">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <Bookmark className="text-red-600" size={32} />

            <h1 className="text-4xl font-bold">
              My Watchlist
            </h1>
          </div>

          <p className="text-gray-400">
            Your collection of movies to watch later.
          </p>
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
            <p className="text-red-500 mb-5">{error}</p>

            <button
              onClick={fetchWatchlist}
              className="bg-red-600 px-6 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty Watchlist */}
        {!loading && !error && movies.length === 0 && (
          <div className="text-center py-24 bg-cineflow-card rounded-2xl">
            <Film
              size={65}
              className="mx-auto text-gray-600 mb-5"
            />

            <h2 className="text-2xl font-bold">
              Your Watchlist is Empty
            </h2>

            <p className="text-gray-400 mt-3 mb-7">
              Add movies you want to watch later.
            </p>

            <button
              onClick={() => navigate("/movies")}
              className="bg-red-600 hover:bg-red-700 px-7 py-3 rounded-lg font-semibold"
            >
              Explore Movies
            </button>
          </div>
        )}

        {/* Watchlist Movies */}
        {!loading && !error && movies.length > 0 && (
          <>
            <p className="text-gray-400 mb-6">
              {movies.length} saved movies
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">

              {movies.map((movie) => (
                <div
                  key={movie._id}
                  className="group bg-cineflow-card rounded-xl overflow-hidden hover:-translate-y-2 transition duration-300"
                >

                  {/* Poster */}
                  <div
                    className="relative aspect-[2/3] cursor-pointer"
                    onClick={() =>
                      navigate(`/movies/${movie._id}`)
                    }
                  >
                    <img
                      src={
                        movie.poster ||
                        "https://placehold.co/500x750?text=No+Poster"
                      }
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />

                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center">
                      <Play
                        size={45}
                        className="opacity-0 group-hover:opacity-100 transition"
                        fill="white"
                      />
                    </div>
                  </div>

                  {/* Movie Information */}
                  <div className="p-4">

                    <h3 className="font-bold text-lg truncate">
                      {movie.title}
                    </h3>

                    <p className="text-gray-400 text-sm mt-2">
                      {movie.releaseYear} •{" "}
                      {movie.genre?.[0] || "Movie"}
                    </p>

                    <div className="flex gap-2 mt-4">

                      <button
                        onClick={() =>
                          navigate(`/movies/${movie._id}`)
                        }
                        className="flex-1 bg-white/10 hover:bg-red-600 py-2 rounded-lg transition text-sm"
                      >
                        Details
                      </button>

                      <button
                        onClick={() => removeMovie(movie._id)}
                        title="Remove from watchlist"
                        className="bg-red-600/20 hover:bg-red-600 text-red-500 hover:text-white p-2 rounded-lg transition"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </div>
                </div>
              ))}

            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Watchlist;
