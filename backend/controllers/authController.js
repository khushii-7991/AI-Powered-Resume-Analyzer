import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import generateToken from '../Utils/generateToken.js';
import jwt from 'jsonwebtoken';
import { cookieOptions } from '../Utils/cookieOptions.js';

export async function registerUser(req, res, next) {

    try {

        const { name, email, password } = req.body ?? {};

        // Validate input types
        if (
            typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string'
        ) {
            return res.status(400).json({
                success: false,
                message: 'Name, email and password are required'
            });
        }

        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();

        // Validate name
        if (!cleanName || cleanName.length > 100) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid name'
            });
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            !emailRegex.test(cleanEmail) ||
            cleanEmail.length > 254
        ) {
            return res.status(400).json({
                success: false,
                message: 'Please enter a valid email address'
            });
        }

        // Validate password
        if (password.length < 8 || bcrypt.truncates(password)) {
            return res.status(400).json({
                success: false,
                message: 'Password must have at least 8 characters and at most 72 bytes'
            });
        }

        // Check existing user
        const existingUser = await User.findOne({
            email: cleanEmail
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Email is already registered'
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Save user in MongoDB
        const user = await User.create({
            name: cleanName,
            email: cleanEmail,
            password: hashedPassword
        });

        // Return safe user information
        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Email is already registered'
            });
        }

        next(error);
    }
}

export async function loginUser(req, res, next) {
    try {

        // Section 1: Receive and validate credentials

        const { email, password } = req.body ?? {};

        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password ||
            bcrypt.truncates(password)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Valid email and password are required'
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        // Section 2: Find the registered user (NEW)

        const user = await User.findOne({
            email: cleanEmail
        }).select('+password');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Section 3 will be added here
        const isPasswordCorrect = await bcrypt.compare(
    password,
    user.password
);

if (!isPasswordCorrect) {
    return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
    });
}

const token = generateToken(user._id);

const { exp } = jwt.decode(token);

res.cookie('token', token, {
    ...cookieOptions,
    expires: new Date(exp * 1000)
});

return res.status(200).json({
    success: true,
    message: 'Login successful',
    data: {
        id: user._id,
        name: user.name,
        email: user.email
    }
});

    } catch (error) {
        next(error);
    }
}

export function getMe(req, res) {

    return res.status(200).json({
        success: true,
        data: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email
        }
    });

}

export function logoutUser(req, res) {

    res.clearCookie('token', cookieOptions);

    return res.status(200).json({
        success: true,
        message: 'Logout successful'
    });
}