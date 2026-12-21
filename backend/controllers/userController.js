import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

const PROFILE_FIELDS = ["fullName", "age", "gender", "phone", "address"];

const authResponse = (user) => ({
  _id: user._id,
  fullName: user.fullName,
  email: user.email,
  token: generateToken(user._id, "user"),
});

export const registerUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password)
      return res.status(400).json({ message: "Full name, email and password are required" });
    if (password.length < 6)
      return res.status(400).json({ message: "Password must be at least 6 characters" });

    if (await User.exists({ email: email.toLowerCase() }))
      return res.status(400).json({ message: "User already exists" });

    const extra = Object.fromEntries(PROFILE_FIELDS.map((f) => [f, req.body[f]]));
    const user = await User.create({ ...extra, fullName, email, password });
    res.status(201).json(authResponse(user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password are required" });

    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user || !(await user.matchPassword(password)))
      return res.status(400).json({ message: "Invalid credentials" });

    res.json(authResponse(user));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// req.user is loaded by the auth middleware (password excluded).
export const getUserProfile = (req, res) => res.json(req.user);

export const updateUserProfile = async (req, res) => {
  try {
    const user = req.user;
    for (const field of PROFILE_FIELDS) {
      if (req.body[field] !== undefined && req.body[field] !== "") user[field] = req.body[field];
    }
    await user.save();
    res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    res.status(500).json({ message: "Error updating profile", error: error.message });
  }
};
