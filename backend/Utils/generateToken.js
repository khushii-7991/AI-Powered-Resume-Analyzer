import jwt from 'jsonwebtoken';

function generateToken(userId) {

    return jwt.sign(
        {
            sub: userId.toString()
        },
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: process.env.JWT_EXPIRES_IN || '1h'
        }
    );

}

export default generateToken;