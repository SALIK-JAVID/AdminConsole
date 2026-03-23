import { useState } from "react";

// ─────────────────────────────────────────
//  ALL STYLES  (plain, readable CSS)
// ─────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Roboto+Mono:wght@400;500&display=swap');

  /* Reset: remove browser default spacing */
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* Color palette – change these to restyle the whole app */
  :root {
    --page-bg:        #f5f4ff;
    --white:          #ffffff;
    --border-color:   #e8e4ff;
    --purple:         #6c5ce7;
    --purple-light:   #a29bfe;
    --pink:           #fd79a8;
    --teal:           #00cec9;
    --yellow:         #fdcb6e;
    --text-dark:      #2d3436;
    --text-medium:    #636e72;
    --text-light:     #b2bec3;
    --green:          #00b894;
    --red:            #d63031;
    --sidebar-width:  230px;
    --topbar-height:  64px;
  }

  body {
    font-family: 'Nunito', sans-serif;
    background-color: var(--page-bg);
    color: var(--text-dark);
    min-height: 100vh;
  }

  /* ── Layout: sidebar + main side by side ── */
  .layout {
    display: flex;
    min-height: 100vh;
  }

  /* ════════════════════════════════════════
     SIDEBAR
  ════════════════════════════════════════ */
  .sidebar {
    width: var(--sidebar-width);
    background-color: var(--white);
    border-right: 2px solid var(--border-color);
    display: flex;
    flex-direction: column;
    position: fixed;   /* stays on screen while you scroll */
    top: 0;
    left: 0;
    height: 100vh;
    transition: width 0.3s ease;
    overflow: hidden;
    z-index: 100;
  }

  /* Sidebar shrinks to just icons when collapsed */
  .sidebar.collapsed {
    width: 64px;
  }

  /* App logo area at the top of sidebar */
  .logo-area {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 20px 16px;
    border-bottom: 2px solid var(--border-color);
  }

  .logo-icon {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, var(--purple), var(--pink));
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    flex-shrink: 0; /* never squishes */
  }

  .logo-name {
    font-size: 20px;
    font-weight: 800;
    color: var(--purple);
    white-space: nowrap;
    transition: opacity 0.2s ease;
  }

  .sidebar.collapsed .logo-name {
    opacity: 0;
  }

  /* Navigation links */
  .nav-menu {
    flex: 1;
    padding: 16px 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow-y: auto;
  }

  .nav-section-title {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--text-light);
    padding: 10px 8px 4px;
    white-space: nowrap;
    transition: opacity 0.2s ease;
  }

  .sidebar.collapsed .nav-section-title {
    opacity: 0;
  }

  /* Each nav button */
  .nav-button {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border-radius: 12px;
    cursor: pointer;
    color: var(--text-medium);
    transition: background-color 0.15s, color 0.15s;
    white-space: nowrap;
  }

  .nav-button:hover {
    background-color: #f0eeff;
    color: var(--purple);
  }

  /* Highlighted active page */
  .nav-button.active {
    background-color: #ede9ff;
    color: var(--purple);
    font-weight: 700;
  }

  .nav-icon {
    font-size: 20px;
    width: 24px;
    text-align: center;
    flex-shrink: 0;
  }

  .nav-label {
    font-size: 14px;
    transition: opacity 0.2s ease;
  }

  .sidebar.collapsed .nav-label {
    opacity: 0;
  }

  /* User profile card at bottom of sidebar */
  .user-profile {
    padding: 14px 10px;
    border-top: 2px solid var(--border-color);
  }

  .user-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    background-color: #f5f4ff;
    border-radius: 12px;
    cursor: pointer;
    overflow: hidden;
  }

  .user-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--purple), var(--pink));
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 13px;
    color: white;
    flex-shrink: 0;
  }

  .user-name {
    font-size: 13px;
    font-weight: 700;
    color: var(--text-dark);
    white-space: nowrap;
    transition: opacity 0.2s ease;
  }

  .user-role {
    font-size: 11px;
    color: var(--text-light);
    white-space: nowrap;
    transition: opacity 0.2s ease;
  }

  .sidebar.collapsed .user-name,
  .sidebar.collapsed .user-role {
    opacity: 0;
  }

  /* ════════════════════════════════════════
     MAIN CONTENT AREA
  ════════════════════════════════════════ */
  .main-area {
    margin-left: var(--sidebar-width);
    flex: 1;
    display: flex;
    flex-direction: column;
    transition: margin-left 0.3s ease;
  }

  .main-area.collapsed {
    margin-left: 64px;
  }

  /* ── Top bar ── */
  .topbar {
    height: var(--topbar-height);
    background-color: var(--white);
    border-bottom: 2px solid var(--border-color);
    display: flex;
    align-items: center;
    padding: 0 24px;
    gap: 14px;
    position: sticky;
    top: 0;
    z-index: 50;
  }

  /* Button to hide/show the sidebar */
  .toggle-btn {
    background-color: #f5f4ff;
    border: 2px solid var(--border-color);
    color: var(--purple);
    width: 36px;
    height: 36px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 16px;
    transition: background-color 0.15s;
  }

  .toggle-btn:hover {
    background-color: #ede9ff;
  }

  .page-title {
    font-size: 18px;
    font-weight: 800;
    color: var(--text-dark);
    flex: 1;
  }

  /* Search bar */
  .search-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    background-color: #f5f4ff;
    border: 2px solid var(--border-color);
    border-radius: 12px;
    padding: 8px 14px;
    width: 220px;
    transition: border-color 0.15s;
  }

  .search-bar:focus-within {
    border-color: var(--purple);
  }

  .search-bar input {
    background: none;
    border: none;
    outline: none;
    font-family: 'Nunito', sans-serif;
    font-size: 13px;
    color: var(--text-dark);
    width: 100%;
  }

  .search-bar input::placeholder {
    color: var(--text-light);
  }

  .topbar-right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  /* Round icon buttons in top bar */
  .icon-btn {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background-color: #f5f4ff;
    border: 2px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 16px;
    position: relative;
    transition: background-color 0.15s;
  }

  .icon-btn:hover {
    background-color: #ede9ff;
  }

  /* Red dot badge on notification bell */
  .notif-badge {
    position: absolute;
    top: -4px;
    right: -4px;
    width: 17px;
    height: 17px;
    background-color: var(--pink);
    border-radius: 50%;
    font-size: 9px;
    font-weight: 700;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid var(--white);
  }

  /* ════════════════════════════════════════
     PAGE CONTENT
  ════════════════════════════════════════ */
  .page-content {
    padding: 28px;
    flex: 1;
  }

  /* ── Stat cards row ── */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    margin-bottom: 24px;
  }

  .stat-card {
    background-color: var(--white);
    border: 2px solid var(--border-color);
    border-radius: 18px;
    padding: 22px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    cursor: default;
  }

  .stat-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(108, 92, 231, 0.1);
  }

  .stat-emoji {
    font-size: 28px;
    margin-bottom: 12px;
    display: block;
  }

  .stat-label {
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--text-light);
    margin-bottom: 6px;
  }

  .stat-number {
    font-size: 30px;
    font-weight: 800;
    color: var(--text-dark);
    margin-bottom: 8px;
    line-height: 1;
  }

  .stat-trend {
    font-size: 12px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .trend-up   { color: var(--green); }
  .trend-down { color: var(--red); }

  /* ── Two panels side by side ── */
  .two-columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 24px;
  }

  /* Generic white card */
  .card {
    background-color: var(--white);
    border: 2px solid var(--border-color);
    border-radius: 18px;
    overflow: hidden;
  }

  .card-header {
    padding: 18px 22px;
    border-bottom: 2px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .card-title {
    font-size: 15px;
    font-weight: 800;
    color: var(--text-dark);
  }

  .card-tag {
    font-size: 11px;
    padding: 3px 12px;
    border-radius: 20px;
    background-color: #f5f4ff;
    color: var(--purple);
    font-weight: 700;
    border: 2px solid var(--border-color);
  }

  .card-body {
    padding: 22px;
  }

  /* ── Bar chart ── */
  .bar-chart {
    display: flex;
    align-items: flex-end;
    gap: 10px;
    height: 130px;
  }

  .bar-column {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }

  .bar-fill {
    width: 100%;
    border-radius: 8px 8px 0 0;
    cursor: pointer;
    transition: opacity 0.2s ease;
  }

  .bar-fill:hover {
    opacity: 0.75;
  }

  .bar-month {
    font-size: 10px;
    color: var(--text-light);
    font-weight: 600;
  }

  /* ── Activity feed ── */
  .activity-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .activity-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }

  .activity-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-top: 5px;
    flex-shrink: 0;
  }

  .activity-message {
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-medium);
  }

  .activity-message strong {
    color: var(--text-dark);
    font-weight: 700;
  }

  .activity-time {
    font-size: 11px;
    color: var(--text-light);
    margin-top: 2px;
    font-family: 'Roboto Mono', monospace;
  }

  /* ── Users table ── */
  .table-card {
    background-color: var(--white);
    border: 2px solid var(--border-color);
    border-radius: 18px;
    overflow: hidden;
  }

  .table-card-header {
    padding: 18px 22px;
    border-bottom: 2px solid var(--border-color);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* "Add User" button */
  .add-user-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 9px 18px;
    background: linear-gradient(135deg, var(--purple), var(--pink));
    border: none;
    border-radius: 12px;
    color: white;
    font-family: 'Nunito', sans-serif;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    transition: opacity 0.15s, transform 0.15s;
  }

  .add-user-btn:hover {
    opacity: 0.88;
    transform: translateY(-1px);
  }

  /* Table itself */
  table {
    width: 100%;
    border-collapse: collapse;
  }

  thead tr {
    border-bottom: 2px solid var(--border-color);
  }

  th {
    text-align: left;
    padding: 12px 22px;
    font-size: 11px;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--text-light);
    font-weight: 700;
  }

  tbody tr {
    border-bottom: 1px solid var(--border-color);
    transition: background-color 0.15s;
    cursor: pointer;
  }

  tbody tr:last-child {
    border-bottom: none;
  }

  tbody tr:hover {
    background-color: #faf9ff;
  }

  td {
    padding: 14px 22px;
    font-size: 13px;
  }

  /* User avatar + name + email */
  .user-cell {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .mini-avatar {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 800;
    color: white;
    flex-shrink: 0;
  }

  .user-full-name {
    font-weight: 700;
    font-size: 13px;
    color: var(--text-dark);
  }

  .user-email {
    font-size: 11px;
    color: var(--text-light);
    margin-top: 1px;
    font-family: 'Roboto Mono', monospace;
  }

  /* Role chip */
  .role-chip {
    padding: 4px 12px;
    border-radius: 8px;
    font-size: 11px;
    font-weight: 700;
    background-color: #f5f4ff;
    color: var(--purple);
    border: 2px solid var(--border-color);
    display: inline-block;
  }

  /* Status badge */
  .status-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
  }

  .status-pill.active  { background-color: #e8faf5; color: var(--green); border: 1.5px solid #b0eddf; }
  .status-pill.inactive{ background-color: #fdeaea; color: var(--red);   border: 1.5px solid #f5c6c6; }
  .status-pill.pending { background-color: #fff8e8; color: #e17a00;      border: 1.5px solid #f5dfa0; }

  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: currentColor;
  }

  /* Score bar */
  .score-track {
    background-color: #f0eeff;
    border-radius: 6px;
    height: 6px;
    width: 90px;
    overflow: hidden;
  }

  .score-fill {
    height: 100%;
    border-radius: 6px;
    background: linear-gradient(90deg, var(--purple), var(--pink));
  }

  .score-number {
    font-size: 11px;
    color: var(--text-light);
    margin-top: 4px;
    font-family: 'Roboto Mono', monospace;
  }

  /* Row action buttons (edit / view / delete) */
  .action-group {
    display: flex;
    gap: 6px;
  }

  .action-btn {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    cursor: pointer;
    border: 2px solid var(--border-color);
    background-color: #f9f9ff;
    color: var(--text-medium);
    transition: all 0.15s;
  }

  .action-btn:hover        { color: var(--purple); border-color: var(--purple-light); background-color: #ede9ff; }
  .action-btn.delete:hover { color: var(--red);    border-color: #f5c6c6;              background-color: #fdeaea; }
`;

// ─────────────────────────────────────────
//  DATA  (things shown on the dashboard)
// ─────────────────────────────────────────

// Sidebar navigation links
const navItems = [
  { id: "dashboard", icon: "🏠", label: "Dashboard",  section: "Main" },
  { id: "users",     icon: "👥", label: "Users",       section: "Main" },
  { id: "analytics", icon: "📊", label: "Analytics",   section: "Main" },
  { id: "orders",    icon: "🛒", label: "Orders",       section: "Main" },
  { id: "products",  icon: "📦", label: "Products",    section: "Manage" },
  { id: "reports",   icon: "📄", label: "Reports",     section: "Manage" },
  { id: "settings",  icon: "⚙️",  label: "Settings",   section: "System" },
  { id: "logs",      icon: "🗒️",  label: "Logs",        section: "System" },
];

// Top summary cards
const statsData = [
  { label: "Total Users",      value: "12,489", change: "+8.2%",  goingUp: true,  emoji: "👤" },
  { label: "Revenue",          value: "$48,300", change: "+14.5%", goingUp: true,  emoji: "💰" },
  { label: "Active Sessions",  value: "2,847",  change: "-3.1%",  goingUp: false, emoji: "🟢" },
  { label: "Conversion Rate",  value: "6.74%",  change: "+1.8%",  goingUp: true,  emoji: "🎯" },
];

// Bar chart data (monthly revenue bars)
const chartBars = [
  { month: "Jan", height: 55,  color: "#a29bfe" },
  { month: "Feb", height: 72,  color: "#a29bfe" },
  { month: "Mar", height: 48,  color: "#a29bfe" },
  { month: "Apr", height: 88,  color: "#fd79a8" },
  { month: "May", height: 63,  color: "#a29bfe" },
  { month: "Jun", height: 100, color: "#00cec9" },
  { month: "Jul", height: 78,  color: "#6c5ce7" },
];

// Recent activity feed
const activityFeed = [
  { dot: "#6c5ce7", message: <><strong>New user registered</strong> — sarah@example.com</>,  time: "2 min ago" },
  { dot: "#00b894", message: <><strong>Order #4821</strong> was completed successfully</>,       time: "14 min ago" },
  { dot: "#fd79a8", message: <><strong>Payment failed</strong> on invoice #INV-009</>,            time: "1 hr ago" },
  { dot: "#fdcb6e", message: <><strong>Role changed</strong> — james@corp.io is now Admin</>,    time: "3 hr ago" },
  { dot: "#00cec9", message: <><strong>System backup</strong> finished without errors</>,         time: "6 hr ago" },
];

// Users table rows
const usersData = [
  { name: "Sarah Chen",    email: "sarah@example.com",  role: "Admin",  status: "active",   joined: "Jan 2024", score: 92, avatarBg: "linear-gradient(135deg,#6c5ce7,#fd79a8)" },
  { name: "James Okafor",  email: "james@corp.io",       role: "Editor", status: "active",   joined: "Mar 2024", score: 76, avatarBg: "linear-gradient(135deg,#00cec9,#6c5ce7)" },
  { name: "Priya Sharma",  email: "priya@studio.in",     role: "Viewer", status: "pending",  joined: "May 2024", score: 45, avatarBg: "linear-gradient(135deg,#fdcb6e,#fd79a8)" },
  { name: "Tom Eriksson",  email: "tom@north.se",        role: "Editor", status: "inactive", joined: "Feb 2024", score: 60, avatarBg: "linear-gradient(135deg,#d63031,#fdcb6e)" },
  { name: "Amara Diallo",  email: "amara@mail.fr",       role: "Admin",  status: "active",   joined: "Apr 2024", score: 88, avatarBg: "linear-gradient(135deg,#fd79a8,#00cec9)" },
];

// Helper: get initials from a full name ("Sarah Chen" → "SC")
function getInitials(fullName) {
  return fullName
    .split(" ")
    .map(word => word[0])
    .join("");
}

// ─────────────────────────────────────────
//  MAIN COMPONENT
// ─────────────────────────────────────────
export default function AdminDashboard() {
  // Track whether the sidebar is collapsed (small) or expanded
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Track which nav item is currently selected
  const [activePage, setActivePage] = useState("dashboard");

  // Get unique section names in order (e.g. "Main", "Manage", "System")
  const sections = [...new Set(navItems.map(item => item.section))];

  return (
    <>
      {/* Inject the CSS styles */}
      <style>{styles}</style>

      <div className="layout">

        {/* ════════════════════════════════
            SIDEBAR (left navigation panel)
        ════════════════════════════════ */}
        <aside className={`sidebar ${sidebarCollapsed ? "collapsed" : ""}`}>

          {/* App name / logo */}
          <div className="logo-area">
            <div className="logo-icon">✨</div>
            <span className="logo-name">MyPanel</span>
          </div>

          {/* Navigation links, grouped by section */}
          <nav className="nav-menu">
            {sections.map(sectionName => (
              <div key={sectionName}>
                {/* Section heading */}
                <div className="nav-section-title">{sectionName}</div>

                {/* Buttons for this section */}
                {navItems
                  .filter(item => item.section === sectionName)
                  .map(item => (
                    <div
                      key={item.id}
                      className={`nav-button ${activePage === item.id ? "active" : ""}`}
                      onClick={() => setActivePage(item.id)}
                    >
                      <span className="nav-icon">{item.icon}</span>
                      <span className="nav-label">{item.label}</span>
                    </div>
                  ))}
              </div>
            ))}
          </nav>

          {/* Logged-in user info at the bottom */}
          <div className="user-profile">
            <div className="user-card">
              <div className="user-avatar">AC</div>
              <div>
                <div className="user-name">Admin Claude</div>
                <div className="user-role">Super Admin</div>
              </div>
            </div>
          </div>

        </aside>

        {/* ════════════════════════════════
            MAIN CONTENT (right side)
        ════════════════════════════════ */}
        <main className={`main-area ${sidebarCollapsed ? "collapsed" : ""}`}>

          {/* ── Top bar ── */}
          <header className="topbar">

            {/* Button to collapse / expand the sidebar */}
            <button
              className="toggle-btn"
              onClick={() => setSidebarCollapsed(prev => !prev)}
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {sidebarCollapsed ? "➡" : "⬅"}
            </button>

            {/* Title of the current page */}
            <span className="page-title">
              {navItems.find(item => item.id === activePage)?.label || "Dashboard"}
            </span>

            {/* Search bar */}
            <div className="search-bar">
              <span>🔍</span>
              <input placeholder="Search anything..." />
            </div>

            {/* Right-side icons */}
            <div className="topbar-right">
              <div className="icon-btn" title="Notifications">
                🔔
                <span className="notif-badge">3</span>
              </div>
              <div className="icon-btn" title="Settings">⚙️</div>
              <div className="user-avatar" style={{ width: 38, height: 38, fontSize: 13, cursor: "pointer", borderRadius: "50%" }}>
                AC
              </div>
            </div>

          </header>

          {/* ── Page content ── */}
          <div className="page-content">

            {/* === STAT CARDS === */}
            <div className="stats-row">
              {statsData.map((stat, index) => (
                <div className="stat-card" key={index}>
                  <span className="stat-emoji">{stat.emoji}</span>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-number">{stat.value}</div>
                  <div className={`stat-trend ${stat.goingUp ? "trend-up" : "trend-down"}`}>
                    {stat.goingUp ? "▲" : "▼"} {stat.change} vs last month
                  </div>
                </div>
              ))}
            </div>

            {/* === TWO PANELS: Chart + Activity === */}
            <div className="two-columns">

              {/* Bar chart panel */}
              <div className="card">
                <div className="card-header">
                  <span className="card-title">📈 Monthly Revenue</span>
                  <span className="card-tag">2024</span>
                </div>
                <div className="card-body">
                  <div className="bar-chart">
                    {chartBars.map((bar, index) => (
                      <div className="bar-column" key={index}>
                        <div
                          className="bar-fill"
                          style={{
                            height: bar.height + "px",
                            backgroundColor: bar.color,
                          }}
                          title={`${bar.month}: ${bar.height}K`}
                        />
                        <span className="bar-month">{bar.month}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Activity feed panel */}
              <div className="card">
                <div className="card-header">
                  <span className="card-title">📋 Recent Activity</span>
                  <span className="card-tag">🔴 Live</span>
                </div>
                <div className="card-body">
                  <div className="activity-list">
                    {activityFeed.map((item, index) => (
                      <div className="activity-item" key={index}>
                        {/* Coloured dot */}
                        <div
                          className="activity-dot"
                          style={{ backgroundColor: item.dot }}
                        />
                        <div>
                          <div className="activity-message">{item.message}</div>
                          <div className="activity-time">{item.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* === USERS TABLE === */}
            <div className="table-card">

              <div className="table-card-header">
                <span className="card-title">👥 Users Overview</span>
                <button className="add-user-btn">+ Add User</button>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Score</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {usersData.map((user, index) => (
                    <tr key={index}>

                      {/* Name + email column */}
                      <td>
                        <div className="user-cell">
                          <div
                            className="mini-avatar"
                            style={{ background: user.avatarBg }}
                          >
                            {getInitials(user.name)}
                          </div>
                          <div>
                            <div className="user-full-name">{user.name}</div>
                            <div className="user-email">{user.email}</div>
                          </div>
                        </div>
                      </td>

                      {/* Role */}
                      <td>
                        <span className="role-chip">{user.role}</span>
                      </td>

                      {/* Status */}
                      <td>
                        <span className={`status-pill ${user.status}`}>
                          <span className="status-dot" />
                          {/* Capitalise first letter: "active" → "Active" */}
                          {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                        </span>
                      </td>

                      {/* Join date */}
                      <td style={{ color: "var(--text-light)", fontSize: 12 }}>
                        {user.joined}
                      </td>

                      {/* Score progress bar */}
                      <td>
                        <div className="score-track">
                          <div
                            className="score-fill"
                            style={{ width: user.score + "%" }}
                          />
                        </div>
                        <div className="score-number">{user.score} / 100</div>
                      </td>

                      {/* Action buttons */}
                      <td>
                        <div className="action-group">
                          <div className="action-btn" title="Edit user">✏️</div>
                          <div className="action-btn" title="View profile">👁</div>
                          <div className="action-btn delete" title="Delete user">🗑</div>
                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>

            </div>
            {/* end users table */}

          </div>
          {/* end page content */}

        </main>
        {/* end main area */}

      </div>
      {/* end layout */}
    </>
  );
}