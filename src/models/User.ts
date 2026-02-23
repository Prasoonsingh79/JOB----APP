import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    password?: string;
    role: 'jobseeker' | 'recruiter' | 'admin';
    image?: string;
    provider?: string;
    // Job Seeker specific
    skills?: string[];
    education?: {
        degree: string;
        institution: string;
        year: string;
    }[];
    experience?: {
        title: string;
        company: string;
        duration: string;
        description: string;
    }[];
    resumeUrl?: string;
    location?: string;
    phoneNumber?: string;
    portfolioLinks?: {
        name: string;
        url: string;
    }[];
    // Profile Analytics
    profileViews?: number;
    viewedBy?: {
        companyId: mongoose.Types.ObjectId;
        viewedAt: Date;
    }[];
    // Recruiter specific
    companyId?: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema<IUser> = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // Optional for OAuth users
    role: { type: String, enum: ['jobseeker', 'recruiter', 'admin'], default: 'jobseeker' },
    image: { type: String },
    provider: { type: String, default: 'credentials' },

    // Job Seeker Fields
    skills: [{ type: String }],
    education: [{
        degree: String,
        institution: String,
        year: String
    }],
    experience: [{
        title: String,
        company: String,
        duration: String,
        description: String
    }],
    resumeUrl: { type: String },
    location: { type: String },
    phoneNumber: { type: String },
    portfolioLinks: [{
        name: String,
        url: String
    }],

    // Profile Analytics
    profileViews: { type: Number, default: 0 },
    viewedBy: [{
        companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
        viewedAt: { type: Date, default: Date.now }
    }],

    // Recruiter Fields
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
}, { timestamps: true });

export const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
