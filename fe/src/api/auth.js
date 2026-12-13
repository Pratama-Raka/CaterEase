import { clearSession, getSession } from "./session";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

async function request(path, { method, body }) {
  const token = getSession()?.token;
  let res;

  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Unable to reach the server. Please try again.");
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    if (res.status === 401 && token) {
      clearSession();
      window.location.assign("/login");
    }

    const message = Array.isArray(data.message)
      ? data.message.join(", ")
      : data.message;

    throw new Error(message || "Something went wrong. Please try again.");
  }

  return data;
}

export function loginRequest(email, password, remember) {
  return request("/auth/login", {
    method: "POST",
    body: { email, password, remember },
  });
}

export function updateProfileRequest(profile) {
  return request("/users/me", { method: "PATCH", body: profile });
}
