
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Users,
  Search,
  Trash2,
  ShieldCheck,
  User,
  Loader2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function AdminUsers() {
  const { token, user } = useAuth();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get("/api/admin/users", {
        headers,
      });

      setUsers(response.data.users || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [token]);

  // Change user role
  const handleRoleChange = async (userId, role) => {
    try {
      setUpdatingId(userId);

      await axios.patch(
        `/api/admin/users/${userId}/role`,
        { role },
        { headers }
      );

      setUsers((prev) =>
        prev.map((item) =>
          item._id === userId ? { ...item, role } : item
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to update role."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete user
  const handleDelete = async (userId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(`/api/admin/users/${userId}`, {
        headers,
      });

      setUsers((prev) =>
        prev.filter((item) => item._id !== userId)
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to delete user."
      );
    }
  };

  // Search users
  const filteredUsers = users.filter((item) => {
    const value = search.toLowerCase();

    return (
      item.name?.toLowerCase().includes(value) ||
      item.email?.toLowerCase().includes(value)
    );
  });

  const totalAdmins = users.filter(
    (item) => item.role === "admin"
  ).length;

  const totalRegularUsers = users.filter(
    (item) => item.role === "user"
  ).length;

  return (
    <div className="min-h-screen bg-[#0B0B0F] text-white pt-28 px-6 pb-12">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold">
            User Management
          </h1>

          <p className="text-gray-400 mt-2">
            Manage Cineflow registered users and their roles.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

          <div className="bg-[#16161D] border border-gray-800 rounded-xl p-5">
            <Users className="text-blue-500 mb-3" size={25} />
            <p className="text-gray-400">Total Users</p>
            <h2 className="text-3xl font-bold mt-1">
              {users.length}
            </h2>
          </div>

          <div className="bg-[#16161D] border border-gray-800 rounded-xl p-5">
            <ShieldCheck className="text-red-500 mb-3" size={25} />
            <p className="text-gray-400">Administrators</p>
            <h2 className="text-3xl font-bold mt-1">
              {totalAdmins}
            </h2>
          </div>

          <div className="bg-[#16161D] border border-gray-800 rounded-xl p-5">
            <User className="text-green-500 mb-3" size={25} />
            <p className="text-gray-400">Regular Users</p>
            <h2 className="text-3xl font-bold mt-1">
              {totalRegularUsers}
            </h2>
          </div>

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
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#0B0B0F] border border-gray-700 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-red-500"
            />
          </div>
        </div>

        {/* User Table */}
        <div className="bg-[#16161D] border border-gray-800 rounded-xl overflow-hidden">

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2
                size={30}
                className="animate-spin text-red-500"
              />
            </div>
          ) : error ? (
            <div className="text-red-400 text-center py-16">
              {error}
              <button
                onClick={fetchUsers}
                className="block mx-auto mt-3 text-white underline"
              >
                Try again
              </button>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="text-gray-400 text-center py-20">
              No users found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">

                <thead className="bg-[#1D1D25] text-gray-400">
                  <tr>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Email</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Joined</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((item) => {
                    const isCurrentUser =
                      item._id === user?._id;

                    return (
                      <tr
                        key={item._id}
                        className="border-t border-gray-800 hover:bg-white/5"
                      >
                        <td className="px-6 py-4 font-medium">
                          {item.name}
                          {isCurrentUser && (
                            <span className="text-xs text-green-500 ml-2">
                              (You)
                            </span>
                          )}
                        </td>

                        <td className="px-6 py-4 text-gray-400">
                          {item.email}
                        </td>

                        <td className="px-6 py-4">
                          <select
                            value={item.role}
                            disabled={isCurrentUser || updatingId === item._id}
                            onChange={(e) =>
                              handleRoleChange(
                                item._id,
                                e.target.value
                              )
                            }
                            className="bg-[#0B0B0F] border border-gray-700 rounded-lg px-3 py-2 disabled:opacity-50"
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>

                        <td className="px-6 py-4 text-gray-400">
                          {item.createdAt
                            ? new Date(item.createdAt).toLocaleDateString()
                            : "N/A"}
                        </td>

                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleDelete(item._id)}
                            disabled={isCurrentUser}
                            title={
                              isCurrentUser
                                ? "You cannot delete your own account"
                                : "Delete User"
                            }
                            className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg disabled:opacity-30 disabled:cursor-not-allowed"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default AdminUsers;
