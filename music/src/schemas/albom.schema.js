import { Schema, model } from "mongoose";

const albomSchema = new Schema({
    name: { type: String, unique: true, required: true },
    artist: { type: String }
}, {
    versionKey: false,
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
})

albomSchema.virtual('music', {
    ref: 'Music',
    localField: '_id',
    foreignField: 'albom'
});

export default model('Albom', albomSchema)