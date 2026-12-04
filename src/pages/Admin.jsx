import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import SiteEditor from "../components/SiteEditor";

const STATUSES = ["New", "Contacted", "Quoted"];
const FEEDBACK_STATUSES = ["New", "Contacted"];

function Admin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [resetSent, setResetSent] = useState("");
  const [resetError, setResetError] = useState("");
  const [resetting, setResetting] = useState(false);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [updateError, setUpdateError] = useState("");
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      if (event === "PASSWORD_RECOVERY") {
        setRecoveryMode(true);
        window.history.replaceState(null, "", window.location.pathname);
      }
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    loadEnquiries();
    loadFeedback();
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

  async function loadFeedback() {
    const { data, error } = await supabase.from("feedback").select("*");
    if (error) {
      setError("Could not load feedback: " + error.message);
      return;
    }
    setFeedbackList((data || []).slice().reverse());
  }

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setError("Login failed: " + error.message);
  }

  async function handleForgotPassword() {
    setError("");
    setResetError("");
    const target = email.trim();
    if (!target) {
      setResetError("Enter your email above first, then tap Forgot password.");
      return;
    }
    setResetting(true);
    const { error } = await supabase.auth.resetPasswordForEmail(target, {
      redirectTo: "https://unnathi-homes.vercel.app/admin",
    });
    setResetting(false);
    if (error) {
      setResetError("Could not send the reset email: " + error.message);
      return;
    }
    setResetSent(target);
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    setUpdateError("");
    if (newPassword.length < 6) {
      setUpdateError("Password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setUpdateError("The two passwords do not match.");
      return;
    }
    setResetting(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setResetting(false);
    if (error) {
      setUpdateError("Could not update the password: " + error.message);
      return;
    }
    setResetDone(true);
  }

  async function handleBackToLogin() {
    await supabase.auth.signOut();
    setRecoveryMode(false);
    setResetDone(false);
    setNewPassword("");
    setConfirmPassword("");
    setPassword("");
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

  async function setFeedbackStatus(row, status) {
    setNotice("");
    if (!row.id) {
      setNotice("This feedback has no ID yet.");
      return;
    }
    const { error } = await supabase.from("feedback").update({ status }).eq("id", row.id);
    if (error) {
      setNotice("Could not update status: " + error.message);
      return;
    }
    setFeedbackList((list) => list.map((r) => (r.id === row.id ? { ...r, status } : r)));
  }

  if (recoveryMode) {
    return (
      <div className="admin-page admin-login">
        <div className="admin-login-card">
          <p className="admin-eyebrow">UNNATHI HOMES</p>
          <h1>Set a new password</h1>
          <p className="admin-login-sub">Choose a new password for your admin login.</p>
          {resetDone ? (
            <div>
              <p className="admin-notice">Password updated. You can now log in with your new password.</p>
              <button type="button" onClick={handleBackToLogin}>Back to login</button>
            </div>
          ) : (
            <form onSubmit={handleResetPassword}>
              <label>
                New password
                <input type="password" autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
              </label>
              <label>
                Confirm new password
                <input type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
              </label>
              <button type="submit" disabled={resetting}>{resetting ? "Updating..." : "Update Password"}</button>
              {updateError && <p className="admin-error">{updateError}</p>}
            </form>
          )}
        </div>
      </div>
    );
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
          <button type="button" className="admin-link-btn" onClick={handleForgotPassword} disabled={resetting}>
            {resetting ? "Sending..." : "Forgot password?"}
          </button>
          {resetSent && <p className="admin-notice">Reset link sent to {resetSent}. Check your inbox and tap the link to set a new password.</p>}
          {resetError && <p className="admin-error">{resetError}</p>}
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
            <button type="button" className="admin-header-btn" onClick={() => { loadEnquiries(); loadFeedback(); }}>Refresh</button>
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

        <h2 className="admin-section-title">Feedback ({feedbackList.length})</h2>
        {!loading && feedbackList.length === 0 && <p className="admin-empty">No feedback yet.</p>}

        <div className="admin-grid">
          {feedbackList.map((row, i) => {
            const status = row.status || "New";
            return (
              <article className="admin-card" key={row.id || i}>
                <div className="admin-card-top">
                  <h3>{row.name || "No name"}</h3>
                  <span className={`admin-status admin-status-${status.toLowerCase()}`}>{status}</span>
                </div>
                {row.place ? <p className="admin-card-contact">{row.place}</p> : null}
                {row.message ? <p className="admin-card-message">{row.message}</p> : null}
                <div className="admin-status-btns">
                  {FEEDBACK_STATUSES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={status === s ? "admin-status-btn admin-status-btn-active" : "admin-status-btn"}
                      disabled={status === s}
                      onClick={() => setFeedbackStatus(row, s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <SiteEditor />
      </div>
    </div>
  );
}

export default Admin;
