import 'dotenv/config';

import app from './app.js';
import connectDB from './config/db.js';
import User from './models/User.js';

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {

    try {
        if (
    !process.env.JWT_SECRET ||
    process.env.JWT_SECRET.length < 32
) {
    throw new Error('A strong JWT_SECRET is required');
}

        await connectDB();

        await User.init();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {

        console.error('Server startup failed:', error.name);
        process.exit(1);

    }
}

startServer();