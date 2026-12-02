const authorizeRole = (...allowedRoles) => {
    return (req, res, next) => {

        if (!req.role || !allowedRoles.includes(req.role)) {
            return res.status(403).json({
                message: "Access denied. You do not have permission."
            });
        }

        next();
    };
};

module.exports = { authorizeRole };
