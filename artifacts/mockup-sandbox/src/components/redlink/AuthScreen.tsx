import { useState, type FormEvent } from "react";
import { PageCard } from "./BrandHeader";
import type { RedlinkUser } from "../../types/redlink";

interface AuthScreenProps {
  mode: "login" | "register";
  onModeChange: (mode: "login" | "register") => void;
  onLogin: (username: string, password: string) => string | null;
  onRegister: (name: string, username: string, password: string) => string | null;
}

export function AuthScreen({
  mode,
  onModeChange,
  onLogin,
  onRegister,
}: AuthScreenProps) {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const isRegister = mode === "register";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = isRegister
      ? onRegister(name, username, password)
      : onLogin(username, password);

    if (result) {
      setMessage({ type: "error", text: result });
      return;
    }

    if (isRegister) {
      setMessage({
        type: "success",
        text: "Account created successfully!",
      });
      setPassword("");
      window.setTimeout(() => {
        onModeChange("login");
        setUsername(username.trim().toLowerCase());
        setMessage(null);
      }, 700);
    } else {
      setMessage(null);
    }
  }

  function switchMode(nextMode: "login" | "register") {
    setMessage(null);
    setName("");
    setUsername("");
    setPassword("");
    onModeChange(nextMode);
  }

  return (
    <main className="container auth-container">
      <PageCard className="auth-card">
        <div className="auth-logo" aria-hidden="true">
          ●
        </div>
        <p className="eyebrow">EDGAR LUNGU NATIONAL STEM SECONDARY SCHOOL</p>
        <h2>{isRegister ? "Create REDLINK Account" : "Welcome to REDLINK"}</h2>
        <p className="motto">“When Everyone Freezes, We Respond.”</p>

        {isRegister && (
          <p className="prototype-note">
            This first migration keeps the offline prototype account flow.
            Secure server-side accounts will replace it in the next phase.
          </p>
        )}

        <form onSubmit={submit} className="auth-form">
          {isRegister && (
            <label>
              Full name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Full name"
                autoComplete="name"
              />
            </label>
          )}
          <label>
            Username
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Username"
              autoComplete="username"
            />
          </label>
          <label>
            Password
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              placeholder={
                isRegister ? "Password — minimum 6 characters" : "Password"
              }
              autoComplete={isRegister ? "new-password" : "current-password"}
            />
          </label>

          <div className="auth-actions">
            <button className="button" type="submit">
              {isRegister ? "Create Account" : "Login"}
            </button>
            <button
              className="button button-secondary"
              type="button"
              onClick={() => switchMode(isRegister ? "login" : "register")}
            >
              {isRegister ? "← Back" : "Create Account"}
            </button>
          </div>
        </form>

        {message && (
          <p className={message.type === "error" ? "error" : "success"}>
            {message.type === "error" ? "✕ " : "✓ "}
            {message.text}
          </p>
        )}
      </PageCard>
    </main>
  );
}

export function validateRegistration(
  name: string,
  username: string,
  password: string,
): string | null {
  if (name.trim().length < 2) return "Please enter your name.";
  if (username.trim().length < 3)
    return "Username must contain at least 3 characters.";
  if (password.length < 6) return "Password must contain at least 6 characters.";
  return null;
}

export function validateUser(user: RedlinkUser | undefined): RedlinkUser | null {
  return user ?? null;
}