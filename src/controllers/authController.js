import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
function signToken(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}
export async function signup(req, res) {
  try {
    const { email, password, name } = req.body;
    if (!email || !password || !name)
      return res.status(400).send("name, email, password are required");
    const existing = await User.findOne({ email });
    if (existing) return res.status(409).send("Email already in use");
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ email, name, passwordHash });
    const token = signToken(user._id.toString());
    return res.status(201).json({ user: user.toPublic(), token });
  } catch (e) {
    console.error(e);
    return res.status(500).send("Server error");
  }
}
export async function signin(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).send("email and password are required");
    const user = await User.findOne({ email });
    if (!user) return res.status(401).send("Invalid credentials");
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).send("Invalid credentials");
    const token = signToken(user._id.toString());
    return res.json({ user: user.toPublic(), token });
  } catch (e) {
    console.error(e);
    return res.status(500).send("Server error");
  }
}
export async function profile(req, res) {
  return res.json(req.user.toPublic());
}
