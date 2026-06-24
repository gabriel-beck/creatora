import type { CreatorPublic, PostView } from "./types";

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3333/api";

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { cache: "no-store" });
  if (!res.ok) {
    throw new ApiError(res.status, `GET ${path} failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}

// Returns null on 404 so pages can render a not-found state.
async function getOrNull<T>(path: string): Promise<T | null> {
  try {
    return await get<T>(path);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}

export const api = {
  creator: (slug: string) =>
    getOrNull<CreatorPublic>(`/creators/${slug}`),
  creatorPosts: (slug: string) =>
    getOrNull<PostView[]>(`/creators/${slug}/posts`),
  post: (id: string) => getOrNull<PostView>(`/posts/${id}`),
};
