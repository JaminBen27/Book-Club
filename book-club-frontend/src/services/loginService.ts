// export async function loginUser({
//                                   username,
//                                   password,
//                                 }: {
//   username: string;
//   password: string;
// }) {
//   try {
//     const response = await fetch("http://localhost:8080/users/authenticate", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ username, password }),
//     });
//
//     if (!response.ok) {
//       console.error("Login failed with status:", response.status);
//       return {
//         status: response.status,
//         token: null,
//         username: null,
//       };
//     }
//
//     const data = await response.json();
//
//     return {status: 200, token: data.token, username: data.username, ...data,};
//   } catch (error) {
//     console.error("Network error during login:", error);
//     return {
//       status: 500,
//       token: null,
//       username: null,
//     };
//   }
// }
//
// export async function addUser({
//                                 username,
//                                 password,
//                               }: {
//   username: string;
//   password: string;
// }) {
//   try {
//     const response = await fetch("http://localhost:8080/users/register", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ username, password }),
//     });
//
//     if (!response.ok) {
//       console.error("Registration failed with status:", response.status);
//       return {
//         status: response.status,
//         message: null,
//       };
//     }
//
//     const data = await response.json();
//
//     return {
//       status: 200,
//       ...data,
//     };
//   } catch (error) {
//     console.error("Network error during registration:", error);
//     return {
//       status: 500,
//       message: "Network error",
//     };
//   }
// }