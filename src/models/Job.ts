import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IJob extends Document {
    title: string;
    description: string;
    companyId: mongoose.Types.ObjectId;
    recruiterId: mongoose.Types.ObjectId;
    skills: string[];
    salary: {
        min: number;
        max: number;
        currency: string;
    };
    location: string;
    coordinates?: {
        type: string;
        coordinates: number[];
    };
    type: 'full-time' | 'part-time' | 'contract' | 'internship' | 'remote' | 'hybrid' | 'onsite';
    experienceLevel: 'entry' | 'mid' | 'senior' | 'expert';
    deadline: Date;
    status: 'active' | 'closed' | 'draft';
    applicantsCount: number;
    createdAt: Date;
    updatedAt: Date;
}

const JobSchema: Schema<IJob> = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    skills: [{ type: String, required: true }],
    salary: {
        min: { type: Number },
        max: { type: Number },
        currency: { type: String, default: 'USD' }
    },
    location: { type: String, required: true },
    coordinates: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point',
            required: true
        },
        coordinates: {
            type: [Number],
            default: [0, 0],
            required: true
        }
    },
    type: { type: String, enum: ['full-time', 'part-time', 'contract', 'internship', 'remote', 'hybrid', 'onsite'], required: true },
    experienceLevel: { type: String, enum: ['entry', 'mid', 'senior', 'expert'], required: true },
    deadline: { type: Date, required: true },
    status: { type: String, enum: ['active', 'closed', 'draft'], default: 'active' },
    applicantsCount: { type: Number, default: 0 }
}, { timestamps: true });

JobSchema.index({ coordinates: '2dsphere' });

export const Job: Model<IJob> = mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);
