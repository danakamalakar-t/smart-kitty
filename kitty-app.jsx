import { useState, useEffect } from "react";

// ─── Emerald & Slate Design System ───────────────────────────────────────────
const COLORS = {
  emerald: "#059669",
  emeraldLight: "#10b981",
  emeraldDark: "#047857",
  slate900: "#0f172a",
  slate800: "#1e293b",
  slate700: "#334155",
  slate600: "#475569",
  slate400: "#94a3b8",
  slate200: "#e2e8f0",
  slate100: "#f1f5f9",
  white: "#ffffff",
  gold: "#f59e0b",
  red: "#ef4444",
  blue: "#3b82f6",
};

const style = {
  inject: `
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');
    
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Sora', sans-serif; background: #0f172a; color: #f1f5f9; }
    
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: #1e293b; }
    ::-webkit-scrollbar-thumb { background: #059669; border-radius: 2px; }
    
    @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
    @keyframes slideIn { from { transform: translateX(-20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes shimmer { 0% { background-position: -200px 0; } 100% { background-position: calc(200px + 100%) 0; } }
    @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes countUp { from { opacity: 0; transform: scale(0.8); } to { opacity: 1; transform: scale(1); } }
    
    .fade-in { animation: fadeIn 0.4s ease forwards; }
    .slide-in { animation: slideIn 0.35s ease forwards; }
    
    .glass {
      background: rgba(30, 41, 59, 0.85);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(5, 150, 105, 0.15);
    }
    
    .card {
      background: linear-gradient(135deg, #1e293b 0%, #162032 100%);
      border: 1px solid rgba(5, 150, 105, 0.2);
      border-radius: 16px;
      padding: 24px;
      transition: all 0.3s ease;
    }
    .card:hover { border-color: rgba(5, 150, 105, 0.5); transform: translateY(-2px); box-shadow: 0 8px 32px rgba(5, 150, 105, 0.15); }
    
    .btn-primary {
      background: linear-gradient(135deg, #059669, #047857);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 10px 20px;
      font-family: 'Sora', sans-serif;
      font-weight: 600;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .btn-primary:hover { background: linear-gradient(135deg, #10b981, #059669); transform: translateY(-1px); box-shadow: 0 4px 16px rgba(5, 150, 105, 0.4); }
    
    .btn-ghost {
      background: transparent;
      color: #94a3b8;
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 10px;
      padding: 10px 20px;
      font-family: 'Sora', sans-serif;
      font-weight: 500;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .btn-ghost:hover { border-color: rgba(5, 150, 105, 0.5); color: #10b981; }
    
    .btn-danger {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
      border: 1px solid rgba(239, 68, 68, 0.3);
      border-radius: 10px;
      padding: 8px 16px;
      font-family: 'Sora', sans-serif;
      font-weight: 600;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    .btn-danger:hover { background: rgba(239, 68, 68, 0.2); }

    .btn-gold {
      background: linear-gradient(135deg, #f59e0b, #d97706);
      color: white;
      border: none;
      border-radius: 10px;
      padding: 10px 20px;
      font-family: 'Sora', sans-serif;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .btn-gold:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(245, 158, 11, 0.4); }
    
    .input-field {
      background: rgba(15, 23, 42, 0.8);
      border: 1px solid rgba(5, 150, 105, 0.2);
      border-radius: 10px;
      padding: 12px 16px;
      color: #f1f5f9;
      font-family: 'Sora', sans-serif;
      font-size: 14px;
      width: 100%;
      outline: none;
      transition: all 0.2s ease;
    }
    .input-field:focus { border-color: #059669; box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1); }
    .input-field::placeholder { color: #475569; }
    
    .select-field {
      background: rgba(15, 23, 42, 0.8);
      border: 1px solid rgba(5, 150, 105, 0.2);
      border-radius: 10px;
      padding: 12px 16px;
      color: #f1f5f9;
      font-family: 'Sora', sans-serif;
      font-size: 14px;
      width: 100%;
      outline: none;
      transition: all 0.2s ease;
      appearance: none;
      cursor: pointer;
    }
    .select-field:focus { border-color: #059669; box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1); }
    
    .badge-active { background: rgba(5, 150, 105, 0.15); color: #10b981; border: 1px solid rgba(5, 150, 105, 0.3); border-radius: 20px; padding: 3px 10px; font-size: 11px; font-weight: 600; }
    .badge-stopped { background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); border-radius: 20px; padding: 3px 10px; font-size: 11px; font-weight: 600; }
    .badge-closed { background: rgba(148, 163, 184, 0.1); color: #94a3b8; border: 1px solid rgba(148, 163, 184, 0.2); border-radius: 20px; padding: 3px 10px; font-size: 11px; font-weight: 600; }
    
    .table-row { transition: background 0.15s ease; }
    .table-row:hover { background: rgba(5, 150, 105, 0.05); }
    
    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.2s ease;
      color: #94a3b8;
      font-weight: 500;
      font-size: 14px;
      border: 1px solid transparent;
    }
    .nav-item:hover { background: rgba(5, 150, 105, 0.08); color: #10b981; }
    .nav-item.active { background: rgba(5, 150, 105, 0.15); color: #10b981; border-color: rgba(5, 150, 105, 0.3); }
    
    .stat-card {
      background: linear-gradient(135deg, #1e293b, #162032);
      border-radius: 16px;
      padding: 20px;
      border: 1px solid rgba(5, 150, 105, 0.15);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }
    .stat-card::after {
      content: '';
      position: absolute;
      top: -50%;
      right: -30px;
      width: 100px;
      height: 160%;
      background: radial-gradient(circle, rgba(5,150,105,0.08) 0%, transparent 70%);
      border-radius: 50%;
    }
    
    .mono { font-family: 'JetBrains Mono', monospace; }
    
    .divider { height: 1px; background: rgba(5, 150, 105, 0.1); margin: 16px 0; }
    
    .modal-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.7);
      backdrop-filter: blur(4px);
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .modal-box {
      background: linear-gradient(135deg, #1e293b, #162032);
      border: 1px solid rgba(5, 150, 105, 0.3);
      border-radius: 20px;
      padding: 32px;
      width: 100%;
      max-width: 480px;
      animation: fadeIn 0.3s ease;
      max-height: 90vh;
      overflow-y: auto;
    }
    
    .winner-glow {
      box-shadow: 0 0 40px rgba(245, 158, 11, 0.4), 0 0 80px rgba(245, 158, 11, 0.1);
      border-color: rgba(245, 158, 11, 0.5) !important;
    }

    .progress-bar { background: rgba(5,150,105,0.1); border-radius: 20px; overflow: hidden; height: 6px; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, #059669, #10b981); border-radius: 20px; transition: width 0.8s ease; }
  `,
};

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const MOCK_GROUPS = [
  { id: "g1", group_name: "Gold Kitty A", kitty_amount: 50000, emi_amount: 1000, start_date: "2024-01-01", total_months: 50, draw_week: 2, draw_day: "Sunday", scheme_type: "Gold Scheme", status: "Active", members_count: 50 },
  { id: "g2", group_name: "Silver Kitty B", kitty_amount: 25000, emi_amount: 500, start_date: "2024-03-01", total_months: 25, draw_week: 1, draw_day: "Saturday", scheme_type: "Silver Scheme", status: "Active", members_count: 25 },
  { id: "g3", group_name: "Premium Gold", kitty_amount: 100000, emi_amount: 2000, start_date: "2023-06-01", total_months: 50, draw_week: 3, draw_day: "Sunday", scheme_type: "Gold Scheme", status: "Closed", members_count: 50 },
];

const MOCK_MEMBERS = [
  { id: "m1", member_name: "Rajesh Kumar", mobile: "9876543210", address: "MG Road, Pune", lucky_number: 7, group_id: "g1", join_date: "2024-01-01", total_paid: 15000, status: "Active" },
  { id: "m2", member_name: "Priya Sharma", mobile: "9823456789", address: "FC Road, Pune", lucky_number: 12, group_id: "g1", join_date: "2024-01-01", total_paid: 12000, status: "Active" },
  { id: "m3", member_name: "Amit Patel", mobile: "9012345678", address: "Kothrud, Pune", lucky_number: 23, group_id: "g2", join_date: "2024-03-01", total_paid: 3000, status: "Active" },
  { id: "m4", member_name: "Sunita Desai", mobile: "9765432100", address: "Hadapsar, Pune", lucky_number: 5, group_id: "g1", join_date: "2024-01-01", total_paid: 0, status: "Stopped" },
  { id: "m5", member_name: "Vikram Joshi", mobile: "9654321098", address: "Wakad, Pune", lucky_number: 33, group_id: "g2", join_date: "2024-03-01", total_paid: 2500, status: "Active" },
];

const MOCK_PAYMENTS = [
  { id: "p1", receipt_no: "RCP001", member_id: "m1", group_id: "g1", month_number: 1, amount: 1000, payment_mode: "Cash", payment_date: "2024-01-07", remarks: "" },
  { id: "p2", receipt_no: "RCP002", member_id: "m2", group_id: "g1", month_number: 1, amount: 1000, payment_mode: "UPI", payment_date: "2024-01-08", remarks: "GPay" },
  { id: "p3", receipt_no: "RCP003", member_id: "m1", group_id: "g1", month_number: 2, amount: 1000, payment_mode: "Cash", payment_date: "2024-02-06", remarks: "" },
  { id: "p4", receipt_no: "RCP004", member_id: "m3", group_id: "g2", month_number: 1, amount: 500, payment_mode: "UPI", payment_date: "2024-03-10", remarks: "PhonePe" },
  { id: "p5", receipt_no: "RCP005", member_id: "m2", group_id: "g1", month_number: 2, amount: 1000, payment_mode: "Cash", payment_date: "2024-02-09", remarks: "" },
];

const MOCK_DRAWS = [
  { id: "d1", group_id: "g1", month_number: 1, winner_member_id: "m2", prize_amount: 50000, draw_date: "2024-01-14" },
  { id: "d2", group_id: "g2", month_number: 1, winner_member_id: "m3", prize_amount: 25000, draw_date: "2024-03-16" },
];

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 18 }) => {
  const icons = {
    dashboard: "⊞", groups: "◈", members: "◉", payment: "◎", reports: "▦", draw: "★", logout: "⇥",
    add: "+", edit: "✎", delete: "✕", save: "✓", close: "✕", search: "⌕", filter: "⊟",
    rupee: "₹", phone: "☎", location: "◎", calendar: "▦", trophy: "★", warning: "⚠",
    check: "✓", arrow: "→", menu: "☰", bell: "◎", user: "◉", settings: "⚙",
    whatsapp: "◎", pdf: "◎", excel: "◎", refresh: "↻",
  };
  return <span style={{ fontSize: size, lineHeight: 1 }}>{icons[name] || "○"}</span>;
};

// ─── Helper ───────────────────────────────────────────────────────────────────
const fmt = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
const fmtDate = (d) => d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";
const nextReceipt = (payments) => `RCP${String(payments.length + 1).padStart(3, "0")}`;

// ═══════════════════════════════════════════════════════════════════════════════
// APP COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

export default function KittyApp() {
  const [screen, setScreen] = useState("login");
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [groups, setGroups] = useState(MOCK_GROUPS);
  const [members, setMembers] = useState(MOCK_MEMBERS);
  const [payments, setPayments] = useState(MOCK_PAYMENTS);
  const [draws, setDraws] = useState(MOCK_DRAWS);
  const [modal, setModal] = useState(null);
  const [drawResult, setDrawResult] = useState(null);
  const [loginForm, setLoginForm] = useState({ mobile: "", otp: "", step: "mobile" });
  const [userRole, setUserRole] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ── LOGIN SCREEN ─────────────────────────────────────────────────────────────
  if (screen === "login") {
    return (
      <>
        <style>{style.inject}</style>
        <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0f172a 0%, #0d1f15 50%, #0f172a 100%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
          {/* Background glow */}
          <div style={{ position: "absolute", top: "20%", left: "30%", width: 400, height: 400, background: "radial-gradient(circle, rgba(5,150,105,0.08) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: "10%", right: "20%", width: 300, height: 300, background: "radial-gradient(circle, rgba(5,150,105,0.05) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

          <div className="fade-in" style={{ width: "100%", maxWidth: 400, padding: 24 }}>
            {/* Logo */}
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div style={{ width: 72, height: 72, background: "linear-gradient(135deg, #059669, #047857)", borderRadius: 20, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 32, marginBottom: 16, boxShadow: "0 8px 32px rgba(5,150,105,0.3)" }}>
                ◈
              </div>
              <div style={{ fontSize: 26, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.5px" }}>SMART KITTY</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 4, fontWeight: 500 }}>Smart Solutions · Kitty Management</div>
            </div>

            {/* Card */}
            <div style={{ background: "linear-gradient(135deg, #1e293b, #162032)", border: "1px solid rgba(5,150,105,0.25)", borderRadius: 20, padding: 32 }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9", marginBottom: 6 }}>Welcome Back</div>
              <div style={{ fontSize: 13, color: "#64748b", marginBottom: 24 }}>Sign in with your mobile number</div>

              {loginForm.step === "mobile" ? (
                <>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Mobile Number</label>
                    <input className="input-field" type="tel" placeholder="Enter 10-digit mobile" maxLength={10} value={loginForm.mobile} onChange={e => setLoginForm(p => ({ ...p, mobile: e.target.value }))} />
                  </div>
                  <button className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "14px" }}
                    onClick={() => { if (loginForm.mobile.length === 10) setLoginForm(p => ({ ...p, step: "otp" })); }}>
                    Send OTP →
                  </button>
                </>
              ) : (
                <>
                  <div style={{ fontSize: 13, color: "#64748b", marginBottom: 16 }}>OTP sent to +91 {loginForm.mobile}</div>
                  <div style={{ marginBottom: 16 }}>
                    <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Enter OTP</label>
                    <input className="input-field mono" type="text" placeholder="Enter 4-digit OTP" maxLength={4} style={{ fontSize: 22, letterSpacing: 12, textAlign: "center" }} value={loginForm.otp} onChange={e => setLoginForm(p => ({ ...p, otp: e.target.value }))} />
                    <div style={{ fontSize: 11, color: "#10b981", marginTop: 8 }}>💡 Use OTP: 1234 for demo</div>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button className="btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={() => setLoginForm(p => ({ ...p, step: "mobile", otp: "" }))}>← Back</button>
                    <button className="btn-primary" style={{ flex: 2, justifyContent: "center" }}
                      onClick={() => {
                        if (loginForm.otp === "1234") {
                          const role = loginForm.mobile === "9999999999" ? "member" : "admin";
                          setUserRole(role);
                          setScreen("app");
                          showToast("Login successful! Welcome back.");
                        }
                      }}>
                      Verify & Login ✓
                    </button>
                  </div>
                </>
              )}

              <div style={{ marginTop: 20, padding: "12px 16px", background: "rgba(5,150,105,0.06)", borderRadius: 10, border: "1px solid rgba(5,150,105,0.15)" }}>
                <div style={{ fontSize: 11, color: "#64748b", fontWeight: 600, marginBottom: 4 }}>DEMO CREDENTIALS</div>
                <div style={{ fontSize: 12, color: "#94a3b8" }}>Admin: any 10-digit + OTP 1234</div>
                <div style={{ fontSize: 12, color: "#94a3b8" }}>Member: 9999999999 + OTP 1234</div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ── MAIN APP ─────────────────────────────────────────────────────────────────
  const getGroupName = (id) => groups.find(g => g.id === id)?.group_name || "—";
  const getMemberName = (id) => members.find(m => m.id === id)?.member_name || "—";

  const totalCollection = payments.reduce((a, p) => a + p.amount, 0);
  const thisMonthPayments = payments.filter(p => new Date(p.payment_date).getMonth() === new Date().getMonth());
  const thisMonthCollection = thisMonthPayments.reduce((a, p) => a + p.amount, 0);
  const activeMembers = members.filter(m => m.status === "Active").length;
  const unpaidCount = members.filter(m => m.status === "Active" && !payments.find(p => p.member_id === m.id && p.month_number === (draws.length + 1))).length;

  const navItems = [
    { key: "dashboard", label: "Dashboard", emoji: "⊞" },
    { key: "groups", label: "Kitty Groups", emoji: "◈" },
    { key: "members", label: "Members", emoji: "◉" },
    { key: "payment", label: "EMI Entry", emoji: "₹" },
    { key: "draw", label: "Draw", emoji: "★" },
    { key: "reports", label: "Reports", emoji: "▦" },
  ];

  const renderContent = () => {
    switch (activeNav) {
      // ── DASHBOARD ─────────────────────────────────────────────────────────────
      case "dashboard": return (
        <div className="fade-in">
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>Dashboard</div>
            <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>Overview · {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
          </div>

          {/* Stat Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
            {[
              { label: "Active Members", value: activeMembers, icon: "◉", color: "#10b981", sub: "Across all groups" },
              { label: "This Month", value: fmt(thisMonthCollection), icon: "₹", color: "#3b82f6", sub: `${thisMonthPayments.length} payments` },
              { label: "Unpaid Members", value: unpaidCount, icon: "⚠", color: "#ef4444", sub: "Pending this month" },
              { label: "Total Groups", value: groups.filter(g => g.status === "Active").length, icon: "◈", color: "#f59e0b", sub: "Active kitty groups" },
            ].map((s, i) => (
              <div key={i} className="stat-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: 12, color: "#64748b", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>{s.label}</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-1px" }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: s.color, marginTop: 4 }}>{s.sub}</div>
                  </div>
                  <div style={{ width: 44, height: 44, background: `rgba(${s.color === "#10b981" ? "16,185,129" : s.color === "#3b82f6" ? "59,130,246" : s.color === "#ef4444" ? "239,68,68" : "245,158,11"},0.1)`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: s.color }}>
                    {s.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity + Quick Actions */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
            {/* Recent Payments */}
            <div className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>Recent Payments</div>
                <button className="btn-ghost" style={{ fontSize: 12, padding: "6px 12px" }} onClick={() => setActiveNav("reports")}>View All →</button>
              </div>
              {payments.slice(-5).reverse().map(p => (
                <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(5,150,105,0.07)" }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9" }}>{getMemberName(p.member_id)}</div>
                    <div style={{ fontSize: 12, color: "#64748b" }}>{getGroupName(p.group_id)} · {fmtDate(p.payment_date)}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(p.amount)}</div>
                    <span style={{ fontSize: 11, background: p.payment_mode === "UPI" ? "rgba(59,130,246,0.1)" : "rgba(5,150,105,0.1)", color: p.payment_mode === "UPI" ? "#3b82f6" : "#10b981", padding: "2px 8px", borderRadius: 20, fontWeight: 600 }}>{p.payment_mode}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions + Recent Winners */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", marginBottom: 14 }}>Quick Actions</div>
                {[
                  { label: "New Payment", emoji: "₹", nav: "payment", color: "#059669" },
                  { label: "Add Member", emoji: "◉", nav: "members", color: "#3b82f6" },
                  { label: "Run Draw", emoji: "★", nav: "draw", color: "#f59e0b" },
                  { label: "Reports", emoji: "▦", nav: "reports", color: "#8b5cf6" },
                ].map((a, i) => (
                  <button key={i} onClick={() => setActiveNav(a.nav)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: "rgba(15,23,42,0.5)", border: "1px solid rgba(5,150,105,0.1)", borderRadius: 10, cursor: "pointer", marginBottom: 8, transition: "all 0.2s", color: "#94a3b8", fontFamily: "'Sora', sans-serif", fontSize: 13, fontWeight: 600 }}
                    onMouseOver={e => e.currentTarget.style.borderColor = a.color}
                    onMouseOut={e => e.currentTarget.style.borderColor = "rgba(5,150,105,0.1)"}>
                    <span style={{ color: a.color, fontSize: 16 }}>{a.emoji}</span> {a.label}
                  </button>
                ))}
              </div>

              <div className="card" style={{ padding: 20 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", marginBottom: 14 }}>🏆 Recent Winners</div>
                {draws.slice(-3).reverse().map(d => (
                  <div key={d.id} style={{ padding: "10px 0", borderBottom: "1px solid rgba(5,150,105,0.07)" }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#f59e0b" }}>{getMemberName(d.winner_member_id)}</div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>{getGroupName(d.group_id)} · Month {d.month_number}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(d.prize_amount)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

      // ── GROUPS ──────────────────────────────────────────────────────────────────
      case "groups": return (
        <div className="fade-in">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>Kitty Groups</div>
              <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>{groups.length} groups · {groups.filter(g => g.status === "Active").length} active</div>
            </div>
            <button className="btn-primary" onClick={() => setModal("addGroup")}>+ Add Group</button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
            {groups.map(g => (
              <div key={g.id} className="card" style={{ position: "relative" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <div style={{ fontSize: 17, fontWeight: 700, color: "#f1f5f9" }}>{g.group_name}</div>
                    <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{g.scheme_type}</div>
                  </div>
                  <span className={g.status === "Active" ? "badge-active" : "badge-closed"}>{g.status}</span>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                  {[
                    { label: "Kitty Amount", value: fmt(g.kitty_amount), color: "#10b981" },
                    { label: "Monthly EMI", value: fmt(g.emi_amount), color: "#3b82f6" },
                    { label: "Total Months", value: `${g.total_months} months`, color: "#f59e0b" },
                    { label: "Draw Day", value: `${g.draw_day}`, color: "#8b5cf6" },
                  ].map((item, i) => (
                    <div key={i} style={{ background: "rgba(15,23,42,0.5)", borderRadius: 10, padding: "10px 12px" }}>
                      <div style={{ fontSize: 11, color: "#64748b", fontWeight: 600, marginBottom: 4 }}>{item.label}</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: item.color }} className="mono">{item.value}</div>
                    </div>
                  ))}
                </div>

                {/* Progress */}
                <div style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#64748b", marginBottom: 6 }}>
                    <span>Members: {g.members_count}/{g.total_months}</span>
                    <span>{Math.round((g.members_count / g.total_months) * 100)}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(g.members_count / g.total_months) * 100}%` }} />
                  </div>
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn-ghost" style={{ flex: 1, justifyContent: "center", fontSize: 13 }}>✎ Edit</button>
                  <button className="btn-ghost" style={{ flex: 1, justifyContent: "center", fontSize: 13 }} onClick={() => setActiveNav("members")}>◉ Members</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

      // ── MEMBERS ─────────────────────────────────────────────────────────────────
      case "members": return (
        <div className="fade-in">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>Members</div>
              <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>{members.length} members · {activeMembers} active</div>
            </div>
            <button className="btn-primary" onClick={() => setModal("addMember")}>+ Add Member</button>
          </div>

          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(5,150,105,0.1)", display: "flex", gap: 12 }}>
              <input className="input-field" placeholder="⌕ Search members..." style={{ flex: 1 }} />
              <select className="select-field" style={{ width: 180 }}>
                <option>All Groups</option>
                {groups.map(g => <option key={g.id}>{g.group_name}</option>)}
              </select>
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(5,150,105,0.15)" }}>
                  {["Lucky #", "Member Name", "Mobile", "Group", "Total Paid", "Status", "Actions"].map(h => (
                    <th key={h} style={{ padding: "14px 16px", fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {members.map(m => (
                  <tr key={m.id} className="table-row" style={{ borderBottom: "1px solid rgba(5,150,105,0.06)" }}>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{ background: "rgba(5,150,105,0.1)", color: "#10b981", border: "1px solid rgba(5,150,105,0.3)", borderRadius: 8, padding: "4px 10px", fontSize: 13, fontWeight: 700 }} className="mono">#{m.lucky_number}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9" }}>{m.member_name}</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>📍 {m.address}</div>
                    </td>
                    <td style={{ padding: "14px 16px", fontSize: 13, color: "#94a3b8", fontFamily: "'JetBrains Mono'" }}>+91 {m.mobile}</td>
                    <td style={{ padding: "14px 16px", fontSize: 13, color: "#94a3b8" }}>{getGroupName(m.group_id)}</td>
                    <td style={{ padding: "14px 16px", fontSize: 14, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(m.total_paid)}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <span className={m.status === "Active" ? "badge-active" : "badge-stopped"}>{m.status}</span>
                    </td>
                    <td style={{ padding: "14px 16px" }}>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button className="btn-ghost" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => setModal({ type: "memberLedger", member: m })}>Ledger</button>
                        {m.status === "Active" && <button className="btn-danger" style={{ padding: "6px 12px", fontSize: 12 }}>Stop</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

      // ── PAYMENT ─────────────────────────────────────────────────────────────────
      case "payment": return (
        <div className="fade-in" style={{ maxWidth: 680 }}>
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>EMI Entry</div>
            <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>Record monthly payment · Next: {nextReceipt(payments)}</div>
          </div>

          <PaymentForm groups={groups} members={members} payments={payments} setPayments={setPayments} setMembers={setMembers} showToast={showToast} />

          {/* Recent Receipts */}
          <div className="card" style={{ marginTop: 24 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", marginBottom: 16 }}>Recent Receipts</div>
            {payments.slice(-5).reverse().map(p => (
              <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(5,150,105,0.07)" }}>
                <div>
                  <span className="mono" style={{ fontSize: 12, color: "#64748b" }}>{p.receipt_no} · </span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9" }}>{getMemberName(p.member_id)}</span>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{getGroupName(p.group_id)} · Month {p.month_number} · {fmtDate(p.payment_date)}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(p.amount)}</div>
                  <span style={{ fontSize: 11, background: "rgba(5,150,105,0.1)", color: "#10b981", padding: "2px 8px", borderRadius: 10 }}>{p.payment_mode}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

      // ── DRAW ────────────────────────────────────────────────────────────────────
      case "draw": return (
        <div className="fade-in" style={{ maxWidth: 700 }}>
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>Draw Management</div>
            <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>Run monthly lucky draw</div>
          </div>

          <DrawManager groups={groups} members={members} draws={draws} setDraws={setDraws} getMemberName={getMemberName} getGroupName={getGroupName} showToast={showToast} />

          {/* Past Draws */}
          <div className="card" style={{ marginTop: 24 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9", marginBottom: 16 }}>🏆 Draw History</div>
            {draws.length === 0 ? (
              <div style={{ textAlign: "center", color: "#64748b", padding: 24 }}>No draws conducted yet</div>
            ) : draws.map(d => (
              <div key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid rgba(5,150,105,0.07)" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b" }}>★ {getMemberName(d.winner_member_id)}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{getGroupName(d.group_id)} · Month {d.month_number} · {fmtDate(d.draw_date)}</div>
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#f59e0b" }} className="mono">{fmt(d.prize_amount)}</div>
              </div>
            ))}
          </div>
        </div>
      );

      // ── REPORTS ─────────────────────────────────────────────────────────────────
      case "reports": return (
        <div className="fade-in">
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>Reports</div>
            <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>Analytics & detailed reports</div>
          </div>

          {/* Summary */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 24 }}>
            {[
              { label: "Total Collection", value: fmt(totalCollection), color: "#10b981" },
              { label: "This Month", value: fmt(thisMonthCollection), color: "#3b82f6" },
              { label: "Total Receipts", value: payments.length, color: "#f59e0b" },
              { label: "Prize Given", value: fmt(draws.reduce((a, d) => a + d.prize_amount, 0)), color: "#8b5cf6" },
            ].map((s, i) => (
              <div key={i} style={{ background: "linear-gradient(135deg, #1e293b, #162032)", border: "1px solid rgba(5,150,105,0.15)", borderRadius: 14, padding: 18 }}>
                <div style={{ fontSize: 11, color: "#64748b", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>{s.label}</div>
                <div style={{ fontSize: 24, fontWeight: 800, color: s.color }} className="mono">{s.value}</div>
              </div>
            ))}
          </div>

          {/* Report Tabs */}
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(5,150,105,0.1)", display: "flex", gap: 8 }}>
              {["All Payments", "Paid Members", "Unpaid Members"].map(t => (
                <button key={t} className="btn-ghost" style={{ fontSize: 13, padding: "8px 16px" }}>{t}</button>
              ))}
              <div style={{ flex: 1 }} />
              <button className="btn-ghost" style={{ fontSize: 13, padding: "8px 14px" }}>📊 Export Excel</button>
              <button className="btn-ghost" style={{ fontSize: 13, padding: "8px 14px" }}>📄 PDF Report</button>
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(5,150,105,0.15)" }}>
                  {["Receipt No", "Member", "Group", "Month", "Amount", "Mode", "Date"].map(h => (
                    <th key={h} style={{ padding: "14px 16px", fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "left" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p.id} className="table-row" style={{ borderBottom: "1px solid rgba(5,150,105,0.06)" }}>
                    <td style={{ padding: "12px 16px" }}><span className="mono" style={{ fontSize: 13, color: "#94a3b8" }}>{p.receipt_no}</span></td>
                    <td style={{ padding: "12px 16px", fontSize: 14, fontWeight: 600, color: "#f1f5f9" }}>{getMemberName(p.member_id)}</td>
                    <td style={{ padding: "12px 16px", fontSize: 13, color: "#94a3b8" }}>{getGroupName(p.group_id)}</td>
                    <td style={{ padding: "12px 16px" }}><span className="mono" style={{ fontSize: 13, color: "#64748b" }}>M-{p.month_number}</span></td>
                    <td style={{ padding: "12px 16px", fontSize: 14, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(p.amount)}</td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ fontSize: 11, background: p.payment_mode === "UPI" ? "rgba(59,130,246,0.1)" : "rgba(5,150,105,0.1)", color: p.payment_mode === "UPI" ? "#3b82f6" : "#10b981", padding: "3px 8px", borderRadius: 20, fontWeight: 600 }}>{p.payment_mode}</span>
                    </td>
                    <td style={{ padding: "12px 16px", fontSize: 12, color: "#64748b" }}>{fmtDate(p.payment_date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

      default: return null;
    }
  };

  return (
    <>
      <style>{style.inject}</style>
      <div style={{ display: "flex", minHeight: "100vh", background: "#0f172a" }}>
        {/* Sidebar */}
        <div className="glass" style={{ width: sidebarOpen ? 240 : 68, minHeight: "100vh", padding: "24px 16px", display: "flex", flexDirection: "column", transition: "width 0.3s ease", flexShrink: 0, position: "sticky", top: 0, height: "100vh", overflowY: "auto" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, overflow: "hidden" }}>
            <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #059669, #047857)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, boxShadow: "0 4px 12px rgba(5,150,105,0.3)" }}>◈</div>
            {sidebarOpen && <div>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#f1f5f9", lineHeight: 1 }}>SMART KITTY</div>
              <div style={{ fontSize: 10, color: "#64748b", fontWeight: 500, marginTop: 2 }}>Kitty Management</div>
            </div>}
          </div>

          {/* Nav */}
          <nav style={{ flex: 1 }}>
            {navItems.map(item => (
              <div key={item.key} className={`nav-item ${activeNav === item.key ? "active" : ""}`}
                style={{ marginBottom: 4, justifyContent: sidebarOpen ? "flex-start" : "center", overflow: "hidden" }}
                onClick={() => setActiveNav(item.key)}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{item.emoji}</span>
                {sidebarOpen && <span>{item.label}</span>}
              </div>
            ))}
          </nav>

          {/* Bottom */}
          <div>
            <div className="divider" />
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 4px", marginBottom: 8 }}>
              <div style={{ width: 34, height: 34, background: "rgba(5,150,105,0.15)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, color: "#10b981", flexShrink: 0 }}>◉</div>
              {sidebarOpen && <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9" }}>Admin</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>{userRole === "admin" ? "Administrator" : "Member"}</div>
              </div>}
            </div>
            <div className="nav-item" onClick={() => { setScreen("login"); setLoginForm({ mobile: "", otp: "", step: "mobile" }); }} style={{ justifyContent: sidebarOpen ? "flex-start" : "center" }}>
              <span style={{ fontSize: 16 }}>⇥</span>
              {sidebarOpen && <span>Logout</span>}
            </div>
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, padding: "32px 28px", overflowY: "auto", maxWidth: "100%" }}>
          {/* Toggle sidebar */}
          <button onClick={() => setSidebarOpen(p => !p)} style={{ position: "absolute", top: 20, left: sidebarOpen ? 206 : 48, background: "rgba(5,150,105,0.15)", border: "1px solid rgba(5,150,105,0.3)", color: "#10b981", borderRadius: 8, width: 28, height: 28, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", transition: "left 0.3s" }}>
            {sidebarOpen ? "◁" : "▷"}
          </button>

          {renderContent()}
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", bottom: 24, right: 24, background: toast.type === "success" ? "linear-gradient(135deg, #059669, #047857)" : "linear-gradient(135deg, #ef4444, #dc2626)", color: "white", padding: "14px 20px", borderRadius: 14, fontSize: 14, fontWeight: 600, boxShadow: "0 8px 32px rgba(0,0,0,0.3)", zIndex: 999, animation: "fadeIn 0.3s ease", display: "flex", alignItems: "center", gap: 10 }}>
          <span>{toast.type === "success" ? "✓" : "⚠"}</span> {toast.msg}
        </div>
      )}

      {/* Modals */}
      {modal && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setModal(null); }}>
          {modal === "addGroup" && <AddGroupModal setGroups={setGroups} setModal={setModal} showToast={showToast} />}
          {modal === "addMember" && <AddMemberModal groups={groups} setMembers={setMembers} setModal={setModal} showToast={showToast} membersCount={members.length} />}
          {modal?.type === "memberLedger" && <MemberLedgerModal member={modal.member} payments={payments} getGroupName={getGroupName} setModal={setModal} fmt={fmt} fmtDate={fmtDate} />}
        </div>
      )}
    </>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function PaymentForm({ groups, members, payments, setPayments, setMembers, showToast }) {
  const [form, setForm] = useState({ group_id: "", member_id: "", month_number: "", amount: "", payment_mode: "Cash", remarks: "", payment_date: new Date().toISOString().split("T")[0] });
  const [saved, setSaved] = useState(false);
  const filteredMembers = members.filter(m => m.group_id === form.group_id && m.status === "Active");
  const selectedGroup = groups.find(g => g.id === form.group_id);

  const handleSave = () => {
    if (!form.group_id || !form.member_id || !form.month_number || !form.amount) { showToast("Please fill all required fields", "error"); return; }
    const newPayment = {
      id: `p${Date.now()}`, receipt_no: `RCP${String(payments.length + 1).padStart(3, "0")}`,
      member_id: form.member_id, group_id: form.group_id, month_number: Number(form.month_number),
      amount: Number(form.amount), payment_mode: form.payment_mode, payment_date: form.payment_date, remarks: form.remarks,
    };
    setPayments(p => [...p, newPayment]);
    setMembers(ms => ms.map(m => m.id === form.member_id ? { ...m, total_paid: m.total_paid + Number(form.amount) } : m));
    setSaved(true);
    showToast(`Receipt ${newPayment.receipt_no} saved successfully!`);
    setTimeout(() => { setSaved(false); setForm(f => ({ ...f, member_id: "", month_number: "", remarks: "" })); }, 2000);
  };

  return (
    <div className="card">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Select Group *</label>
          <select className="select-field" value={form.group_id} onChange={e => setForm(f => ({ ...f, group_id: e.target.value, member_id: "", amount: groups.find(g => g.id === e.target.value)?.emi_amount || "" }))}>
            <option value="">— Select Group —</option>
            {groups.filter(g => g.status === "Active").map(g => <option key={g.id} value={g.id}>{g.group_name}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Select Member *</label>
          <select className="select-field" value={form.member_id} onChange={e => setForm(f => ({ ...f, member_id: e.target.value }))}>
            <option value="">— Select Member —</option>
            {filteredMembers.map(m => <option key={m.id} value={m.id}>#{m.lucky_number} — {m.member_name}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Month Number *</label>
          <input className="input-field" type="number" min="1" placeholder="e.g. 5" value={form.month_number} onChange={e => setForm(f => ({ ...f, month_number: e.target.value }))} />
        </div>
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Amount (₹) *</label>
          <input className="input-field mono" type="number" placeholder="Auto-filled from group" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />
          {selectedGroup && <div style={{ fontSize: 11, color: "#10b981", marginTop: 4 }}>EMI: ₹{selectedGroup.emi_amount.toLocaleString()}</div>}
        </div>
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Payment Mode</label>
          <div style={{ display: "flex", gap: 8 }}>
            {["Cash", "UPI", "Cheque"].map(mode => (
              <button key={mode} onClick={() => setForm(f => ({ ...f, payment_mode: mode }))}
                style={{ flex: 1, padding: "12px 0", borderRadius: 10, border: `1px solid ${form.payment_mode === mode ? "#059669" : "rgba(5,150,105,0.2)"}`, background: form.payment_mode === mode ? "rgba(5,150,105,0.15)" : "rgba(15,23,42,0.8)", color: form.payment_mode === mode ? "#10b981" : "#64748b", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "'Sora', sans-serif", transition: "all 0.2s" }}>
                {mode}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Payment Date</label>
          <input className="input-field" type="date" value={form.payment_date} onChange={e => setForm(f => ({ ...f, payment_date: e.target.value }))} />
        </div>
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Remarks</label>
          <input className="input-field" placeholder="Optional notes..." value={form.remarks} onChange={e => setForm(f => ({ ...f, remarks: e.target.value }))} />
        </div>
      </div>

      <div className="divider" />

      <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
        <button className="btn-ghost" onClick={() => setForm({ group_id: "", member_id: "", month_number: "", amount: "", payment_mode: "Cash", remarks: "", payment_date: new Date().toISOString().split("T")[0] })}>↻ Reset</button>
        <button className="btn-primary" style={{ minWidth: 140, justifyContent: "center" }} onClick={handleSave}>
          {saved ? "✓ Saved!" : "💾 Save Receipt"}
        </button>
      </div>
    </div>
  );
}

function DrawManager({ groups, members, draws, setDraws, getMemberName, getGroupName, showToast }) {
  const [form, setForm] = useState({ group_id: "", month_number: "" });
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);

  const runDraw = () => {
    if (!form.group_id || !form.month_number) { showToast("Select group and month", "error"); return; }
    const eligible = members.filter(m => m.group_id === form.group_id && m.status === "Active" && !draws.find(d => d.winner_member_id === m.id && d.group_id === form.group_id));
    if (eligible.length === 0) { showToast("No eligible members for draw", "error"); return; }
    setSpinning(true);
    setWinner(null);
    let count = 0;
    const interval = setInterval(() => {
      const r = eligible[Math.floor(Math.random() * eligible.length)];
      setWinner({ ...r, preview: true });
      count++;
      if (count > 20) {
        clearInterval(interval);
        const finalWinner = eligible[Math.floor(Math.random() * eligible.length)];
        const group = groups.find(g => g.id === form.group_id);
        const newDraw = { id: `d${Date.now()}`, group_id: form.group_id, month_number: Number(form.month_number), winner_member_id: finalWinner.id, prize_amount: group?.kitty_amount || 0, draw_date: new Date().toISOString().split("T")[0] };
        setWinner({ ...finalWinner, draw: newDraw });
        setSpinning(false);
      }
    }, 100);
  };

  const confirmDraw = () => {
    if (!winner?.draw) return;
    setDraws(d => [...d, winner.draw]);
    showToast(`🎉 ${winner.member_name} wins ${new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(winner.draw.prize_amount)}!`);
    setWinner(null);
    setForm({ group_id: "", month_number: "" });
  };

  return (
    <div className="card">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Select Group</label>
          <select className="select-field" value={form.group_id} onChange={e => setForm(f => ({ ...f, group_id: e.target.value }))}>
            <option value="">— Select Group —</option>
            {groups.filter(g => g.status === "Active").map(g => <option key={g.id} value={g.id}>{g.group_name}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Month Number</label>
          <input className="input-field" type="number" min="1" placeholder="e.g. 3" value={form.month_number} onChange={e => setForm(f => ({ ...f, month_number: e.target.value }))} />
        </div>
      </div>

      {/* Winner Display */}
      {winner && (
        <div style={{ textAlign: "center", padding: 24, margin: "0 0 20px", background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 16, animation: spinning ? "pulse 0.3s infinite" : "fadeIn 0.5s ease" }} className={!spinning ? "winner-glow" : ""}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🏆</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: winner.preview ? "#94a3b8" : "#f59e0b", transition: "color 0.1s" }}>
            {winner.member_name}
          </div>
          {!spinning && winner.draw && (
            <>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>Lucky Number #{winner.lucky_number}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#10b981", marginTop: 12 }} className="mono">
                {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(winner.draw.prize_amount)}
              </div>
            </>
          )}
        </div>
      )}

      <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        {!winner?.draw ? (
          <button className="btn-gold" style={{ minWidth: 180, justifyContent: "center", padding: "14px 28px", fontSize: 15 }} onClick={runDraw} disabled={spinning}>
            {spinning ? "🎲 Drawing..." : "★ Run Lucky Draw"}
          </button>
        ) : (
          <>
            <button className="btn-ghost" onClick={() => setWinner(null)}>✕ Cancel</button>
            <button className="btn-gold" style={{ minWidth: 160, justifyContent: "center" }} onClick={confirmDraw}>✓ Confirm Winner</button>
          </>
        )}
      </div>
    </div>
  );
}

function AddGroupModal({ setGroups, setModal, showToast }) {
  const [form, setForm] = useState({ group_name: "", kitty_amount: "", emi_amount: "", start_date: "", total_months: "", draw_week: "", draw_day: "Sunday", scheme_type: "Gold Scheme" });
  const save = () => {
    if (!form.group_name || !form.kitty_amount) { showToast("Fill required fields", "error"); return; }
    setGroups(g => [...g, { ...form, id: `g${Date.now()}`, status: "Active", members_count: 0, kitty_amount: Number(form.kitty_amount), emi_amount: Number(form.emi_amount), total_months: Number(form.total_months), draw_week: Number(form.draw_week) }]);
    showToast("Group created successfully!");
    setModal(null);
  };
  return (
    <div className="modal-box">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9" }}>New Kitty Group</div>
        <button className="btn-ghost" style={{ padding: "6px 12px" }} onClick={() => setModal(null)}>✕</button>
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        {[["Group Name *", "group_name", "text", "e.g. Gold Kitty A"], ["Kitty Amount (₹) *", "kitty_amount", "number", "e.g. 50000"], ["Monthly EMI (₹)", "emi_amount", "number", "e.g. 1000"], ["Start Date", "start_date", "date", ""], ["Total Months", "total_months", "number", "e.g. 50"], ["Draw Week", "draw_week", "number", "1-4"]].map(([label, key, type, ph]) => (
          <div key={key}>
            <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>{label}</label>
            <input className="input-field" type={type} placeholder={ph} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
          </div>
        ))}
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>Draw Day</label>
          <select className="select-field" value={form.draw_day} onChange={e => setForm(f => ({ ...f, draw_day: e.target.value }))}>
            {["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
        <button className="btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={() => setModal(null)}>Cancel</button>
        <button className="btn-primary" style={{ flex: 2, justifyContent: "center" }} onClick={save}>✓ Create Group</button>
      </div>
    </div>
  );
}

function AddMemberModal({ groups, setMembers, setModal, showToast, membersCount }) {
  const [form, setForm] = useState({ member_name: "", mobile: "", address: "", lucky_number: "", group_id: "", join_date: new Date().toISOString().split("T")[0] });
  const save = () => {
    if (!form.member_name || !form.mobile || !form.group_id) { showToast("Fill required fields", "error"); return; }
    setMembers(m => [...m, { ...form, id: `m${Date.now()}`, lucky_number: Number(form.lucky_number), total_paid: 0, status: "Active" }]);
    showToast("Member added successfully!");
    setModal(null);
  };
  return (
    <div className="modal-box">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9" }}>Add New Member</div>
        <button className="btn-ghost" style={{ padding: "6px 12px" }} onClick={() => setModal(null)}>✕</button>
      </div>
      <div style={{ display: "grid", gap: 14 }}>
        {[["Member Name *", "member_name", "text", "Full name"], ["Mobile Number *", "mobile", "tel", "10-digit mobile"], ["Address", "address", "text", "Area, City"], ["Lucky Number", "lucky_number", "number", "e.g. 7"]].map(([label, key, type, ph]) => (
          <div key={key}>
            <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>{label}</label>
            <input className="input-field" type={type} placeholder={ph} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
          </div>
        ))}
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>Assign Group *</label>
          <select className="select-field" value={form.group_id} onChange={e => setForm(f => ({ ...f, group_id: e.target.value }))}>
            <option value="">— Select Group —</option>
            {groups.filter(g => g.status === "Active").map(g => <option key={g.id} value={g.id}>{g.group_name}</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 12, color: "#94a3b8", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>Join Date</label>
          <input className="input-field" type="date" value={form.join_date} onChange={e => setForm(f => ({ ...f, join_date: e.target.value }))} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
        <button className="btn-ghost" style={{ flex: 1, justifyContent: "center" }} onClick={() => setModal(null)}>Cancel</button>
        <button className="btn-primary" style={{ flex: 2, justifyContent: "center" }} onClick={save}>✓ Add Member</button>
      </div>
    </div>
  );
}

function MemberLedgerModal({ member, payments, getGroupName, setModal, fmt, fmtDate }) {
  const memberPayments = payments.filter(p => p.member_id === member.id);
  return (
    <div className="modal-box" style={{ maxWidth: 560 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9" }}>Member Ledger</div>
        <button className="btn-ghost" style={{ padding: "6px 12px" }} onClick={() => setModal(null)}>✕</button>
      </div>

      <div style={{ background: "rgba(5,150,105,0.06)", border: "1px solid rgba(5,150,105,0.15)", borderRadius: 14, padding: 16, marginBottom: 20 }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#f1f5f9" }}>{member.member_name}</div>
        <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>Lucky #: {member.lucky_number} · {getGroupName(member.group_id)}</div>
        <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 2 }}>📞 {member.mobile}</div>
        <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
          <div><div style={{ fontSize: 11, color: "#64748b" }}>TOTAL PAID</div><div style={{ fontSize: 20, fontWeight: 800, color: "#10b981" }} className="mono">{fmt(member.total_paid)}</div></div>
          <div><div style={{ fontSize: 11, color: "#64748b" }}>PAYMENTS</div><div style={{ fontSize: 20, fontWeight: 800, color: "#f1f5f9" }}>{memberPayments.length}</div></div>
        </div>
      </div>

      {memberPayments.length === 0 ? (
        <div style={{ textAlign: "center", color: "#64748b", padding: 24 }}>No payments recorded</div>
      ) : (
        <div style={{ maxHeight: 300, overflowY: "auto" }}>
          {memberPayments.map(p => (
            <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid rgba(5,150,105,0.07)" }}>
              <div>
                <span className="mono" style={{ fontSize: 12, color: "#64748b" }}>{p.receipt_no}</span>
                <div style={{ fontSize: 13, color: "#94a3b8" }}>Month {p.month_number} · {fmtDate(p.payment_date)}</div>
                {p.remarks && <div style={{ fontSize: 12, color: "#64748b" }}>{p.remarks}</div>}
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(p.amount)}</div>
                <span style={{ fontSize: 11, color: "#64748b" }}>{p.payment_mode}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <button className="btn-ghost" style={{ width: "100%", justifyContent: "center", marginTop: 20 }}>📄 Print Ledger</button>
    </div>
  );
}
