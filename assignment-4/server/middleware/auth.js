const jwt = require("jsonwebtoken");

// Custom middleware ---- only allows requests that carry a valid token
module.exports = (req, res, next) => {
  const [type, token] = (req.headers.authorization || "").split(" ");
  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "Please log in first" });
  }
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).userId;
    next();
  } catch {
    res.status(401).json({ message: "Session expired, please log in again" });
  }
};
