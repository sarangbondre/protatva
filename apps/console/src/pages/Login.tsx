import { useState } from "react";
import { api } from "../api";

export function LoginPage({ onSignedIn }: { onSignedIn: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await api.login(email, password);
      onSignedIn();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div style={styles.wrap}>
      <form onSubmit={submit} style={styles.card}>
        <p style={styles.brand}>Protatva</p>
        <h1 style={styles.h1}>Console</h1>

        <label htmlFor="email" style={styles.label}>
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <label htmlFor="password" style={styles.label}>
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        {error ? <p style={styles.error}>{error}</p> : null}

        <button type="submit" disabled={busy} style={styles.button}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrap: { display: "grid", placeItems: "center", minHeight: "100vh", padding: 16 },
  card: {
    width: "100%",
    maxWidth: 360,
    border: "1px solid #DCE3DC",
    borderRadius: 12,
    padding: 28,
    background: "#fff",
  },
  brand: { margin: 0, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: "#0E6B52" },
  h1: { margin: "6px 0 22px", fontSize: 24, letterSpacing: "-0.02em" },
  label: { display: "block", fontSize: 13, fontWeight: 500, marginBottom: 4 },
  input: {
    width: "100%",
    padding: "9px 10px",
    border: "1px solid #DCE3DC",
    borderRadius: 6,
    marginBottom: 14,
    fontSize: 14,
    boxSizing: "border-box",
  },
  button: {
    width: "100%",
    padding: "10px 14px",
    background: "#1A2220",
    color: "#F7F5EF",
    border: 0,
    borderRadius: 6,
    fontSize: 14,
    cursor: "pointer",
  },
  error: { color: "#B83F37", fontSize: 13, margin: "0 0 12px" },
};
