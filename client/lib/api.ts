const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function api<T = any>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("vlg_token") : null;
  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(opts.headers || {}),
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data as T;
}


















// const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

// export async function api<T>(path: string, opts: RequestInit = {}): Promise<T> {
//   const token = typeof window !== "undefined" ? localStorage.getItem("vlg_token") : null;
//   const res = await fetch(`${BASE}${path}`, {
//     ...opts,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//       ...(opts.headers || {}),
//     },
//   });
//   const data = await res.json();
//   if (!res.ok) throw new Error(data.error || "Request failed");
//   return data;
// }