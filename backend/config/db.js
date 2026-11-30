import mongoose from 'mongoose';

async function connectDB() {

    const uri = process.env.MONGO_URI;

    if (!uri) {
        throw new Error('MONGO_URI is missing');
    }

    await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 10000
    });

    console.log('MongoDB connected successfully');
    console.log('Database:', mongoose.connection.name);
}

export default connectDB;