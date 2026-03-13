const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Authentication required' });
    }

    jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret', (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
};

const requireRole = (roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Access denied. Insufficient permissions.' });
        }
        next();
    };
};

const isSuperAdmin = requireRole(['SUPER_ADMIN']);
const isAdmin = requireRole(['SUPER_ADMIN', 'ADMIN']);
const isDirector = requireRole(['SUPER_ADMIN', 'ADMIN', 'DIRECTOR']);
const isManager = requireRole(['SUPER_ADMIN', 'ADMIN', 'DIRECTOR', 'MANAGER']);
const isManagerOrAbove = requireRole(['SUPER_ADMIN', 'ADMIN', 'DIRECTOR', 'MANAGER']);
const isEmployee = requireRole(['SUPER_ADMIN', 'ADMIN', 'DIRECTOR', 'MANAGER', 'EMPLOYEE']);

module.exports = {
    authenticateToken,
    requireRole,
    isSuperAdmin,
    isAdmin,
    isDirector,
    isManager,
    isManagerOrAbove,
    isEmployee
};
