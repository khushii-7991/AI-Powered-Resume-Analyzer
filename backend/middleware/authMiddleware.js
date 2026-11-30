
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export async function protect(req, res, next) {

    const authHeader = req.headers.authorization;

let token;

if (authHeader) {

    const parts = authHeader.trim().split(/\s+/);

    if (
        parts.length !== 2 ||
        parts[0].toLowerCase() !== 'bearer' ||
        !parts[1]
    ) {
        return res.status(401).json({
            success: false,
            message: 'Invalid authorization header'
        });
    }

    token = parts[1];

} else {

    token = req.cookies?.token;
}

if (!token) {
    return res.status(401).json({
        success: false,
        message: 'Authentication token is required'
    });
}

    // 3. Verify JWT
    let decoded;

    try {

        decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ['HS256']
            }
        );

    } catch (error) {

        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token expired. Please login again'
            });
        }

        if (
            error.name === 'JsonWebTokenError' ||
            error.name === 'NotBeforeError'
        ) {
            return res.status(401).json({
                success: false,
                message: 'Invalid authentication token'
            });
        }

        return next(error);
    }

    // 4. Validate token payload
    if (
        !decoded ||
        typeof decoded.sub !== 'string' ||
        !/^[a-fA-F0-9]{24}$/.test(decoded.sub) ||
        !Number.isFinite(decoded.exp)
    ) {
        return res.status(401).json({
            success: false,
            message: 'Invalid token payload'
        });
    }

    // 5. Retrieve authenticated user
    try {

        const user = await User.findById(decoded.sub);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'User no longer exists'
            });
        }

        // 6. Attach user to request
        req.user = user;

        // 7. Continue to controller
        next();

    } catch (error) {
        next(error);
    }
}
