import { User } from "../Models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.json({ message: "User already exists", success: false });
    }
    if (!user) {
      const hasPass = await bcrypt.hash(password, 10);
      let newUser = await User.create({ name, email, password: hasPass });
      return res.json({
        message: "User created successfully",
        success: true,
        newUser,
      });
    }
  } catch (error) {
    return res.json({ message: error.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.json({ message: "User does not exists", success: false });
    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass)
      return res.json({ message: "Invalid credentials", success: false });

    const token = jwt.sign({ userId: user._id }, "@#$%^%^&", {
      expiresIn: "365d",
    });

    return res.json({ message: `Welcome ${user.name}`,token, success: true});
  } catch (error) {
    return res.json({ message: error.message, success: false });
  }
};

// all users
export const users = async (req, res) => {
  try {
    let users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.json(error.message);
  }
};

// get profile
export const profile = async(req,res)=>{
  res.json({user:req.user})
}