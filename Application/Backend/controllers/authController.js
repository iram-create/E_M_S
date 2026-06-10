const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Signup Setup (Pehli dafa system admin create karne ke liye)
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({ name, email, password: hashedPassword, role });
    await newUser.save();
    res.status(201).json({ msg: "User Registered Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login Validation Engine
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ error: "Invalid Email or Password" });

    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass)
      return res.status(400).json({ error: "Invalid Email or Password" });

    // Generate Secure JWT Token
    const token = jwt.sign(
      { _id: user._id, role: user.role },
      "EMS_SUPER_SECRET_KEY_2026",
      { expiresIn: "1d" },
    );
    res.json({
      token,
      user: { name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
