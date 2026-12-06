
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Play,
  Plus,
  Check,
  ArrowLeft,
  Star,
  Clock,
  Calendar,
  Globe,
  Clapperboard,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

// Convert YouTube URLs into embed URLs
const getYouTubeEmbedUrl = (url) => {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace("www.", "");

    let videoId = "";

    if (hostname === "youtu.be") {
      videoId = parsedUrl.pathname.slice(1);
    } else if (
      hostname === "youtube.com" ||
      hostname === "m.youtube.com"
    ) {
      if (parsedUrl.pathname === "/watch") {
        videoId = parsedUrl.searchParams.get("v");
      } else if (parsedUrl.pathname.startsWith("/embed/")) {
        videoId = parsedUrl.pathname.split("/embed/")[1];
      } else if (parsedUrl.pathname.startsWith("/shorts/")) {
        videoId = parsedUrl.pathname.split("/shorts/")[1];
      }
    }

    if (!videoId) return null;

    videoId = videoId.split(/[?&]/)[0];

    return `https://www.youtube.com/embed/${videoId}`;
  } catch {
    return null;
  }
};

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { token, isAuthenticated } = useAuth();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [watchlistLoading, setWatchlistLoading] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  // Fetch movie details
  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(`/api/movies/${id}`);

        const movieData =
          response.data.movie ||
          response.data.data ||
          response.data;

        setMovie(movieData);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load movie details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  // Check watchlist
  useEffect(() => {
    const checkWatchlist = async () => {
      if (!token) {
        setIsInWatchlist(false);
        return;
      }

      try {
        const response = await axios.get("/api/watchlist", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const watchlist =
          response.data.watchlist ||
          response.data.data ||
          [];

        setIsInWatchlist(
          watchlist.some((item) => {
            const movieId = item.movie?._id || item._id;
            return String(movieId) === String(id);
          })
        );
      } catch (err) {
        console.error("Watchlist error:", err);
      }
    };

    checkWatchlist();
  }, [id, token]);

  // Add or remove watchlist
  const handleWatchlist = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      setWatchlistLoading(true);

      if (isInWatchlist) {
        await axios.delete(`/api/watchlist/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setIsInWatchlist(false);
      } else {
        await axios.post(
          "/api/watchlist",
          { movieId: id },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setIsInWatchlist(true);
      }
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Watchlist operation failed."
      );
    } finally {
      setWatchlistLoading(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center">
        <div className="text-center text-white">
          <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          Loading movie details...
        </div>
      </div>
    );
  }

  // Error
  if (error || !movie) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] flex flex-col items-center justify-center text-white px-6">
        <Clapperboard size={60} className="text-gray-600 mb-5" />

        <h2 className="text-2xl font-bold mb-3">
          Movie Not Found
        </h2>

        <p className="text-red-400 mb-5">
          {error || "Movie not found"}
        </p>

        <button
          onClick={() => navigate("/movies")}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg"
        >
          Back to Movies
        </button>
      </div>
    );
  }

  const trailerEmbedUrl = getYouTubeEmbedUrl(movie.trailerUrl);

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white">

      {/* Cinematic Hero */}
      <section className="relative min-h-[650px] flex items-center">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url("${movie.banner || movie.poster || ""}")`,
          }}
        />

        <div className="absolute inset-0 bg-black/70" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0F] via-[#0B0B0F]/80 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-transparent to-black/30" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 pt-28 pb-16">

          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-300 hover:text-white mb-10 transition"
          >
            <ArrowLeft size={20} />
            Back to Movies
          </button>

          <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-10 items-center">

            {/* Movie Poster */}
            <div className="hidden md:block">
              <img
                src={
                  movie.poster ||
                  "https://placehold.co/500x750?text=No+Poster"
                }
                alt={movie.title}
                className="w-full rounded-2xl shadow-2xl border border-white/10"
              />
            </div>

            {/* Movie Information */}
            <div className="max-w-3xl">

              {movie.featured && (
                <span className="inline-block bg-red-600 px-3 py-1 rounded-md text-xs font-bold tracking-wider mb-4">
                  FEATURED MOVIE
                </span>
              )}

              <p className="text-red-500 uppercase tracking-widest font-semibold text-sm mb-3">
                {movie.genre?.join(" • ") || "Movie"}
              </p>

              <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
                {movie.title}
              </h1>

              {/* Movie Metadata */}
              <div className="flex flex-wrap gap-5 text-gray-300 mb-7">

                <span className="flex items-center gap-2">
                  <Calendar size={18} className="text-red-500" />
                  {movie.releaseYear || "N/A"}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={18} className="text-red-500" />
                  {movie.duration || "N/A"}
                </span>

                <span className="flex items-center gap-2 text-yellow-400">
                  <Star size={18} fill="currentColor" />
                  {movie.rating || "N/A"}
                </span>

                <span className="flex items-center gap-2">
                  <Globe size={18} className="text-red-500" />
                  {movie.language || "N/A"}
                </span>

              </div>

              {/* Description */}
              <h2 className="text-xl font-semibold mb-3">
                Overview
              </h2>

              <p className="text-gray-300 leading-8 mb-8">
                {movie.description || "No description available."}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">

                {movie.trailerUrl && (
                  <button
                    onClick={() => setShowTrailer(true)}
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition"
                  >
                    <Play size={20} fill="currentColor" />
                    Watch Trailer
                  </button>
                )}

                {movie.movieUrl && (
                  <a
                    href={movie.movieUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-white text-black hover:bg-gray-200 px-6 py-3 rounded-xl font-semibold transition"
                  >
                    <Play size={20} fill="currentColor" />
                    Watch Movie
                  </a>
                )}

                <button
                  onClick={handleWatchlist}
                  disabled={watchlistLoading}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-3 rounded-xl font-semibold transition disabled:opacity-50"
                >
                  {isInWatchlist ? (
                    <Check size={20} />
                  ) : (
                    <Plus size={20} />
                  )}

                  {watchlistLoading
                    ? "Please wait..."
                    : isInWatchlist
                    ? "In Watchlist"
                    : "Add to Watchlist"}
                </button>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trailer Player */}
      {showTrailer && (
        <section className="max-w-6xl mx-auto px-6 py-12">

          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-bold">
              Watch Trailer
            </h2>

            <button
              onClick={() => setShowTrailer(false)}
              className="text-gray-400 hover:text-white"
              aria-label="Close trailer"
            >
              <X size={26} />
            </button>
          </div>

          {trailerEmbedUrl ? (
            <div className="aspect-video rounded-2xl overflow-hidden border border-white/10">
              <iframe
                src={trailerEmbedUrl}
                title={`${movie.title} trailer`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="bg-[#16161D] rounded-xl p-8 text-center">
              <p className="text-gray-300 mb-4">
                This trailer URL cannot be embedded.
              </p>

              <a
                href={movie.trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-400 underline"
              >
                Open Trailer on YouTube
              </a>
            </div>
          )}

        </section>
      )}

      {/* Additional Movie Information */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        {/* Cast */}
        {movie.cast?.length > 0 && (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-7">
              Cast & Crew
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">

              {movie.cast.map((actor, index) => (
                <div
                  key={index}
                  className="bg-[#16161D] border border-white/10 rounded-xl p-5 text-center hover:border-red-600/50 transition"
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-red-600/20 flex items-center justify-center mb-3">
                    <UserIcon />
                  </div>

                  <p className="text-gray-200 font-medium">
                    {actor}
                  </p>
                </div>
              ))}

            </div>
          </div>
        )}

        {/* More Movie Details */}
        <div className="mt-12 bg-[#16161D] border border-white/10 rounded-2xl p-6">

          <h2 className="text-xl font-bold mb-5">
            Movie Information
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            <div>
              <p className="text-gray-500 text-sm mb-2">
                Release Year
              </p>
              <p className="font-semibold">
                {movie.releaseYear || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm mb-2">
                Duration
              </p>
              <p className="font-semibold">
                {movie.duration || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm mb-2">
                Language
              </p>
              <p className="font-semibold">
                {movie.language || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm mb-2">
                Rating
              </p>
              <p className="font-semibold text-yellow-400">
                ★ {movie.rating || "N/A"}
              </p>
            </div>

          </div>
        </div>

      </section>
    </div>
  );
}

// Small cast icon
function UserIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-red-500"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </svg>
  );
}

export default MovieDetails;
