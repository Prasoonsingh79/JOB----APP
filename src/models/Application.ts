import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IApplication extends Document {
    jobId: mongoose.Types.ObjectId;
    applicantId: mongoose.Types.ObjectId;
    resumeUrl: string;
    coverLetter?: string;
    status: 'applied' | 'under_review' | 'shortlisted' | 'rejected' | 'selected';
    appliedAt: Date;
    updatedAt: Date;
    notes?: string;
}

const ApplicationSchema: Schema<IApplication> = new Schema({
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    applicantId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    resumeUrl: { type: String, required: true },
    coverLetter: { type: String },
    status: {
        type: String,
        enum: ['applied', 'under_review', 'shortlisted', 'rejected', 'selected'],
        default: 'applied'
    },
    notes: { type: String }
}, { timestamps: true });

// Ensure a user can only apply once to a specific job
ApplicationSchema.index({ jobId: 1, applicantId: 1 }, { unique: true });

export const Application: Model<IApplication> = mongoose.models.Application || mongoose.model<IApplication>('Application', ApplicationSchema);
