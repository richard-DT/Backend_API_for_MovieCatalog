const jwt = require("jsonwebtoken");
require("dotenv").config();

module.exports.createAccessToken = (user) => {
  const payload = {
    id: user._id.toString(),
    email: user.email,
    isAdmin: !!user.isAdmin
  };

  return jwt.sign(payload, process.env.JWT_SECRET);
};

module.exports.verify = (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ auth: "Failed. No Token" });
  }

  if (token.startsWith("Bearer ")) token = token.slice(7);

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ auth: "Failed", message: err.message });
    }
    req.user = decoded;
    next();
  });
};

module.exports.verifyAdmin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    return res.status(403).json({ auth: "Failed", message: "Action Forbidden" });
  }
};

module.exports.isLoggedIn = (req, res, next) => {
  if (req.user) next();
  else res.sendStatus(401);
};

module.exports.errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: {
      message: err.message || "Internal Server Error",
      errorCode: err.code || "SERVER_ERROR",
      details: err.details || null
    }
  });
};
