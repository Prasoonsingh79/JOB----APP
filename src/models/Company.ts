import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICompany extends Document {
    name: string;
    logo: string;
    website?: string;
    description?: string;
    industry?: string;
    size?: string; // e.g., "1-10", "11-50"
    location?: string;
    recruiters: mongoose.Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const CompanySchema: Schema<ICompany> = new Schema({
    name: { type: String, required: true, unique: true },
    logo: { type: String },
    website: { type: String },
    description: { type: String },
    industry: { type: String },
    size: { type: String },
    location: { type: String },
    recruiters: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

export const Company: Model<ICompany> = mongoose.models.Company || mongoose.model<ICompany>('Company', CompanySchema);
