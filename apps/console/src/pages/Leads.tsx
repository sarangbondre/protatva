import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { api } from "../api";

const PAGE_SIZE = 50;

export function LeadsPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(0);

  const { data, isLoading, error } = useQuery({
    queryKey: ["leads", q, status, page],
    queryFn: () =>
      api.leads({
        q: q || undefined,
        status: status || undefined,
        limit: PAGE_SIZE,
        offset: page * PAGE_SIZE,
      }),
  });

  const total = data?.total ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <section>
      <header style={styles.head}>
        <div>
          <h1 style={styles.h1}>Waiting list</h1>
          <p style={styles.sub}>
            {isLoading ? "Loading…" : total + " " + (total === 1 ? "person" : "people")}
          </p>
        </div>
        <a href={api.exportUrl} style={styles.export}>
          Export CSV
        </a>
      </header>

      <div style={styles.filters}>
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setPage(0);
          }}
          placeholder="Search by email or phone"
          style={styles.input}
        />
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setPage(0);
          }}
          style={styles.select}
        >
          <option value="">All statuses</option>
          <option value="subscribed">Subscribed</option>
          <option value="unsubscribed">Unsubscribed</option>
        </select>
      </div>

      {error ? <p style={styles.error}>{(error as Error).message}</p> : null}

      <table style={styles.table}>
        <thead>
          <tr>
            {["Name", "Email", "Phone", "Status", "Source", "Joined"].map((h) => (
              <th key={h} style={styles.th}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data?.items.map((lead) => (
            <tr key={lead.id}>
              <td style={styles.td}>{lead.name ?? dash}</td>
              <td style={styles.td}>{lead.email ?? dash}</td>
              <td style={{ ...styles.td, fontVariantNumeric: "tabular-nums" }}>
                {lead.phone ?? dash}
              </td>
              <td style={styles.td}>
                <span style={{ ...styles.pill, ...pillFor(lead.status) }}>{lead.status}</span>
              </td>
              <td style={{ ...styles.td, color: "#6B7670" }}>{lead.source ?? "direct"}</td>
              <td style={{ ...styles.td, color: "#6B7670" }}>
                {new Date(lead.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </td>
            </tr>
          ))}
          {!isLoading && !data?.items.length ? (
            <tr>
              <td colSpan={6} style={{ ...styles.td, color: "#6B7670", padding: "32px 12px" }}>
                No one has signed up yet. The storefront form writes here.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>

      {pages > 1 ? (
        <div style={styles.pager}>
          <button disabled={page === 0} onClick={() => setPage(page - 1)} style={styles.pageBtn}>
            Previous
          </button>
          <span style={styles.pageInfo}>
            Page {page + 1} of {pages}
          </span>
          <button
            disabled={page + 1 >= pages}
            onClick={() => setPage(page + 1)}
            style={styles.pageBtn}
          >
            Next
          </button>
        </div>
      ) : null}
    </section>
  );
}

/* The signup form takes a number or an email, not both, so one column is
   always empty for a given lead. */
const dash = <span style={{ color: "#C2C9C2" }}>—</span>;

function pillFor(status: string): React.CSSProperties {
  if (status === "unsubscribed") return { background: "#EEE", color: "#6B7670" };
  return { background: "#E2F0E9", color: "#0E6B52" };
}

const styles: Record<string, React.CSSProperties> = {
  head: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16 },
  h1: { margin: 0, fontSize: 24, letterSpacing: "-0.02em" },
  sub: { margin: "4px 0 0", color: "#6B7670", fontSize: 14 },
  export: {
    border: "1px solid #DCE3DC",
    borderRadius: 6,
    padding: "8px 14px",
    fontSize: 13,
    textDecoration: "none",
    color: "#1A2220",
  },
  filters: { display: "flex", gap: 8, margin: "20px 0 12px", flexWrap: "wrap" },
  input: {
    flex: "1 1 240px",
    minWidth: 0,
    padding: "8px 10px",
    border: "1px solid #DCE3DC",
    borderRadius: 6,
    fontSize: 14,
  },
  select: { padding: "8px 10px", border: "1px solid #DCE3DC", borderRadius: 6, fontSize: 14 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: {
    textAlign: "left",
    padding: "10px 12px",
    borderBottom: "1px solid #DCE3DC",
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    color: "#6B7670",
    fontWeight: 600,
  },
  td: { padding: "10px 12px", borderBottom: "1px solid #EFF3EE" },
  pill: { padding: "2px 8px", borderRadius: 999, fontSize: 12 },
  error: { color: "#B83F37", fontSize: 14 },
  pager: { display: "flex", alignItems: "center", gap: 12, marginTop: 16 },
  pageBtn: {
    padding: "6px 12px",
    border: "1px solid #DCE3DC",
    borderRadius: 6,
    background: "#fff",
    fontSize: 13,
    cursor: "pointer",
  },
  pageInfo: { fontSize: 13, color: "#6B7670" },
};
