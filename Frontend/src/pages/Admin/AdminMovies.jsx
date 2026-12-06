
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  Loader2,
  Film,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const initialForm = {
  title: "",
  description: "",
  poster: "",
  banner: "",
  genre: "",
  releaseYear: "",
  duration: "",
  rating: "",
  language: "",
  trailerUrl: "",
  movieUrl: "",
  cast: "",
  featured: false,
};

function AdminMovies() {
  const { token } = useAuth();

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [form, setForm] = useState(initialForm);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  // Fetch all movies
  const fetchMovies = async () => {
    try {
      setLoading(true);

      const response = await axios.get("/api/movies");

      const movieData =
        response.data.movies ||
        response.data.data ||
        response.data ||
        [];

      setMovies(Array.isArray(movieData) ? movieData : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load movies.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  // Open Add Movie modal
  const openAddModal = () => {
    setEditingMovie(null);
    setForm(initialForm);
    setError("");
    setShowModal(true);
  };

  // Open Edit Movie modal
  const openEditModal = (movie) => {
    setEditingMovie(movie);

    setForm({
      title: movie.title || "",
      description: movie.description || "",
      poster: movie.poster || "",
      banner: movie.banner || "",
      genre: movie.genre?.join(", ") || "",
      releaseYear: movie.releaseYear || "",
      duration: movie.duration || "",
      rating: movie.rating || "",
      language: movie.language || "",
      trailerUrl: movie.trailerUrl || "",
      movieUrl: movie.movieUrl || "",
      cast: movie.cast?.join(", ") || "",
      featured: movie.featured || false,
    });

    setError("");
    setShowModal(true);
  };

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Add or update movie
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");

    const movieData = {
      ...form,
      releaseYear: Number(form.releaseYear),
      rating: Number(form.rating),
      genre: form.genre
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      cast: form.cast
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    try {
      if (editingMovie) {
        await axios.put(
          `/api/movies/${editingMovie._id}`,
          movieData,
          { headers }
        );
      } else {
        await axios.post(
          "/api/movies",
          movieData,
          { headers }
        );
      }

      setShowModal(false);
      setForm(initialForm);
      setEditingMovie(null);

      await fetchMovies();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to save movie."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete movie
  const handleDelete = async (movieId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this movie?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`/api/movies/${movieId}`, {
        headers,
      });

      setMovies((prev) =>
        prev.filter((movie) => movie._id !== movieId)
      );
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to delete movie."
      );
    }
  };

  // Search movies
  const filteredMovies = movies.filter((movie) =>
    movie.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white pt-28 px-6 pb-12">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              Movie Management
            </h1>

            <p className="text-gray-400 mt-2">
              Manage your Cineflow movie collection.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-lg flex items-center justify-center gap-2 transition"
          >
            <Plus size={20} />
            Add Movie
          </button>
        </div>

        {/* Search */}
        <div className="bg-[#16161D] border border-gray-800 rounded-xl p-4 mb-6">
          <div className="relative">
            <Search
              size={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search movies..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-red-500"
            />
          </div>
        </div>

        {/* Movie Table */}
        <div className="bg-[#16161D] border border-gray-800 rounded-xl overflow-hidden">

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2
                className="animate-spin text-red-500"
                size={30}
              />
            </div>
          ) : filteredMovies.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <Film size={40} className="mx-auto mb-4" />

              <p>No movies found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[#1D1D25] text-gray-400">
                  <tr>
                    <th className="px-6 py-4">Movie</th>
                    <th className="px-6 py-4">Year</th>
                    <th className="px-6 py-4">Genre</th>
                    <th className="px-6 py-4">Rating</th>
                    <th className="px-6 py-4">Featured</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredMovies.map((movie) => (
                    <tr
                      key={movie._id}
                      className="border-t border-gray-800 hover:bg-white/5 transition"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4 min-w-[200px]">
                          <img
                            src={
                              movie.poster ||
                              "https://placehold.co/100x150"
                            }
                            alt={movie.title}
                            className="w-12 h-16 object-cover rounded"
                          />

                          <span className="font-medium">
                            {movie.title}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-gray-400">
                        {movie.releaseYear}
                      </td>

                      <td className="px-6 py-4 text-gray-400">
                        {movie.genre?.join(", ")}
                      </td>

                      <td className="px-6 py-4 text-yellow-500">
                        ⭐ {movie.rating}
                      </td>

                      <td className="px-6 py-4">
                        {movie.featured ? (
                          <span className="text-green-500">
                            Yes
                          </span>
                        ) : (
                          <span className="text-gray-500">
                            No
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() =>
                              openEditModal(movie)
                            }
                            className="p-2 text-blue-400 hover:bg-blue-400/10 rounded-lg"
                            title="Edit Movie"
                          >
                            <Edit size={18} />
                          </button>

                          <button
                            onClick={() =>
                              handleDelete(movie._id)
                            }
                            className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg"
                            title="Delete Movie"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Add/Edit Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-[#16161D] border border-gray-800 rounded-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">

              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-800">
                <h2 className="text-2xl font-bold">
                  {editingMovie
                    ? "Edit Movie"
                    : "Add New Movie"}
                </h2>

                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                className="p-6 space-y-5"
              >
                {error && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Movie Title *
                    </label>

                    <input
                      name="title"
                      value={form.title}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Release Year *
                    </label>

                    <input
                      name="releaseYear"
                      type="number"
                      value={form.releaseYear}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Duration *
                    </label>

                    <input
                      name="duration"
                      placeholder="2h 30m"
                      value={form.duration}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Rating *
                    </label>

                    <input
                      name="rating"
                      type="number"
                      min="0"
                      max="10"
                      step="0.1"
                      value={form.rating}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Language *
                    </label>

                    <input
                      name="language"
                      value={form.language}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Genres *
                    </label>

                    <input
                      name="genre"
                      placeholder="Action, Drama, Sci-Fi"
                      value={form.genre}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                    />
                  </div>

                 <div>
  <label className="block text-sm text-gray-400 mb-2">
    Poster URL *
  </label>

  <input
    name="poster"
    type="url"
    placeholder="https://example.com/poster.jpg"
    value={form.poster}
    onChange={handleChange}
    required
    className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
  />

  {/* Poster Preview */}
  {form.poster && (
    <div className="mt-4">
      <p className="text-gray-400 text-sm mb-2">
        Poster Preview
      </p>

      <img
        key={form.poster}
        src={form.poster}
        alt="Movie Poster Preview"
        onError={(e) => {
          e.target.style.display = "none";
        }}
        onLoad={(e) => {
          e.target.style.display = "block";
        }}
        className="w-40 h-60 object-cover rounded-lg border border-gray-700"
      />
    </div>
  )}
</div>

                 <div>
  <label className="block text-sm text-gray-400 mb-2">
    Banner URL
  </label>

  <input
    name="banner"
    type="url"
    placeholder="https://example.com/banner.jpg"
    value={form.banner}
    onChange={handleChange}
    className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
  />

  {/* Banner Preview */}
  {form.banner && (
    <div className="mt-4">
      <p className="text-gray-400 text-sm mb-2">
        Banner Preview
      </p>

      <img
        key={form.banner}
        src={form.banner}
        alt="Movie Banner Preview"
        onError={(e) => {
          e.target.style.display = "none";
        }}
        onLoad={(e) => {
          e.target.style.display = "block";
        }}
        className="w-full h-40 object-cover rounded-lg border border-gray-700"
      />
    </div>
  )}
</div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Trailer URL
                    </label>

                    <input
                      name="trailerUrl"
                      type="url"
                      value={form.trailerUrl}
                      onChange={handleChange}
                      className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-400 mb-2">
                      Full Movie URL
                    </label>

                    <input
                      name="movieUrl"
                      type="url"
                      value={form.movieUrl}
                      onChange={handleChange}
                      className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-400 mb-2">
                      Cast
                    </label>

                    <input
                      name="cast"
                      placeholder="Actor 1, Actor 2, Actor 3"
                      value={form.cast}
                      onChange={handleChange}
                      className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-400 mb-2">
                      Description *
                    </label>

                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg p-3 outline-none focus:border-red-500 resize-none"
                    />
                  </div>

                </div>
                
                {/* Movie Preview */}
<div className="mt-8 border border-gray-700 rounded-xl p-5 bg-[#0B0B0F]">
  <h3 className="text-xl font-bold mb-4 text-red-500">
    Movie Preview
  </h3>

  <div className="flex flex-col md:flex-row gap-5">

    {/* Poster */}
    <div className="w-full md:w-48 flex-shrink-0">
      <img
        src={
          form.poster ||
          "https://placehold.co/300x450?text=Movie+Poster"
        }
        alt={form.title || "Movie Poster"}
        onError={(e) => {
          e.target.src =
            "https://placehold.co/300x450?text=Movie+Poster";
        }}
        className="w-full h-72 object-cover rounded-lg"
      />
    </div>

    {/* Movie Details */}
    <div className="flex-1">

      {/* Featured Badge */}
      {form.featured && (
        <span className="inline-block bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
          FEATURED
        </span>
      )}

      {/* Title */}
      <h2 className="text-2xl font-bold mb-2">
        {form.title || "Movie Title"}
      </h2>

      {/* Movie Information */}
      <div className="flex flex-wrap items-center gap-3 text-gray-400 text-sm mb-4">

        {form.releaseYear && (
          <span>{form.releaseYear}</span>
        )}

        {form.duration && (
          <span>{form.duration}</span>
        )}

        {form.language && (
          <span>{form.language}</span>
        )}

        {form.rating && (
          <span className="text-yellow-500">
            ⭐ {form.rating}/10
          </span>
        )}
      </div>

      {/* Genres */}
      <div className="flex flex-wrap gap-2 mb-4">
        {form.genre
          ? form.genre.split(",").map((genre, index) => (
              <span
                key={index}
                className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm"
              >
                {genre.trim()}
              </span>
            ))
          : (
              <span className="text-gray-500 text-sm">
                Movie genres
              </span>
            )}
      </div>

      {/* Description */}
      <p className="text-gray-400 text-sm leading-relaxed">
        {form.description ||
          "Movie description will appear here."}
      </p>

      {/* Cast */}
      {form.cast && (
        <div className="mt-4">
          <p className="text-gray-300 font-medium mb-1">
            Cast
          </p>

          <p className="text-gray-400 text-sm">
            {form.cast}
          </p>
        </div>
      )}

    </div>
  </div>
</div>

                {/* Featured Checkbox */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                    className="w-4 h-4 accent-red-600"
                  />

                  <span>Featured Movie</span>
                </label>

                {/* Form Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-800">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-5 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="px-5 py-3 bg-red-600 hover:bg-red-700 rounded-lg flex items-center gap-2 disabled:opacity-50"
                  >
                    {saving && (
                      <Loader2 size={18} className="animate-spin" />
                    )}

                    {editingMovie
                      ? "Update Movie"
                      : "Add Movie"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminMovies;
