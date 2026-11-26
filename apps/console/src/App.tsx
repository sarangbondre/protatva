import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import { LeadsPage } from "./pages/Leads";
import { LoginPage } from "./pages/Login";

export function App() {
  const qc = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["me"],
    queryFn: api.me,
    retry: false,
  });

  if (isLoading) {
    return <div style={styles.center}>Loading…</div>;
  }

  if (isError || !data) {
    return <LoginPage onSignedIn={() => void qc.invalidateQueries({ queryKey: ["me"] })} />;
  }

  return (
    <div>
      <header style={styles.bar}>
        <div style={styles.barInner}>
          <span style={styles.brand}>Protatva Console</span>
          <div style={styles.right}>
            <span style={styles.who}>
              {data.user.name} · {data.user.role}
            </span>
            <button
              onClick={async () => {
                await api.logout();
                await qc.invalidateQueries({ queryKey: ["me"] });
              }}
              style={styles.signout}
            >
              Sign out
            </button>
          </div>
        </div>
      </header>
      <main style={styles.main}>
        <LeadsPage />
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  center: { display: "grid", placeItems: "center", minHeight: "100vh", color: "#6B7670" },
  bar: { borderBottom: "1px solid #DCE3DC", background: "#fff" },
  barInner: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "12px 20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  brand: { fontWeight: 600, letterSpacing: "-0.01em" },
  right: { display: "flex", alignItems: "center", gap: 12 },
  who: { fontSize: 13, color: "#6B7670" },
  signout: {
    border: "1px solid #DCE3DC",
    background: "#fff",
    borderRadius: 6,
    padding: "5px 10px",
    fontSize: 13,
    cursor: "pointer",
  },
  main: { maxWidth: 1100, margin: "0 auto", padding: "28px 20px 64px" },
};
