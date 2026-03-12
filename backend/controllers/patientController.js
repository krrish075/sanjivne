import User from "../models/User.js";

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Failed to load profile" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = req.body.name || user.name;
    user.dob = req.body.dob || user.dob;
    user.phone = req.body.phone || user.phone;
    user.gender = req.body.gender || user.gender;
    user.medicalHistory = req.body.medicalHistory || user.medicalHistory;

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      dob: updatedUser.dob,
      phone: updatedUser.phone,
      gender: updatedUser.gender,
      medicalHistory: updatedUser.medicalHistory
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to update profile" });
  }
};
