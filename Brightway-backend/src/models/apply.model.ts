import mongoose, { Schema, model, InferSchemaType } from 'mongoose';

const applyingSchema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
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
            type: String,
        },
        major: {
            type: String,
        },
        cgpa: {
            type: Number,
        },
        passport: {
            type: String, // Path or URL to uploaded passport document
        },
        transcript: {
            type: String, // Path or URL to uploaded transcript document
        },
        programId: { type: String, trim: true, maxlength: 60 },
        programName: { type: String, trim: true, maxlength: 200 },
        universityName: { type: String, trim: true, maxlength: 200 },
        countryOfStudy: {
            type: String,
        },
        desiredLevelOfStudy: {
            type: String,
        },
        status: {
            type: String,
            default: 'Pending',
            enum: ['Pending', 'Under Review', 'Interview Scheduled', 'Approved', 'Rejected'],
        },
        statusDescription: {
            type: String,
            default: 'Your application has been received and is currently under review.',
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


