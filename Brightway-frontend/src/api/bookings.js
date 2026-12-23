import { api } from "./client";

// "Request a call": stored as a booking record; staff call the person back.
export async function requestCall({ fullName, email, phone, message }) {
  const { data } = await api.post("/bookings", { fullName, email, phone, message });
  return data;
}
