import type { RedlinkUser } from "../types/redlink";

const USERS_KEY = "redlinkUsers";
const CURRENT_USER_KEY = "redlinkCurrentUser";

export function normalizeUser(user: Partial<RedlinkUser>): RedlinkUser {
  return {
    name: typeof user.name === "string" ? user.name : "",
    username: typeof user.username === "string" ? user.username : "",
    password: typeof user.password === "string" ? user.password : "",
    xp: typeof user.xp === "number" ? user.xp : 0,
    completed: Array.isArray(user.completed) ? user.completed : [],
    quizAttempts:
      typeof user.quizAttempts === "number" ? user.quizAttempts : 0,
    badges: Array.isArray(user.badges) ? user.badges : [],
  };
}

export function getUsers(): RedlinkUser[] {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      window.localStorage.removeItem(USERS_KEY);
      return [];
    }

    return parsed.map((user) => normalizeUser(user as Partial<RedlinkUser>));
  } catch {
    window.localStorage.removeItem(USERS_KEY);
    return [];
  }
}

export function saveUsers(users: RedlinkUser[]): void {
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function saveUser(user: RedlinkUser): void {
  const users = getUsers();
  const index = users.findIndex((item) => item.username === user.username);

  if (index === -1) {
    users.push(user);
  } else {
    users[index] = user;
  }

  saveUsers(users);
}

export function getCurrentUsername(): string | null {
  return window.localStorage.getItem(CURRENT_USER_KEY);
}

export function setCurrentUsername(username: string): void {
  window.localStorage.setItem(CURRENT_USER_KEY, username);
}

export function clearCurrentUsername(): void {
  window.localStorage.removeItem(CURRENT_USER_KEY);
}

export function restoreCurrentUser(): RedlinkUser | null {
  const username = getCurrentUsername();
  if (!username) return null;

  const user = getUsers().find((item) => item.username === username);
  return user ? normalizeUser(user) : null;
}