import mongoose, { Schema, Document, models, model } from "mongoose";

export interface IScore extends Document {
    userName?: string;
    gameSlug: string;
    value: number;
    createdAt: Date;
    updatedAt: Date;
}

const ScoreSchema = new Schema<IScore>(
    {
        userName: { type: String },
        gameSlug: { type: String, required: true },
        value: { type: Number, required: true },
    },
    { timestamps: true }
);

export default models.Score || model<IScore>("Score", ScoreSchema);
