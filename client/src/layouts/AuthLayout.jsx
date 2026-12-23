import { Link } from "react-router-dom";
import BrandMark, { TaskboraLogo } from "../components/BrandMark.jsx";

export default function AuthLayout({ title, subtitle, children, switchText, switchTo, switchLabel }) {
  return (
    <div className="tb-auth-shell">
      <style>{`
        .tb-auth-shell {
          min-height: 100dvh;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr;
          background: var(--surface);
        }
        .tb-auth-left {
          display: none;
        }
        .tb-auth-right {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem 1.25rem;
          background: var(--surface);
        }
        .tb-auth-mobile-brand {
          display: flex;
          justify-content: center;
          margin-bottom: 1.5rem;
        }
        .tb-auth-mobile-credit {
          margin-top: 1.5rem;
          text-align: center;
          font-size: 0.75rem;
          color: var(--muted);
        }
        @media (min-width: 960px) {
          .tb-auth-shell {
            grid-template-columns: 1fr 1fr;
          }
          .tb-auth-left {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            min-height: 100dvh;
            background: #0F172A;
            color: #F8FAFC;
            padding: 3rem 3.5rem;
            border-right: 1px solid rgba(255, 255, 255, 0.08);
          }
          .tb-auth-right {
            padding: 3rem 4rem;
          }
          .tb-auth-mobile-brand {
            display: none;
          }
          .tb-auth-mobile-credit {
            display: none;
          }
        }
      `}</style>

      {/* Left Brand Showcase Panel (Desktop) */}
      <aside className="tb-auth-left">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link to="/" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.75rem" }}>
            <TaskboraLogo size={34} />
            <span style={{ fontWeight: 800, fontSize: "1.3rem", letterSpacing: "-0.03em", color: "#FFFFFF" }}>
              Taskbora
            </span>
          </Link>
          <span style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#94A3B8" }}>
            Workspace
          </span>
        </div>

        <div style={{ maxWidth: "30rem", margin: "auto 0", padding: "2.5rem 0" }}>
          <p style={{ margin: "0 0 0.85rem", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "#60A5FA" }}>
            Project Management
          </p>
          <h2 style={{ margin: "0 0 1rem", fontSize: "2.35rem", fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.15, color: "#FFFFFF" }}>
            Organize sprints, track deliverables, ship on time.
          </h2>
          <p style={{ margin: "0 0 2rem", fontSize: "0.95rem", lineHeight: 1.6, color: "#CBD5E1" }}>
            A focused workspace for teams to manage projects, assign tasks across Kanban boards, and monitor real-time progress.
          </p>

          {/* Clean Workspace Snapshot */}
          <div style={{
            background: "#1E293B",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "16px",
            padding: "1.25rem 1.35rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.85rem",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.75rem", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              <span>Active Sprint</span>
              <span style={{ color: "#34D399" }}>On Track</span>
            </div>
            <div style={{ height: "6px", borderRadius: "99px", background: "rgba(255,255,255,0.1)", overflow: "hidden" }}>
              <div style={{ width: "76%", height: "100%", background: "#3B82F6", borderRadius: "99px" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", color: "#CBD5E1" }}>
              <span>19 of 25 tasks completed</span>
              <span style={{ fontWeight: 700, color: "#FFFFFF" }}>76%</span>
            </div>
          </div>
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "0.75rem",
          color: "#94A3B8",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          paddingTop: "1.25rem",
        }}>
          <span>&copy; {new Date().getFullYear()} Taskbora</span>
          <span>
            Built by{" "}
            <a
              href="https://abdalle-portfolio.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#60A5FA", fontWeight: 700, textDecoration: "none" }}
            >
              Abdalle Hussein
            </a>
          </span>
        </div>
      </aside>

      {/* Right Form Column */}
      <main className="tb-auth-right">
        <div style={{ width: "100%", maxWidth: "26rem" }}>
          <div className="tb-auth-mobile-brand">
            <Link to="/" style={{ textDecoration: "none" }}>
              <BrandMark />
            </Link>
          </div>

          <div style={{ marginBottom: "1.75rem" }}>
            <h1
              style={{
                margin: "0 0 0.45rem",
                fontSize: "1.85rem",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "var(--ink)",
              }}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                style={{
                  margin: 0,
                  fontSize: "0.875rem",
                  color: "var(--muted)",
                  lineHeight: 1.5,
                }}
              >
                {subtitle}
              </p>
            )}
          </div>

          {children}

          {switchText && (
            <div
              style={{
                marginTop: "1.75rem",
                paddingTop: "1.25rem",
                borderTop: "1px solid var(--border)",
                textAlign: "center",
                fontSize: "0.85rem",
                color: "var(--muted)",
              }}
            >
              {switchText}{" "}
              <Link
                to={switchTo}
                style={{
                  color: "var(--accent)",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                {switchLabel}
              </Link>
            </div>
          )}

          <p className="tb-auth-mobile-credit">
            Built by{" "}
            <a
              href="https://abdalle-portfolio.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--accent)", fontWeight: 700, textDecoration: "none" }}
            >
              Abdalle Hussein
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
