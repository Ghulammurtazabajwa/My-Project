import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";
import { LoadingFallback } from "../../router/LoadingFallback";

export default function UpdateProfile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        phone: user.phone || "",
        address: user.address || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const { username, phone, address } = formData;
    if (!username || !phone || !address) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      const updatedData = { username, phone, address };

      const res = await updateProfile(updatedData);
      toast.success(res.message || "Profile updated successfully!");
      navigate("/profile");
    } catch (err) {
      console.error("Update profile error:", err);
      toast.error(err?.response?.data?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <LoadingFallback />;

  return (
    <div className="main-container">
      <div className="form-card">
        <div className="form-header">
          <h2>Update Profile</h2>
          <p className="subtitle">Edit your account details below</p>
        </div>

        <form onSubmit={handleSubmit} className="form-main">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Updating…" : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}
