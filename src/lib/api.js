import { getSupabaseClient } from "./supabase";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function apiRequest(
  path,
  { method = "GET", body, auth = true } = {}
) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (auth) {
    const { data, error } = await getSupabaseClient().auth.getSession();

    if (error) throw error;

    if (!data.session?.access_token) {
      throw new Error("Please sign in again.");
    }

    headers.Authorization = `Bearer ${data.session.access_token}`;
  }

  const response = await fetch(`${apiUrl}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const contentType = response.headers.get("content-type") || "";

  const result = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    throw new Error(
      result?.message ||
        (response.status === 0
          ? "The backend is unavailable."
          : `The backend request failed (${response.status}).`)
    );
  }

  return result;
}