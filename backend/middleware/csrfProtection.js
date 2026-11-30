export function csrfProtection(req, res, next) {

    const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

    if (safeMethods.includes(req.method)) {
        return next();
    }

    const origin = req.get('Origin');

    if (origin && origin !== process.env.CLIENT_ORIGIN) {
        return res.status(403).json({
            success: false,
            message: 'Request origin is not allowed'
        });
    }

    if (req.get('X-CSRF-Protection') !== '1') {
        return res.status(403).json({
            success: false,
            message: 'CSRF protection header is required'
        });
    }

    next();
}