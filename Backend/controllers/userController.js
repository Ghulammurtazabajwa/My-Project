import User from "../model/User.js";

// Get User Profile
export const getProfileController = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { _id, username, email, phone, address, role, createdAt, updatedAt } =
      req.user;

    res.status(200).json({
      user: {
        _id,
        username,
        email,
        phone,
        address,
        role,
        createdAt,
        updatedAt,
      },
    });
  } catch (error) {
    console.error("getProfile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Update User Profile
export const updateProfileController = async (req, res) => {
  try {
    const { username, phone, address } = req.body;

    if (!username && !phone && !address) {
      return res.status(400).json({ message: "No fields to update" });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { username, phone, address },
      { new: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error("updateProfile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete User Profile
export const deleteProfileController = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("deleteProfile error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
