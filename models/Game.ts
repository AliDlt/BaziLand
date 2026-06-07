import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IGame extends Document {
    title: string;
    slug: string;
    description?: string;
    thumbnail?: string;
    createdAt: Date;
    updatedAt: Date;
}

const GameSchema = new Schema<IGame>(
    {
        title: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        description: { type: String },
        thumbnail: { type: String },
    },
    { timestamps: true }
);

export default models.Game || model<IGame>("Game", GameSchema);
