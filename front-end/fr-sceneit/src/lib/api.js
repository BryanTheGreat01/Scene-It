import { auth } from "@/lib/firebase";

const API_URL = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");

export async function apiFetch(path, method = "GET", body = null) {
  // build the request headers
  const headers = { "Content-Type": "application/json" };

  // if someone is logged in, add their Firebase token
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    headers["Authorization"] = "Bearer " + token;
  }

  // build the request
  const request = { method: method, headers: headers };
  if (body) {
    request.body = JSON.stringify(body);
  }

  // send the request
  const response = await fetch(API_URL + path, request);

  // read the response
  // some responses may have no body, so we need to check for that before parsing
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  // iff the backend said there was a problem, throw an error with its message
  if (!response.ok) {
    const error = new Error(data?.message || "Something went wrong");
    error.status = response.status;
    throw error;
  }

  return data;
}