export function setAuth(token: string, user: any) {
  localStorage.setItem("vlg_token", token);
  localStorage.setItem("vlg_user", JSON.stringify(user));
}
export function clearAuth() {
  localStorage.removeItem("vlg_token");
  localStorage.removeItem("vlg_user");
}
export function getUser() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("vlg_user");
  return raw ? JSON.parse(raw) : null;
}
export function isLoggedIn() {
  return typeof window !== "undefined" && !!localStorage.getItem("vlg_token");
}