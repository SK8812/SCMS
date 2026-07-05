const jwt = require("jsonwebtoken");

// ======================================
// Protect Route (Verify JWT)
// ======================================
const protect = (req, res, next) => {

    try {

        let token = req.headers.authorization;

        // Check Authorization Header
        if (!token || !token.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided."
            });
        }

        // Remove Bearer
        token = token.split(" ")[1];

        // Verify Token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Store User Data
        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid or Expired Token"
        });

    }

};

// ======================================
// Admin Middleware
// ======================================
const isAdmin = (req, res, next) => {

    if (!req.user) {

        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        });

    }

    if (req.user.role !== "admin") {

        return res.status(403).json({
            success: false,
            message: "Admin Access Only"
        });

    }

    next();

};

// ======================================
// User Middleware
// ======================================
const isUser = (req, res, next) => {

    if (!req.user) {

        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        });

    }

    if (req.user.role !== "user") {

        return res.status(403).json({
            success: false,
            message: "User Access Only"
        });

    }

    next();

};

// ======================================
// Export Middleware
// ======================================
module.exports = {
    protect,
    adminOnly: isAdmin,
    isAdmin,
    isUser
};