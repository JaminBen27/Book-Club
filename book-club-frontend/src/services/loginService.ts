const API_URL = "http://localhost:8080/login";

export async function createUser(data: { username: string; password: string }) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create user");
  }
  return await response.json();

}