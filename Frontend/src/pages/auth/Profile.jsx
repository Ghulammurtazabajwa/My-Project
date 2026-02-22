import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const { user, deleteProfile } = useAuth(); // include deleteProfile from context
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (
      !window.confirm(
        "Are you sure you want to delete your profile? This action cannot be undo."
      )
    )
      return;

    setLoading(true);
    try {
      await deleteProfile(user._id);
      navigate("/register"); // redirect after deletion
    } catch (err) {
      console.error("Delete profile error:", err);
      alert(err?.response?.data?.message || "Failed to delete profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="main-container">
      <div className="form-card">
        <div className="form-header">
          <h2>Welcome, {user.username}</h2>
        </div>
        <div className="form-main">
          <div className="profile-avatar-container">
            <p className="p-data">
              <strong>Profile Picture:</strong>
              <img
                src={user.avatar || "/vite.svg"}
                alt="Profile Avatar"
                className="profile-avatar"
              />
            </p>
          </div>
          <p className="p-data">
            <strong>Id:</strong> {user._id}
          </p>
          <p className="p-data">
            <strong>Google Id:</strong> {user.googleId || "N/A"}
          </p>
          <p className="p-data">
            <strong>Email:</strong> {user.email}
          </p>
          <p className="p-data">
            <strong>Phone:</strong> {user.phone}
          </p>
          <p className="p-data">
            <strong>Address:</strong> {user.address}
          </p>
          <p className="p-data">
            <strong>Role:</strong> {user.role}
          </p>
          <p className="p-data">
            <strong>Created At:</strong>{" "}
            {new Date(user.createdAt).toLocaleString()}
          </p>
          <p className="p-data">
            <strong>Updated At:</strong>{" "}
            {new Date(user.updatedAt).toLocaleString()}
          </p>
        </div>

        <div className="form-footer">
          <button
            className="submit-btn p-btn"
            onClick={() => navigate("/update-profile")}
            disabled={loading}
          >
            Update Profile
          </button>
          <button
            className="submit-btn p-btn"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting…" : "Delete Profile"}
          </button>
          <button
            className="submit-btn p-btn"
            onClick={() => navigate("/logout")}
          >
            Logout
          </button>
        </div>
      </div>
    </section>
  );
}
