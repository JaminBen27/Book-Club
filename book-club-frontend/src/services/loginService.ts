const API_URL = "http://localhost:8080/books";

export async function createUser(data: { username: string; password: string }) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "applicaiton/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create user");
  }
}