import { API_URL } from "./api";
import type { AuthUser } from "./types";

// Auth model: the API returns the access token in the login/register body and
// sets the refresh token as an httpOnly cookie on the API origin. We keep the
// access token in memory (mirrored to localStorage so it survives reloads) and
// rely on credentialed fetches for the refresh cookie. On a 401 we transparently
// refresh once and retry.

const TOKEN_KEY = "creatora_at";
const USER_KEY = "creatora_user";

let accessToken: string | null = null;

function persist(token: string | null, user?: AuthUser) {
  accessToken = token;
  if (typeof window === "undefined") return;
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
  if (!token) localStorage.removeItem(USER_KEY);
}

export function getToken(): string | null {
  if (accessToken) return accessToken;
  if (typeof window !== "undefined") {
    accessToken = localStorage.getItem(TOKEN_KEY);
  }
  return accessToken;
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as AuthUser) : null;
}

interface AuthResponse {
  user: AuthUser;
  accessToken: string;
}

export async function login(
  email: string,
  password: string,
): Promise<AuthUser> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error("Invalid email or password");
  const data = (await res.json()) as AuthResponse;
  persist(data.accessToken, data.user);
  return data.user;
}

export async function signup(
  email: string,
  password: string,
  role: "CREATOR" | "SUBSCRIBER",
): Promise<AuthUser> {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password, role }),
  });
  if (res.status === 409) throw new Error("That email is already registered");
  if (!res.ok) throw new Error("Could not create the account");
  const data = (await res.json()) as AuthResponse;
  persist(data.accessToken, data.user);
  return data.user;
}

async function refresh(): Promise<boolean> {
  const res = await fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    credentials: "include",
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { accessToken: string };
  persist(data.accessToken, getStoredUser() ?? undefined);
  return true;
}

export async function logout(): Promise<void> {
  try {
    await fetch(`${API_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
  } finally {
    persist(null);
  }
}

// Authenticated fetch against the API. Attaches the bearer token and, on a 401,
// refreshes once and retries.
export async function authFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const withAuth = (token: string | null): RequestInit => ({
    ...init,
    credentials: "include",
    headers: {
      ...init.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  let res = await fetch(`${API_URL}${path}`, withAuth(getToken()));
  if (res.status === 401 && (await refresh())) {
    res = await fetch(`${API_URL}${path}`, withAuth(getToken()));
  }
  return res;
}

export class ApiError extends Error {
  constructor(public status: number) {
    super(`Request failed (${status})`);
  }
}

export async function authJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await authFetch(path, init);
  if (!res.ok) throw new ApiError(res.status);
  return res.json() as Promise<T>;
}

// Authenticated write (POST/PATCH/DELETE). On failure, surfaces the server's
// validation message (string or first of array) for friendly form errors.
export async function mutate<T = unknown>(
  path: string,
  method: "POST" | "PATCH" | "PUT" | "DELETE",
  body?: unknown,
): Promise<T> {
  const res = await authFetch(path, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as {
      message?: string | string[];
    } | null;
    const msg = Array.isArray(data?.message) ? data?.message[0] : data?.message;
    throw new Error(msg ?? "Something went wrong");
  }
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}
