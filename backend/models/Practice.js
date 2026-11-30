import mongoose from 'mongoose';

const practiceSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    skill: {
        type: String,
        required: true,
        trim: true
    }

}, {
    timestamps: true
});

const Practice = mongoose.model(
    'Practice',
    practiceSchema
);

export default Practice;