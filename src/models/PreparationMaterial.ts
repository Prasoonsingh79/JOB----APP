import mongoose from 'mongoose';

const PreparationMaterialSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
        enum: ['Technical', 'Behavioral', 'Resume', 'Coding', 'System Design', 'HR', 'Aptitude', 'General'],
    },
    type: {
        type: String,
        required: true,
        enum: ['video', 'article', 'pdf', 'course', 'practice'],
    },
    url: {
        type: String,
        required: true,
    },
    thumbnail: {
        type: String,
    },
    duration: {
        type: String, // e.g., "15 mins", "2 hours"
    },
    difficulty: {
        type: String,
        enum: ['Beginner', 'Intermediate', 'Advanced'],
        default: 'Beginner',
    },
    tags: [{
        type: String,
    }],
    author: {
        type: String,
    },
    views: {
        type: Number,
        default: 0,
    },
    likes: {
        type: Number,
        default: 0,
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
}, {
    timestamps: true,
});

export default mongoose.models.PreparationMaterial || mongoose.model('PreparationMaterial', PreparationMaterialSchema);
