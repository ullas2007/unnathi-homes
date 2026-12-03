import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

const STATUSES = ["New", "Contacted", "Quoted"];

function Admin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    loadEnquiries();
  }, [user]);

  async function loadEnquiries() {
    setLoading(true);
    setError("");
    const { data, error } = await supabase.from("enquiries").select("*");
    setLoading(false);
    if (error) {
      setError("Could not load enquiries: " + error.message);
      return;
    }
    setEnquiries((data || []).slice().reverse());
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setError("Login failed: " + error.message);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  async function setStatus(row, status) {
    setNotice("");
    if (!row.id) {
      setNotice("This enquiry has no ID yet. Run the setup SQL in Supabase (add id and status columns to the enquiries table) to enable status updates.");
      return;
    }
    const { error } = await supabase.from("enquiries").update({ status }).eq("id", row.id);
    if (error) {
      setNotice("Could not update status: " + error.message + ". The enquiries table may still need the id and status columns — run the setup SQL in Supabase.");
      return;
    }
    setEnquiries((list) => list.map((r) => (r.id === row.id ? { ...r, status } : r)));
  }

  if (!user) {
    return (
      <div className="admin-page admin-login">
        <div className="admin-login-card">
          <p className="admin-eyebrow">UNNATHI HOMES</p>
          <h1>Builder Login</h1>
          <p className="admin-login-sub">Only for Unnathi Homes. Enquiries are private.</p>
          <form onSubmit={handleLogin}>
            <label>
              Email
              <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label>
              Password
              <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </label>
            <button type="submit">Log In</button>
            {error && <p className="admin-error">{error}</p>}
          </form>
        </div>
      </div>
    );
  }

  const countFor = (status) => enquiries.filter((r) => (r.status || "New") === status).length;

  return (
    <div className="admin-page admin-dash">
      <header className="admin-header">
        <div className="admin-header-inner">
          <div>
            <p className="admin-eyebrow admin-eyebrow-light">UNNATHI HOMES</p>
            <h1>Enquiries</h1>
            <p className="admin-header-email">Logged in as {user.email}</p>
          </div>
          <div className="admin-header-actions">
            <button type="button" className="admin-header-btn" onClick={loadEnquiries}>Refresh</button>
            <button type="button" className="admin-header-btn" onClick={handleLogout}>Log Out</button>
          </div>
        </div>
      </header>

      <div className="admin-body">
        <div className="admin-stats">
          <div className="admin-stat">
            <span className="admin-stat-num">{enquiries.length}</span>
            <span className="admin-stat-label">Total</span>
          </div>
          {STATUSES.map((s) => (
            <div className="admin-stat" key={s}>
              <span className="admin-stat-num">{countFor(s)}</span>
              <span className="admin-stat-label">{s}</span>
            </div>
          ))}
        </div>

        {notice && <p className="admin-notice">{notice}</p>}
        {error && <p className="admin-error admin-error-block">{error}</p>}
        {loading && <p className="admin-empty">Loading enquiries…</p>}
        {!loading && enquiries.length === 0 && <p className="admin-empty">No enquiries yet.</p>}

        <div className="admin-grid">
          {enquiries.map((row, i) => {
            const status = row.status || "New";
            return (
              <article className="admin-card" key={row.id || i}>
                <div className="admin-card-top">
                  <h3>{row.name || "No name"}</h3>
                  <span className={`admin-status admin-status-${status.toLowerCase()}`}>{status}</span>
                </div>
                <p className="admin-card-contact">
                  <a href={`tel:${row.phone}`}>{row.phone || "No phone"}</a>
                  {row.place ? ` — ${row.place}` : ""}
                </p>
                {row.type ? <p><span className="admin-type">{row.type}</span></p> : null}
                {row.message ? <p className="admin-card-message">{row.message}</p> : null}
                <div className="admin-status-btns">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={status === s ? "admin-status-btn admin-status-btn-active" : "admin-status-btn"}
                      disabled={status === s}
                      onClick={() => setStatus(row, s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Admin;
