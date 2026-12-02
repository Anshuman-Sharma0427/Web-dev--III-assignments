
const jwt = require("jsonwebtoken");

const isAuthenticated = (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                message: "Authentication required. Please login."
            });
        }

        const decoded = jwt.verify(token, process.env.SECRET_KEY);

        req.user = decoded.userId;
        req.role = decoded.role;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};

module.exports = { isAuthenticated };
