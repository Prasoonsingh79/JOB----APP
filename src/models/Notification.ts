import mongoose, { Schema, Document, Model } from 'mongoose';

export interface INotification extends Document {
    recipientId: mongoose.Types.ObjectId;
    message: string;
    type: 'job_alert' | 'application_update' | 'message' | 'system';
    read: boolean;
    createdAt: Date;
}

const NotificationSchema: Schema<INotification> = new Schema({
    recipientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['job_alert', 'application_update', 'message', 'system'], required: true },
    read: { type: Boolean, default: false }
}, { timestamps: true });

export const Notification: Model<INotification> = mongoose.models.Notification || mongoose.model<INotification>('Notification', NotificationSchema);
