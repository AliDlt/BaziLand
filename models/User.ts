import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IUser extends Document {
    name: string;
    email?: string;
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        name: { type: String, required: true },
        email: { type: String },
    },
    { timestamps: true }
);

export default models.User || model<IUser>("User", UserSchema);
