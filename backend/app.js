import cookieParser from 'cookie-parser';
import authRoutes from './routes/authRoutes.js';

import resumeRoutes from './routes/resumeRoutes.js';

import { csrfProtection } from './middleware/csrfProtection.js';

import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';

import express from 'express';
import cors from 'cors';

import healthRoutes from './routes/healthRoutes.js';

const app = express();

// CORS middleware
app.use(cors({
    origin: process.env.CLIENT_ORIGIN,
    credentials: true
}));

// Logger middleware
app.use((req, res, next) => {
    console.log(req.method, req.path);
    next();
});

// JSON parsing middleware
app.use(express.json());

app.use(cookieParser());

app.use(csrfProtection);

// Root route
app.get('/', (req, res) => {
    res.send('Resume Analyzer Backend is running');
});

// Health API routes
app.use('/api/health', healthRoutes);

app.use('/api/auth', authRoutes);

app.use('/api/resume', resumeRoutes);

app.use(notFound);

app.use(errorHandler);

export default app;