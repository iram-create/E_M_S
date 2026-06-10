const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  if (!token)
    return res.status(401).json({ error: "Access Denied. No token provided." });

  try {
    const verified = jwt.verify(token, "EMS_SUPER_SECRET_KEY_2026");
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ error: "Invalid or expired token." });
  }
};
