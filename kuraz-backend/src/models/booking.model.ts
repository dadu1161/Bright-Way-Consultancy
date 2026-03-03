import mongoose, { Schema, model, InferSchemaType } from 'mongoose';

const bookingSchema = new Schema(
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
    message: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export type BookingType = InferSchemaType<typeof bookingSchema>;

const Booking =
  mongoose.models.Booking || model<BookingType>('Booking', bookingSchema);

export default Booking;

