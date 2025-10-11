export async function loginUser({username, password,}: {username: string; password: string;}) {
  const response = await fetch("http://localhost:8080/users/authenticate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Error making request");
  }

  return response.json();
}

export async function addUser({username, password,}: {username: string; password: string;}) {
  const response = await fetch("http://localhost:8080/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    throw new Error("Error making request");
  }

  return response.json();
}