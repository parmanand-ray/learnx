import User from "../model/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import getToken from "./token.js";
const isProduction = process.env.NODE_ENV === "production";
export const signUp = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    let existUser = await User.findOne({ email });

    if (existUser)
      return res.status(400).json({ message: "User Already Exits" });
    if (!validator.isEmail(email))
      return res.status(400).json({ message: "Enter valid Email address" });
    if (password.length < 8)
      return res.status(400).json({ message: "Enter a storng password" });

    const hasPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hasPassword,
      role,
    });

    let token = await getToken(user);

    res.cookie("token", token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: `Hi ${user.name} you are registerd successfully`,
      user: { id: user._id, name: user.name, role: user.role },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: `server Error ${error}` });
  }
};

export const login = async (req, res) => {
  try {
    let { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Missing input feilds" });
    const userExists = await User.findOne({ email });
    if (!userExists)
      return res.status(400).json({ message: "Invalid Credentials" });

    const isPasswordMatch = await bcrypt.compare(password, userExists.password);

    if (!isPasswordMatch)
      return res.status(400).json({ message: "Invalid Credentials" });

    const token = getToken(userExists);
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({ message: "Login Succesfull" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: `Server Error ${error.message}` });
  }
};

export const logout = async (req, res) => {
  try {
    await res.clearCookie("token");
    return res.status(200).json({ message: "Logout Succesfull" });
  } catch (error) {
    res.status(500).json({ message: `Logout Error ${error.message}` });
  }
};
