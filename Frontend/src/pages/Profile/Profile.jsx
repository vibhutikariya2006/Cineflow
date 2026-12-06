
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  User,
  Mail,
  Shield,
  Calendar,
  Bookmark,
  Film,
  LogOut,
  Pencil,
  Save,
  X,
  LockKeyhole,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Profile() {
  const navigate = useNavigate();
  const { user, token, logout,updateUser } = useAuth();

  const [profile, setProfile] = useState(user || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [passwordData, setPasswordData] = useState({
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
});

const [passwordLoading, setPasswordLoading] = useState(false);
const [passwordMessage, setPasswordMessage] = useState("");
const [passwordError, setPasswordError] = useState("");

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get("/api/auth/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const profileData =
          response.data.user ||
          response.data.data ||
          response.data;

        setProfile(profileData);

        setFormData({
          name: profileData.name || "",
          email: profileData.email || "",
        });
      } catch (err) {
        console.error("Profile error:", err);
        setError(
          err.response?.data?.message ||
          "Unable to load profile information."
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchProfile();
    } else {
      setLoading(false);
      setError("Please log in to view your profile.");
    }
  }, [token]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Save profile changes
  const handleUpdateProfile = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setSaving(true);

      const response = await axios.put(
        "/api/auth/profile",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = response.data.user;

      setProfile((prev) => ({
        ...prev,
        ...updatedUser,
      }));
updateUser(updatedUser);
      setFormData({
        name: updatedUser.name,
        email: updatedUser.email,
      });

      setEditing(false);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setFormData({
      name: profile?.name || "",
      email: profile?.email || "",
    });

    setEditing(false);
    setError("");
    setSuccess("");
  };

  const handlePasswordChange = (e) => {
  setPasswordData({
    ...passwordData,
    [e.target.name]: e.target.value,
  });
};

const handleChangePassword = async (e) => {
  e.preventDefault();

  setPasswordMessage("");
  setPasswordError("");

  if (passwordData.newPassword.length < 6) {
    setPasswordError("New password must be at least 6 characters.");
    return;
  }

  if (passwordData.newPassword !== passwordData.confirmPassword) {
    setPasswordError("New passwords do not match.");
    return;
  }

  try {
    setPasswordLoading(true);

    const response = await axios.put(
      "/api/auth/change-password",
      {
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setPasswordMessage(
      response.data.message || "Password changed successfully!"
    );

    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  } catch (err) {
    setPasswordError(
      err.response?.data?.message || "Unable to change password."
    );
  } finally {
    setPasswordLoading(false);
  }
};

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cineflow-dark flex items-center justify-center text-white">
        Loading profile...
      </div>
    );
  }

  if (error && !profile) {
    return (
      <div className="min-h-screen bg-cineflow-dark flex flex-col items-center justify-center text-white">
        <p className="text-red-500 mb-5">{error}</p>
        <button
          onClick={() => navigate("/login")}
          className="bg-red-600 px-6 py-2 rounded-lg"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cineflow-dark text-white pt-28 px-6 pb-16">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold">My Profile</h1>
          <p className="text-gray-400 mt-2">
            Manage your Cineflow account
          </p>
        </div>

        {/* Messages */}
        {success && (
          <div className="mb-5 p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400">
            {success}
          </div>
        )}

        {error && (
          <div className="mb-5 p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">
            {error}
          </div>
        )}

        {/* Profile Card */}
        <div className="bg-cineflow-card border border-white/10 rounded-2xl p-8">

          {/* Avatar and Details */}
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-10">
            <div className="w-24 h-24 rounded-full bg-red-600/20 border border-red-600/40 flex items-center justify-center overflow-hidden">
              {profile?.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User size={45} className="text-red-500" />
              )}
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold">
                {profile?.name || "User"}
              </h2>

              <p className="text-gray-400 mt-1">
                {profile?.email}
              </p>

              <span className="inline-block mt-3 bg-red-600/20 text-red-400 px-4 py-1 rounded-full text-sm capitalize">
                {profile?.role || "user"}
              </span>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">

            <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
              <h3 className="text-xl font-semibold">
                Account Information
              </h3>

              {!editing && (
                <button
                  onClick={() => {
                    setEditing(true);
                    setSuccess("");
                    setError("");
                  }}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg transition"
                >
                  <Pencil size={17} />
                  Edit Profile
                </button>
              )}
            </div>

            {/* Edit Form */}
            {editing ? (
              <form
                onSubmit={handleUpdateProfile}
                className="space-y-5"
              >
                <div>
                  <label className="block text-gray-400 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    maxLength={60}
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-red-500"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-red-500"
                    placeholder="Enter your email"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 px-6 py-3 rounded-lg transition"
                  >
                    <Save size={18} />
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={saving}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-lg transition"
                  >
                    <X size={18} />
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div className="bg-black/20 rounded-xl p-5">
                  <div className="flex items-center gap-3 text-gray-400 mb-3">
                    <User size={19} />
                    Full Name
                  </div>
                  <p className="font-medium">
                    {profile?.name || "Not available"}
                  </p>
                </div>

                <div className="bg-black/20 rounded-xl p-5">
                  <div className="flex items-center gap-3 text-gray-400 mb-3">
                    <Mail size={19} />
                    Email Address
                  </div>
                  <p className="font-medium break-all">
                    {profile?.email || "Not available"}
                  </p>
                </div>

                <div className="bg-black/20 rounded-xl p-5">
                  <div className="flex items-center gap-3 text-gray-400 mb-3">
                    <Shield size={19} />
                    Account Role
                  </div>
                  <p className="font-medium capitalize">
                    {profile?.role || "User"}
                  </p>
                </div>

                <div className="bg-black/20 rounded-xl p-5">
                  <div className="flex items-center gap-3 text-gray-400 mb-3">
                    <Calendar size={19} />
                    Member Since
                  </div>
                  <p className="font-medium">
                    {profile?.createdAt
                      ? new Date(profile.createdAt).toLocaleDateString()
                      : "Not available"}
                  </p>
                </div>

              </div>
            )}
          </div>
        </div>

{/* Change Password */}
<div className="mt-8 bg-cineflow-card border border-white/10 rounded-2xl p-8">

  <div className="flex items-center gap-3 mb-6">
    <LockKeyhole className="text-red-500" size={25} />
    <h3 className="text-xl font-semibold">
      Change Password
    </h3>
  </div>

  {passwordMessage && (
    <p className="text-green-400 bg-green-500/10 p-3 rounded-lg mb-5">
      {passwordMessage}
    </p>
  )}

  {passwordError && (
    <p className="text-red-400 bg-red-500/10 p-3 rounded-lg mb-5">
      {passwordError}
    </p>
  )}

  <form onSubmit={handleChangePassword} className="space-y-5">

    <div>
      <label className="block text-gray-400 mb-2">
        Current Password
      </label>
      <input
        type="password"
        name="currentPassword"
        value={passwordData.currentPassword}
        onChange={handlePasswordChange}
        required
        autoComplete="current-password"
        className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-red-500"
        placeholder="Enter current password"
      />
    </div>

    <div>
      <label className="block text-gray-400 mb-2">
        New Password
      </label>
      <input
        type="password"
        name="newPassword"
        value={passwordData.newPassword}
        onChange={handlePasswordChange}
        required
        minLength={6}
        autoComplete="new-password"
        className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-red-500"
        placeholder="Enter new password"
      />
    </div>

    <div>
      <label className="block text-gray-400 mb-2">
        Confirm New Password
      </label>
      <input
        type="password"
        name="confirmPassword"
        value={passwordData.confirmPassword}
        onChange={handlePasswordChange}
        required
        minLength={6}
        autoComplete="new-password"
        className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-red-500"
        placeholder="Confirm new password"
      />
    </div>

    <button
      type="submit"
      disabled={passwordLoading}
      className="bg-red-600 hover:bg-red-700 disabled:opacity-50 px-6 py-3 rounded-lg transition"
    >
      {passwordLoading ? "Updating..." : "Update Password"}
    </button>

  </form>
</div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">
          <Link
            to="/watchlist"
            className="bg-cineflow-card border border-white/10 hover:border-red-600/50 rounded-2xl p-6 transition group"
          >
            <Bookmark size={30} className="text-red-500 mb-4" />
            <h3 className="text-xl font-semibold group-hover:text-red-500">
              My Watchlist
            </h3>
            <p className="text-gray-400 mt-2">
              View your saved movies
            </p>
          </Link>

          <Link
            to="/movies"
            className="bg-cineflow-card border border-white/10 hover:border-red-600/50 rounded-2xl p-6 transition group"
          >
            <Film size={30} className="text-red-500 mb-4" />
            <h3 className="text-xl font-semibold group-hover:text-red-500">
              Explore Movies
            </h3>
            <p className="text-gray-400 mt-2">
              Discover something new to watch
            </p>
          </Link>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="mt-8 flex items-center gap-2 text-red-400 hover:text-red-300 transition"
        >
          <LogOut size={20} />
          Logout from Cineflow
        </button>

      </div>
    </div>
  );
}

export default Profile;
