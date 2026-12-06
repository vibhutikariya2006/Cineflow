
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Film,
  Users,
  Star,
  TrendingUp,
  BarChart3,
  Calendar,
  Loader2,
  UserCheck,
  UserPlus,
  Clock,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { useAuth } from "../../context/AuthContext";

function Admin() {
  const { token } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardStats = async () => {
      try {
        const response = await axios.get("/api/dashboard/stats", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setStats(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load dashboard statistics"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardStats();
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center text-white">
        <Loader2 className="animate-spin mr-2" size={30} />
        Loading Dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#0B0B0F] pt-28 px-6 text-red-500">
        <h1 className="text-2xl font-bold">Dashboard Error</h1>
        <p className="mt-3">{error}</p>
      </div>
    );
  }

  const dashboardData = stats?.stats || {};
  const genreData = stats?.genreStats || [];
  const yearData = stats?.yearStats || [];
  const recentMovies = stats?.recentMovies || [];
  const recentUsers = stats?.recentUsers || [];

  const cards = [
    {
      title: "Total Movies",
      value: dashboardData.totalMovies || 0,
      icon: Film,
      color: "text-red-500",
    },
    {
      title: "Total Users",
      value: dashboardData.totalUsers || 0,
      icon: Users,
      color: "text-blue-500",
    },
    {
      title: "Average Rating",
      value: Number(dashboardData.averageRating || 0).toFixed(1),
      icon: Star,
      color: "text-yellow-500",
    },
    {
      title: "Featured Movies",
      value: dashboardData.featuredMovies || 0,
      icon: TrendingUp,
      color: "text-green-500",
    },
    {
      title: "Active Users",
      value: dashboardData.activeUsers || 0,
      icon: UserCheck,
      color: "text-emerald-500",
    },
    {
      title: "New Registrations",
      value: dashboardData.newUsers || 0,
      icon: UserPlus,
      color: "text-purple-500",
    },
  ];

  const chartColors = [
    "#E50914",
    "#3B82F6",
    "#22C55E",
    "#F59E0B",
    "#8B5CF6",
    "#EC4899",
    "#06B6D4",
  ];

  const formatDate = (date) => {
    if (!date) return "Never";

    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white pt-28 px-6 pb-12">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold">
            Admin Dashboard
          </h1>

          <p className="text-gray-400 mt-2">
            Welcome to Cineflow administration panel.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <div
                key={index}
                className="bg-[#16161D] border border-gray-800 rounded-xl p-6 hover:border-red-500/40 transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <p className="text-gray-400">{card.title}</p>
                  <Icon className={card.color} size={24} />
                </div>

                <h2 className="text-3xl font-bold">
                  {card.value}
                </h2>
              </div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">

          {/* Genre Chart */}
          <div className="bg-[#16161D] border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <BarChart3 size={20} className="text-red-500" />
              Movies by Genre
            </h2>

            {genreData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={genreData}
                    dataKey="count"
                    nameKey="_id"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label
                  >
                    {genreData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={chartColors[index % chartColors.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-20">
                No genre data available
              </p>
            )}
          </div>

          {/* Year Chart */}
          <div className="bg-[#16161D] border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Calendar size={20} className="text-red-500" />
              Movies by Release Year
            </h2>

            {yearData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={yearData}>
                  <XAxis dataKey="_id" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip />
                  <Bar
                    dataKey="count"
                    fill="#E50914"
                    radius={[5, 5, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-20">
                No release year data available
              </p>
            )}
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-[#16161D] border border-gray-800 rounded-xl p-6 mb-10">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Users size={20} className="text-blue-500" />
            Recent User Registrations
          </h2>

          {recentUsers.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-800 text-gray-400">
                    <th className="py-4">User</th>
                    <th className="py-4">Email</th>
                    <th className="py-4">Registered</th>
                    <th className="py-4">Last Login</th>
                  </tr>
                </thead>

                <tbody>
                  {recentUsers.map((user) => (
                    <tr
                      key={user._id}
                      className="border-b border-gray-800 hover:bg-white/5 transition"
                    >
                      <td className="py-4 font-medium">
                        {user.name}
                      </td>

                      <td className="py-4 text-gray-400">
                        {user.email}
                      </td>

                      <td className="py-4 text-gray-400">
                        {formatDate(user.createdAt)}
                      </td>

                      <td className="py-4 text-gray-400">
                        <span className="flex items-center gap-2">
                          <Clock size={15} />
                          {formatDate(user.lastLoginAt)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500">
              No registered users available.
            </p>
          )}
        </div>

        {/* Recent Movies */}
        <div className="bg-[#16161D] border border-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-6">
            Recently Added Movies
          </h2>

          {recentMovies.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-800 text-gray-400">
                    <th className="py-4">Movie</th>
                    <th className="py-4">Year</th>
                    <th className="py-4">Rating</th>
                    <th className="py-4">Genre</th>
                  </tr>
                </thead>

                <tbody>
                  {recentMovies.map((movie) => (
                    <tr
                      key={movie._id}
                      className="border-b border-gray-800 hover:bg-white/5 transition"
                    >
                      <td className="py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={movie.poster}
                            alt={movie.title}
                            className="w-12 h-16 object-cover rounded"
                          />

                          <span className="font-medium">
                            {movie.title}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 text-gray-400">
                        {movie.releaseYear}
                      </td>

                      <td className="py-4">
                        <span className="flex items-center gap-1 text-yellow-500">
                          <Star size={15} fill="currentColor" />
                          {movie.rating}
                        </span>
                      </td>

                      <td className="py-4 text-gray-400">
                        {movie.genre?.join(", ") || "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500">
              No movies have been added yet.
            </p>
          )}
        </div>

      </div>
    </div>
  );
}

export default Admin;
