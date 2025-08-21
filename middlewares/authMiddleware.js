import JWT from "jsonwebtoken"; // make sure jsonwebtoken is installed
import User from "../models/userModel.js"; // Adjust the path as necessary

export const requireSignIn = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authorization token required" });
    }

    const token = authHeader.split(" ")[1]; // ✅ Define the token correctly

    const decoded = JWT.verify(token, process.env.JWT_SECRET); // ✅ Verify token
    req.user = decoded; // Attach user info to req object
    next(); // Proceed to next middleware or controller
  } catch (error) {
    console.error("❌ Error in requireSigIn:", error);
    res.status(401).json({ message: "Invalid token" });
  }
};
// admin access middleware
export const isAdmin = async (req, res, next) => {
  try {
    if (!req.user || req.user.role !== 1) {
      return res.status(403).json({ message: "Access denied, admin only" });
    }
    next();
  } catch (error) {
    console.error("❌ Error in isAdmin:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

