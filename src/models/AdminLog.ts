import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAdminLog extends Document {
    adminId: mongoose.Types.ObjectId;
    action: string;
    targetId?: mongoose.Types.ObjectId;
    targetModel?: string;
    details?: any;
    createdAt: Date;
}

const AdminLogSchema: Schema<IAdminLog> = new Schema({
    adminId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId },
    targetModel: { type: String },
    details: { type: mongoose.Schema.Types.Mixed }
}, { timestamps: true });

export const AdminLog: Model<IAdminLog> = mongoose.models.AdminLog || mongoose.model<IAdminLog>('AdminLog', AdminLogSchema);
