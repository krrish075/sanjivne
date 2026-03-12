import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || "default_secret", {
    expiresIn: "30d"
  });
};

export const register = async (req, res) => {
  try {
    const { role, password, email, ...rest } = req.body;
    
    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists" });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      email,
      password: hashedPassword,
      role,
      ...rest
    });

    if (role === "Doctor") {
      await Doctor.create({
        userId: user._id,
        email: user.email,
        name: user.name,
        specialization: req.body.specialization,
        experience: req.body.experience,
        hospital: req.body.hospital,
        licenseNumber: req.body.licenseNumber
      });
    }

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      let extraData = {};
      if (user.role === "Doctor") {
        const doctor = await Doctor.findOne({ userId: user._id });
        extraData = { doctorId: doctor._id };
      }

      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        ...extraData,
        token: generateToken(user._id, user.role)
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    let extraData = {};
    if (user.role === "Doctor") {
      const doctor = await Doctor.findOne({ userId: user._id });
      if (doctor) {
        extraData = { doctorId: doctor._id };
      }
    }

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      ...extraData
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
