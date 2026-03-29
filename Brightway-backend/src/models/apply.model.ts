import mongoose, { Schema, model, InferSchemaType } from 'mongoose';

const applyingSchema = new Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true,
        },
        phone: {
            type: String,
            required: true,
            trim: true,
        },
        dateOfBirth: {
            type: Date,
        },
        highestEducationLevel: {
            type: Selection,
        },
        major: {
            type: String,
        },
        cgpa: {
            type: Float32Array
        },
        passport: {
            type: Image
        },
        transcript: {
            type: Image
        },
        countryOfStudy: {
            type: Selection
        },
        desiredLevelOfStudy: {
            type: Selection
        }
    },
    {
        timestamps: true,
    }
);

export type ApplyingType = InferSchemaType<typeof applyingSchema>;

const Applying =
    mongoose.models.Applying || model<ApplyingType>('Applying', applyingSchema);

export default Applying;

