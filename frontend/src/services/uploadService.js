const API_URL = "http://localhost:5000";

export async function uploadDocument(file) {
  const formData = new FormData();

  formData.append("document", file);

  const response = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return response.json();
}