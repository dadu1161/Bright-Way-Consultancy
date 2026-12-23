import { api } from "./client";

// Documents are not uploaded yet: the platform has no private file storage.
// We send text fields only, so nothing is pretended to be stored.
export async function submitApplication(form) {
  const body = new FormData();
  Object.entries(form).forEach(([key, value]) => {
    if (value !== "" && value != null) body.append(key, value);
  });
  const { data } = await api.post("/applications", body);
  return data;
}

export async function listMyApplications() {
  const { data } = await api.get("/applications");
  return Array.isArray(data) ? data : data.applications || [];
}
