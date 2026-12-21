import Admin from "../models/Admin.js";
import Doctor from "../models/Doctor.js";
import generateToken from "../utils/generateToken.js";

// Shared email/password login for admin & doctor accounts.
const login = (Model, role) => async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password are required" });

    const account = await Model.findOne({ email: email.toLowerCase() }).select("+password");
    if (!account || !(await account.matchPassword(password)))
      return res.status(401).json({ message: "Invalid email or password" });

    res.json({ token: generateToken(account._id, role), role, name: account.name });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const adminLogin = login(Admin, "admin");
export const doctorLogin = login(Doctor, "doctor");

// The first admin can register freely; after that only an admin may add admins.
export const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: "Name, email and password are required" });

    if ((await Admin.estimatedDocumentCount()) > 0 && req.role !== "admin")
      return res.status(403).json({ message: "Only an admin can create admins" });

    if (await Admin.exists({ email: email.toLowerCase() }))
      return res.status(400).json({ message: "Admin already exists" });

    const admin = await Admin.create({ name, email, password });
    res.status(201).json({ _id: admin._id, name: admin.name, email: admin.email });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
