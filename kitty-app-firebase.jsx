import { useState, useEffect, useCallback } from "react";

// ─── Styles ───────────────────────────────────────────────────────────────────
const inject = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Sora', sans-serif; background: #0f172a; color: #f1f5f9; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #1e293b; } ::-webkit-scrollbar-thumb { background: #059669; border-radius: 2px; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes slideRight { from { transform: translateX(-16px); opacity:0; } to { transform: translateX(0); opacity:1; } }
  .fade-in { animation: fadeIn 0.4s ease forwards; }
  .glass { background: rgba(30,41,59,0.9); backdrop-filter: blur(14px); border: 1px solid rgba(5,150,105,0.18); }
  .card { background: linear-gradient(135deg,#1e293b,#162032); border:1px solid rgba(5,150,105,0.2); border-radius:16px; padding:22px; transition:all 0.3s; }
  .card:hover { border-color:rgba(5,150,105,0.45); transform:translateY(-2px); box-shadow:0 8px 28px rgba(5,150,105,0.12); }
  .btn-p { background:linear-gradient(135deg,#059669,#047857); color:#fff; border:none; border-radius:10px; padding:10px 20px; font-family:'Sora',sans-serif; font-weight:600; font-size:14px; cursor:pointer; transition:all 0.2s; display:inline-flex; align-items:center; gap:8px; }
  .btn-p:hover { background:linear-gradient(135deg,#10b981,#059669); transform:translateY(-1px); box-shadow:0 4px 16px rgba(5,150,105,0.38); }
  .btn-p:disabled { opacity:0.5; cursor:not-allowed; transform:none; }
  .btn-g { background:transparent; color:#94a3b8; border:1px solid rgba(148,163,184,0.2); border-radius:10px; padding:10px 18px; font-family:'Sora',sans-serif; font-weight:500; font-size:14px; cursor:pointer; transition:all 0.2s; display:inline-flex; align-items:center; gap:8px; }
  .btn-g:hover { border-color:rgba(5,150,105,0.5); color:#10b981; }
  .btn-gold { background:linear-gradient(135deg,#f59e0b,#d97706); color:#fff; border:none; border-radius:10px; padding:10px 20px; font-family:'Sora',sans-serif; font-weight:700; font-size:14px; cursor:pointer; transition:all 0.2s; display:inline-flex; align-items:center; gap:8px; }
  .btn-gold:hover { transform:translateY(-1px); box-shadow:0 4px 16px rgba(245,158,11,0.38); }
  .inp { background:rgba(15,23,42,0.8); border:1px solid rgba(5,150,105,0.2); border-radius:10px; padding:11px 15px; color:#f1f5f9; font-family:'Sora',sans-serif; font-size:14px; width:100%; outline:none; transition:all 0.2s; }
  .inp:focus { border-color:#059669; box-shadow:0 0 0 3px rgba(5,150,105,0.1); }
  .inp::placeholder { color:#475569; }
  .sel { background:rgba(15,23,42,0.8); border:1px solid rgba(5,150,105,0.2); border-radius:10px; padding:11px 15px; color:#f1f5f9; font-family:'Sora',sans-serif; font-size:14px; width:100%; outline:none; transition:all 0.2s; cursor:pointer; }
  .sel:focus { border-color:#059669; }
  .na { display:flex; align-items:center; gap:11px; padding:11px 14px; border-radius:12px; cursor:pointer; transition:all 0.2s; color:#94a3b8; font-weight:500; font-size:14px; border:1px solid transparent; margin-bottom:3px; }
  .na:hover { background:rgba(5,150,105,0.08); color:#10b981; }
  .na.act { background:rgba(5,150,105,0.15); color:#10b981; border-color:rgba(5,150,105,0.28); }
  .ba { background:rgba(5,150,105,0.12); color:#10b981; border:1px solid rgba(5,150,105,0.28); border-radius:20px; padding:2px 10px; font-size:11px; font-weight:700; }
  .bs { background:rgba(239,68,68,0.1); color:#ef4444; border:1px solid rgba(239,68,68,0.28); border-radius:20px; padding:2px 10px; font-size:11px; font-weight:700; }
  .bc { background:rgba(148,163,184,0.1); color:#94a3b8; border:1px solid rgba(148,163,184,0.2); border-radius:20px; padding:2px 10px; font-size:11px; font-weight:700; }
  .tr:hover { background:rgba(5,150,105,0.04); }
  .mo { position:fixed; inset:0; background:rgba(0,0,0,0.75); backdrop-filter:blur(5px); z-index:200; display:flex; align-items:center; justify-content:center; padding:20px; }
  .mb { background:linear-gradient(135deg,#1e293b,#162032); border:1px solid rgba(5,150,105,0.32); border-radius:20px; padding:30px; width:100%; max-width:480px; animation:fadeIn 0.3s; max-height:90vh; overflow-y:auto; }
  .mono { font-family:'JetBrains Mono',monospace; }
  .div { height:1px; background:rgba(5,150,105,0.1); margin:14px 0; }
  .pb { background:rgba(5,150,105,0.08); border-radius:20px; overflow:hidden; height:5px; } .pf { height:100%; background:linear-gradient(90deg,#059669,#10b981); border-radius:20px; transition:width 0.8s; }
  .codeblock { background:#0d1117; border:1px solid rgba(5,150,105,0.3); border-left:4px solid #059669; border-radius:10px; padding:16px 20px; font-family:'JetBrains Mono',monospace; font-size:12px; color:#d1fae5; line-height:1.7; overflow-x:auto; white-space:pre; }
  .tab { padding:8px 16px; border-radius:8px; cursor:pointer; font-size:13px; font-weight:600; border:1px solid transparent; transition:all 0.2s; font-family:'Sora',sans-serif; }
  .tab.on { background:rgba(5,150,105,0.15); color:#10b981; border-color:rgba(5,150,105,0.3); }
  .tab.off { color:#64748b; background:transparent; } .tab.off:hover { color:#94a3b8; }
  .chip { display:inline-flex; align-items:center; gap:6px; padding:4px 12px; border-radius:20px; font-size:12px; font-weight:600; }
  .chip-g { background:rgba(5,150,105,0.1); color:#10b981; border:1px solid rgba(5,150,105,0.25); }
  .chip-b { background:rgba(59,130,246,0.1); color:#3b82f6; border:1px solid rgba(59,130,246,0.25); }
  .chip-y { background:rgba(245,158,11,0.1); color:#f59e0b; border:1px solid rgba(245,158,11,0.25); }
  .chip-r { background:rgba(239,68,68,0.1); color:#ef4444; border:1px solid rgba(239,68,68,0.25); }
  .toast { position:fixed; bottom:24px; right:24px; padding:13px 20px; border-radius:14px; font-size:14px; font-weight:600; box-shadow:0 8px 32px rgba(0,0,0,0.3); z-index:999; animation:fadeIn 0.3s; display:flex; align-items:center; gap:10px; color:#fff; max-width:340px; }
`;

const fmt = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
const fmtDate = (d) => d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : "—";

// ─── Firebase Service Layer ───────────────────────────────────────────────────
// In production, replace this entire section with real Firebase SDK calls.
// See the Implementation Guide PDF for exact code.
const FirebaseService = {
  // config shown for reference — replace with your project values
  _config: {
    apiKey: "YOUR_API_KEY",
    authDomain: "smartkittyapp.firebaseapp.com",
    projectId: "smartkittyapp",
    storageBucket: "smartkittyapp.appspot.com",
  },

  // ── Auth ─────────────────────────────────────────────────────────────────
  sendOTP: async (mobile) => {
    // Production: signInWithPhoneNumber(auth, '+91'+mobile, recaptchaVerifier)
    console.log(`[Firebase Auth] Sending OTP to +91${mobile}`);
    return { success: true };
  },
  verifyOTP: async (mobile, otp) => {
    // Production: confirmationResult.confirm(otp)
    if (otp !== "1234") throw new Error("Invalid OTP");
    const isAdmin = mobile !== "9999999999";
    return { uid: `uid_${Date.now()}`, role: isAdmin ? "admin" : "member" };
  },

  // ── Firestore ─────────────────────────────────────────────────────────────
  getGroups: async () => {
    // Production: getDocs(query(collection(db,'kitty_groups'), where('status','==','Active')))
    return SEED_GROUPS;
  },
  addGroup: async (data) => {
    // Production: addDoc(collection(db,'kitty_groups'), {...data, created_at: serverTimestamp()})
    return { ...data, id: `g${Date.now()}`, members_count: 0 };
  },
  getMembers: async () => {
    // Production: getDocs(collection(db,'members'))
    return SEED_MEMBERS;
  },
  addMember: async (data) => {
    // Production: addDoc(collection(db,'members'), {...data, total_paid:0, status:'Active'})
    return { ...data, id: `m${Date.now()}`, total_paid: 0 };
  },
  getPayments: async () => {
    // Production: getDocs(collection(db,'payments'))
    return SEED_PAYMENTS;
  },
  savePayment: async (data, payments, memberId) => {
    // Production: Firestore batch write — atomic payment + member.total_paid update
    // const batch = writeBatch(db);
    // const payRef = doc(collection(db,'payments'));
    // batch.set(payRef, {...data, receipt_no: 'RCP'+padded});
    // batch.update(doc(db,'members',memberId), {total_paid: increment(data.amount)});
    // await batch.commit();
    const receiptNo = `RCP${String(payments.length + 1).padStart(3, "0")}`;
    return { ...data, id: `p${Date.now()}`, receipt_no: receiptNo };
  },
  getDraws: async () => {
    // Production: getDocs(collection(db,'draws'))
    return SEED_DRAWS;
  },
  saveDraw: async (data) => {
    // Production: addDoc(collection(db,'draws'), {...data, conducted_by: auth.currentUser.uid})
    return { ...data, id: `d${Date.now()}` };
  },
};

// ─── Seed Data ────────────────────────────────────────────────────────────────
const SEED_GROUPS = [
  { id: "g1", group_name: "Gold Kitty A", kitty_amount: 50000, emi_amount: 1000, start_date: "2024-01-01", total_months: 50, draw_week: 2, draw_day: "Sunday", scheme_type: "Gold Scheme", status: "Active", members_count: 50 },
  { id: "g2", group_name: "Silver Kitty B", kitty_amount: 25000, emi_amount: 500, start_date: "2024-03-01", total_months: 25, draw_week: 1, draw_day: "Saturday", scheme_type: "Silver Scheme", status: "Active", members_count: 25 },
  { id: "g3", group_name: "Premium Gold", kitty_amount: 100000, emi_amount: 2000, start_date: "2023-06-01", total_months: 50, draw_week: 3, draw_day: "Sunday", scheme_type: "Gold Scheme", status: "Closed", members_count: 50 },
];
const SEED_MEMBERS = [
  { id: "m1", member_name: "Rajesh Kumar", mobile: "9876543210", address: "MG Road, Pune", lucky_number: 7, group_id: "g1", join_date: "2024-01-01", total_paid: 15000, status: "Active" },
  { id: "m2", member_name: "Priya Sharma", mobile: "9823456789", address: "FC Road, Pune", lucky_number: 12, group_id: "g1", join_date: "2024-01-01", total_paid: 12000, status: "Active" },
  { id: "m3", member_name: "Amit Patel", mobile: "9012345678", address: "Kothrud, Pune", lucky_number: 23, group_id: "g2", join_date: "2024-03-01", total_paid: 3000, status: "Active" },
  { id: "m4", member_name: "Sunita Desai", mobile: "9765432100", address: "Hadapsar, Pune", lucky_number: 5, group_id: "g1", join_date: "2024-01-01", total_paid: 0, status: "Stopped" },
  { id: "m5", member_name: "Vikram Joshi", mobile: "9654321098", address: "Wakad, Pune", lucky_number: 33, group_id: "g2", join_date: "2024-03-01", total_paid: 2500, status: "Active" },
];
const SEED_PAYMENTS = [
  { id: "p1", receipt_no: "RCP001", member_id: "m1", group_id: "g1", month_number: 1, amount: 1000, payment_mode: "Cash", payment_date: "2024-01-07", remarks: "" },
  { id: "p2", receipt_no: "RCP002", member_id: "m2", group_id: "g1", month_number: 1, amount: 1000, payment_mode: "UPI", payment_date: "2024-01-08", remarks: "GPay" },
  { id: "p3", receipt_no: "RCP003", member_id: "m1", group_id: "g1", month_number: 2, amount: 1000, payment_mode: "Cash", payment_date: "2024-02-06", remarks: "" },
  { id: "p4", receipt_no: "RCP004", member_id: "m3", group_id: "g2", month_number: 1, amount: 500, payment_mode: "UPI", payment_date: "2024-03-10", remarks: "PhonePe" },
  { id: "p5", receipt_no: "RCP005", member_id: "m2", group_id: "g1", month_number: 2, amount: 1000, payment_mode: "Cash", payment_date: "2024-02-09", remarks: "" },
];
const SEED_DRAWS = [
  { id: "d1", group_id: "g1", month_number: 1, winner_member_id: "m2", prize_amount: 50000, draw_date: "2024-01-14" },
  { id: "d2", group_id: "g2", month_number: 1, winner_member_id: "m3", prize_amount: 25000, draw_date: "2024-03-16" },
];

// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("login");
  const [nav, setNav] = useState("dashboard");
  const [sideOpen, setSideOpen] = useState(true);
  const [groups, setGroups] = useState([]);
  const [members, setMembers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [draws, setDraws] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(null);
  const [loginForm, setLoginForm] = useState({ mobile: "", otp: "", step: "mobile", sending: false });
  const [activeTab, setActiveTab] = useState("firebase");

  const showToast = (msg, type = "success") => { setToast({ msg, type }); setTimeout(() => setToast(null), 3500); };

  // Load data from Firebase on mount
  useEffect(() => {
    if (screen !== "app") return;
    (async () => {
      setLoading(true);
      const [g, m, p, d] = await Promise.all([
        FirebaseService.getGroups(), FirebaseService.getMembers(),
        FirebaseService.getPayments(), FirebaseService.getDraws()
      ]);
      setGroups(g); setMembers(m); setPayments(p); setDraws(d);
      setLoading(false);
    })();
  }, [screen]);

  const gName = (id) => groups.find(g => g.id === id)?.group_name || "—";
  const mName = (id) => members.find(m => m.id === id)?.member_name || "—";

  // ── LOGIN ─────────────────────────────────────────────────────────────────
  if (screen === "login") return (
    <>
      <style>{inject}</style>
      <div style={{ minHeight: "100vh", background: "linear-gradient(140deg,#0f172a 0%,#0a1f12 60%,#0f172a 100%)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "15%", left: "25%", width: 500, height: 500, background: "radial-gradient(circle,rgba(5,150,105,0.07) 0%,transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div className="fade-in" style={{ width: "100%", maxWidth: 400, padding: 24 }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ width: 68, height: 68, background: "linear-gradient(135deg,#059669,#047857)", borderRadius: 18, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 30, marginBottom: 14, boxShadow: "0 8px 30px rgba(5,150,105,0.3)" }}>◈</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.5px" }}>SMART KITTY</div>
            <div style={{ fontSize: 12, color: "#64748b", marginTop: 3, fontWeight: 500 }}>Smart Solutions · Kitty Management · Firebase Powered</div>
          </div>
          <div style={{ background: "linear-gradient(135deg,#1e293b,#162032)", border: "1px solid rgba(5,150,105,0.25)", borderRadius: 20, padding: 28 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: "#f1f5f9", marginBottom: 4 }}>Sign In</div>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 20 }}>Mobile OTP · Powered by Firebase Auth</div>

            {loginForm.step === "mobile" ? (
              <>
                <label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: 7 }}>Mobile Number</label>
                <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                  <div style={{ background: "rgba(15,23,42,0.8)", border: "1px solid rgba(5,150,105,0.2)", borderRadius: 10, padding: "11px 14px", color: "#94a3b8", fontSize: 14, fontWeight: 600 }}>+91</div>
                  <input className="inp" type="tel" placeholder="10-digit mobile" maxLength={10} value={loginForm.mobile} onChange={e => setLoginForm(p => ({ ...p, mobile: e.target.value }))} />
                </div>
                <button className="btn-p" style={{ width: "100%", justifyContent: "center", padding: "13px" }} disabled={loginForm.sending}
                  onClick={async () => {
                    if (loginForm.mobile.length !== 10) { showToast("Enter valid 10-digit mobile", "error"); return; }
                    setLoginForm(p => ({ ...p, sending: true }));
                    await FirebaseService.sendOTP(loginForm.mobile);
                    setLoginForm(p => ({ ...p, step: "otp", sending: false }));
                  }}>
                  {loginForm.sending ? "Sending..." : "Send OTP →"}
                </button>
              </>
            ) : (
              <>
                <div style={{ background: "rgba(5,150,105,0.06)", border: "1px solid rgba(5,150,105,0.15)", borderRadius: 10, padding: "10px 14px", marginBottom: 16, fontSize: 12, color: "#94a3b8" }}>
                  📱 OTP sent to +91 {loginForm.mobile} via Firebase SMS
                </div>
                <label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: 7 }}>Enter OTP</label>
                <input className="inp mono" type="text" placeholder="Enter OTP" maxLength={6} style={{ fontSize: 24, letterSpacing: 14, textAlign: "center", marginBottom: 16 }} value={loginForm.otp} onChange={e => setLoginForm(p => ({ ...p, otp: e.target.value }))} />
                <div style={{ fontSize: 11, color: "#10b981", marginBottom: 14 }}>💡 Demo OTP: 1234</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn-g" style={{ flex: 1, justifyContent: "center" }} onClick={() => setLoginForm(p => ({ ...p, step: "mobile", otp: "" }))}>← Back</button>
                  <button className="btn-p" style={{ flex: 2, justifyContent: "center" }}
                    onClick={async () => {
                      try {
                        const { uid, role } = await FirebaseService.verifyOTP(loginForm.mobile, loginForm.otp);
                        setUser({ uid, mobile: loginForm.mobile, role });
                        setScreen("app");
                        showToast("Welcome back! Firebase connected.");
                      } catch (e) { showToast("Invalid OTP. Try 1234 for demo.", "error"); }
                    }}>
                    Verify & Login ✓
                  </button>
                </div>
              </>
            )}

            <div style={{ marginTop: 18, padding: "10px 14px", background: "rgba(5,150,105,0.05)", borderRadius: 10, border: "1px solid rgba(5,150,105,0.12)" }}>
              <div style={{ fontSize: 10, color: "#64748b", fontWeight: 700, marginBottom: 3 }}>DEMO ACCESS</div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>Admin: any number + OTP 1234</div>
              <div style={{ fontSize: 11, color: "#94a3b8" }}>Member: 9999999999 + OTP 1234</div>
            </div>
          </div>
        </div>
        {toast && <div className="toast" style={{ background: toast.type === "success" ? "linear-gradient(135deg,#059669,#047857)" : "linear-gradient(135deg,#ef4444,#dc2626)" }}>{toast.type === "success" ? "✓" : "⚠"} {toast.msg}</div>}
      </div>
    </>
  );

  // ── MAIN APP ──────────────────────────────────────────────────────────────
  const totalCollection = payments.reduce((a, p) => a + p.amount, 0);
  const thisMonth = payments.filter(p => new Date(p.payment_date).getMonth() === new Date().getMonth());
  const thisMonthTotal = thisMonth.reduce((a, p) => a + p.amount, 0);
  const activeMembers = members.filter(m => m.status === "Active").length;

  const navItems = [
    { key: "dashboard", e: "⊞", label: "Dashboard" },
    { key: "firebase", e: "🔥", label: "Firebase Setup" },
    { key: "groups", e: "◈", label: "Kitty Groups" },
    { key: "members", e: "◉", label: "Members" },
    { key: "payment", e: "₹", label: "EMI Entry" },
    { key: "draw", e: "★", label: "Draw" },
    { key: "reports", e: "▦", label: "Reports" },
  ];

  const renderContent = () => {
    if (loading) return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: 300, gap: 16 }}>
        <div style={{ width: 40, height: 40, border: "3px solid rgba(5,150,105,0.2)", borderTopColor: "#059669", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
        <div style={{ color: "#64748b", fontSize: 14 }}>Loading from Firebase...</div>
      </div>
    );

    switch (nav) {
      case "dashboard": return <DashboardScreen groups={groups} members={members} payments={payments} draws={draws} setNav={setNav} thisMonthTotal={thisMonthTotal} totalCollection={totalCollection} activeMembers={activeMembers} gName={gName} mName={mName} />;
      case "firebase": return <FirebaseSetupScreen />;
      case "groups": return <GroupsScreen groups={groups} setGroups={setGroups} setModal={setModal} showToast={showToast} FirebaseService={FirebaseService} />;
      case "members": return <MembersScreen members={members} setMembers={setMembers} groups={groups} setModal={setModal} showToast={showToast} gName={gName} />;
      case "payment": return <PaymentScreen groups={groups} members={members} payments={payments} setPayments={setPayments} setMembers={setMembers} showToast={showToast} gName={gName} mName={mName} FirebaseService={FirebaseService} />;
      case "draw": return <DrawScreen groups={groups} members={members} draws={draws} setDraws={setDraws} gName={gName} mName={mName} showToast={showToast} FirebaseService={FirebaseService} />;
      case "reports": return <ReportsScreen payments={payments} members={members} groups={groups} draws={draws} gName={gName} mName={mName} totalCollection={totalCollection} thisMonthTotal={thisMonthTotal} />;
      default: return null;
    }
  };

  return (
    <>
      <style>{inject}</style>
      <div style={{ display: "flex", minHeight: "100vh", background: "#0f172a" }}>
        {/* Sidebar */}
        <div className="glass" style={{ width: sideOpen ? 230 : 64, minHeight: "100vh", padding: "20px 12px", display: "flex", flexDirection: "column", transition: "width 0.3s", flexShrink: 0, position: "sticky", top: 0, height: "100vh", overflowY: "auto", overflowX: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28, overflow: "hidden", flexShrink: 0 }}>
            <div style={{ width: 38, height: 38, background: "linear-gradient(135deg,#059669,#047857)", borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0, boxShadow: "0 4px 10px rgba(5,150,105,0.28)" }}>◈</div>
            {sideOpen && <div><div style={{ fontSize: 14, fontWeight: 800, color: "#f1f5f9", lineHeight: 1 }}>SMART KITTY</div><div style={{ fontSize: 10, color: "#64748b", marginTop: 1 }}>Firebase Edition</div></div>}
          </div>
          <nav style={{ flex: 1 }}>
            {navItems.map(item => (
              <div key={item.key} className={`na ${nav === item.key ? "act" : ""}`} style={{ justifyContent: sideOpen ? "flex-start" : "center" }} onClick={() => setNav(item.key)}>
                <span style={{ fontSize: 17, flexShrink: 0 }}>{item.e}</span>
                {sideOpen && <span>{item.label}</span>}
                {sideOpen && item.key === "firebase" && <span style={{ marginLeft: "auto", fontSize: 9, background: "#059669", color: "#fff", padding: "1px 6px", borderRadius: 4, fontWeight: 700 }}>NEW</span>}
              </div>
            ))}
          </nav>
          <div>
            <div className="div" />
            {sideOpen && user && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 4px", marginBottom: 6 }}>
                <div style={{ width: 32, height: 32, background: "rgba(5,150,105,0.15)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "#10b981", flexShrink: 0 }}>◉</div>
                <div><div style={{ fontSize: 12, fontWeight: 600, color: "#f1f5f9" }}>{user.role === "admin" ? "Admin" : "Member"}</div><div style={{ fontSize: 10, color: "#64748b" }} className="mono">{user.mobile}</div></div>
              </div>
            )}
            <div className="na" onClick={() => { setScreen("login"); setUser(null); }} style={{ justifyContent: sideOpen ? "flex-start" : "center" }}>
              <span style={{ fontSize: 15 }}>⇥</span>{sideOpen && <span>Logout</span>}
            </div>
          </div>
        </div>

        {/* Toggle */}
        <button onClick={() => setSideOpen(p => !p)} style={{ position: "fixed", top: 18, left: sideOpen ? 196 : 42, background: "rgba(5,150,105,0.15)", border: "1px solid rgba(5,150,105,0.3)", color: "#10b981", borderRadius: 7, width: 26, height: 26, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center", transition: "left 0.3s", zIndex: 50 }}>
          {sideOpen ? "◁" : "▷"}
        </button>

        {/* Main Content */}
        <div style={{ flex: 1, padding: "28px 24px", overflowY: "auto" }}>
          {renderContent()}
        </div>
      </div>

      {toast && <div className="toast" style={{ background: toast.type === "success" ? "linear-gradient(135deg,#059669,#047857)" : "linear-gradient(135deg,#ef4444,#dc2626)" }}>{toast.type === "success" ? "✓" : "⚠"} {toast.msg}</div>}

      {modal && (
        <div className="mo" onClick={e => { if (e.target === e.currentTarget) setModal(null); }}>
          {modal.type === "addGroup" && <AddGroupModal setGroups={setGroups} setModal={setModal} showToast={showToast} FirebaseService={FirebaseService} />}
          {modal.type === "addMember" && <AddMemberModal groups={groups} setMembers={setMembers} setModal={setModal} showToast={showToast} />}
          {modal.type === "ledger" && <LedgerModal member={modal.member} payments={payments} gName={gName} setModal={setModal} />}
        </div>
      )}
    </>
  );
}

// ─── FIREBASE SETUP SCREEN (the new key feature) ──────────────────────────────
function FirebaseSetupScreen() {
  const [step, setStep] = useState(0);
  const tabs = ["Firebase Config", "Auth (OTP)", "Firestore CRUD", "Security Rules", "WhatsApp API"];

  const codeMap = {
    "Firebase Config": `// 1. Install Firebase
npm install firebase

// 2. firebaseConfig.js — Replace with YOUR project values
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "smartkittyapp.firebaseapp.com",
  projectId: "smartkittyapp",
  storageBucket: "smartkittyapp.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const app  = initializeApp(firebaseConfig);
export const db   = getFirestore(app);
export const auth = getAuth(app);`,

    "Auth (OTP)": `import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth, db } from './firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

// STEP 1: Initialize reCAPTCHA (call once on page load)
window.recaptchaVerifier = new RecaptchaVerifier(
  auth, 'sign-in-button', { size: 'invisible' }
);

// STEP 2: Send OTP to user's phone
export async function sendOTP(mobile) {
  const result = await signInWithPhoneNumber(
    auth,
    '+91' + mobile,
    window.recaptchaVerifier
  );
  window.confirmationResult = result; // store for verify step
}

// STEP 3: Verify OTP and detect role
export async function verifyOTP(otp) {
  const result = await window.confirmationResult.confirm(otp);
  const uid = result.user.uid;
  const adminDoc = await getDoc(doc(db, 'admins', uid));
  return {
    user: result.user,
    role: adminDoc.exists() ? 'admin' : 'member'
  };
}`,

    "Firestore CRUD": `import { db } from './firebaseConfig';
import {
  collection, getDocs, addDoc, updateDoc, doc,
  query, where, writeBatch, increment, serverTimestamp
} from 'firebase/firestore';

// GET active groups
export const getGroups = () =>
  getDocs(query(
    collection(db, 'kitty_groups'),
    where('status', '==', 'Active')
  ));

// GET members by group
export const getMembersByGroup = (groupId) =>
  getDocs(query(
    collection(db, 'members'),
    where('group_id', '==', groupId),
    where('status', '==', 'Active')
  ));

// SAVE payment — atomic batch write
export async function savePayment(paymentData) {
  const batch = writeBatch(db);

  const payRef = doc(collection(db, 'payments'));
  batch.set(payRef, {
    ...paymentData,
    payment_date: serverTimestamp(),
  });

  // Atomically update member's total_paid
  const memberRef = doc(db, 'members', paymentData.member_id);
  batch.update(memberRef, {
    total_paid: increment(paymentData.amount)
  });

  await batch.commit(); // BOTH succeed or BOTH fail
  return payRef.id;
}

// STOP member
export const stopMember = (memberId) =>
  updateDoc(doc(db, 'members', memberId), {
    status: 'Stopped',
    stop_date: serverTimestamp()
  });`,

    "Security Rules": `// Firebase Console → Firestore → Rules tab
// Paste this EXACTLY and click Publish

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Check admin
    function isAdmin() {
      return request.auth != null &&
        exists(/databases/$(database)/documents/admins/
              $(request.auth.uid));
    }

    // Check logged in
    function isUser() { return request.auth != null; }

    // Groups: all can read, only admin writes
    match /kitty_groups/{id} {
      allow read: if isUser();
      allow write: if isAdmin();
    }

    // Members: admin full access, member reads own doc
    match /members/{id} {
      allow read: if isAdmin() ||
        (isUser() && resource.data.mobile ==
         request.auth.token.phone_number.replace('+91',''));
      allow write: if isAdmin();
    }

    // Payments: admin full access
    match /payments/{id} {
      allow read: if isAdmin() ||
        (isUser() && resource.data.member_id ==
         request.auth.uid);
      allow create: if isAdmin();
      allow update, delete: if isAdmin();
    }

    // Draws: logged-in reads, admin writes
    match /draws/{id} {
      allow read: if isUser();
      allow write: if isAdmin();
    }
  }
}`,

    "WhatsApp API": `// Firebase Cloud Function — triggers on new payment
// File: functions/index.js

const functions = require('firebase-functions');
const admin = require('firebase-admin');
const axios = require('axios');
admin.initializeApp();

exports.onPaymentCreated = functions.firestore
  .document('payments/{paymentId}')
  .onCreate(async (snap, context) => {
    const payment = snap.data();

    // Fetch member details
    const memberSnap = await admin.firestore()
      .doc('members/' + payment.member_id).get();
    const member = memberSnap.data();

    // Send WhatsApp via Meta Cloud API
    await axios.post(
      \`https://graph.facebook.com/v18.0/\${process.env.WA_PHONE_ID}/messages\`,
      {
        messaging_product: 'whatsapp',
        to: '91' + member.mobile,
        type: 'template',
        template: {
          name: 'payment_received',
          language: { code: 'en' },
          components: [{
            type: 'body',
            parameters: [
              { type: 'text', text: member.member_name },
              { type: 'text', text: payment.amount.toString() },
              { type: 'text', text: payment.month_number.toString() },
              { type: 'text', text: payment.receipt_no },
            ]
          }]
        }
      },
      {
        headers: {
          Authorization: \`Bearer \${process.env.WA_TOKEN}\`
        }
      }
    );
    console.log('WhatsApp sent to', member.mobile);
  });`,
  };

  const steps = [
    { title: "Create Firebase Project", done: false, detail: "console.firebase.google.com → Add Project → SmartKittyApp → Enable Firestore + Auth + Storage" },
    { title: "Enable Phone Authentication", done: false, detail: "Firebase Console → Authentication → Sign-in method → Phone → Enable → Add test number +91 9999999999 = 123456" },
    { title: "Paste Security Rules", done: false, detail: "Firestore → Rules tab → Paste rules from 'Security Rules' tab → Publish" },
    { title: "Add Firebase Config to App", done: false, detail: "Project Settings → Your Apps → Web App → Copy config → Replace in firebaseConfig.js" },
    { title: "Create Admin Document", done: false, detail: "Firestore → Create collection 'admins' → Add document with ID = your Firebase Auth UID" },
    { title: "Deploy Cloud Functions", done: false, detail: "firebase deploy --only functions (for WhatsApp automation)" },
  ];

  const [checklist, setChecklist] = useState(steps.map(s => ({ ...s, done: false })));

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>🔥 Firebase Integration</div>
        <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>Real code to connect your app to Firebase — copy, paste, replace YOUR keys</div>
      </div>

      {/* Status Banner */}
      <div style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 14, padding: "14px 20px", marginBottom: 24, display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ fontSize: 24 }}>⚡</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#f59e0b" }}>Currently in Demo Mode — Firebase Not Connected</div>
          <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>Follow the steps below to connect real Firebase. All data currently uses local mock data.</div>
        </div>
        <div style={{ marginLeft: "auto" }}>
          <span className="chip chip-y">Demo Mode</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
        {/* Code Panel */}
        <div className="card">
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
            {tabs.map(t => (
              <button key={t} className={`tab ${tabs[step] === t ? "on" : "off"}`} onClick={() => setStep(tabs.indexOf(t))}>{t}</button>
            ))}
          </div>
          <div style={{ fontSize: 13, color: "#64748b", marginBottom: 10 }}>📋 Copy this code → Replace YOUR_ values → Deploy</div>
          <div className="codeblock">{codeMap[tabs[step]]}</div>
          <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
            <button className="btn-p" style={{ fontSize: 12, padding: "8px 14px" }} onClick={() => { navigator.clipboard?.writeText(codeMap[tabs[step]]); }}>📋 Copy Code</button>
            <div style={{ fontSize: 11, color: "#64748b", display: "flex", alignItems: "center" }}>Replace YOUR_API_KEY, YOUR_SENDER_ID, YOUR_APP_ID with values from Firebase Console</div>
          </div>
        </div>

        {/* Checklist */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="card" style={{ padding: 18 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", marginBottom: 14 }}>✅ Setup Checklist</div>
            {checklist.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 0", borderBottom: i < checklist.length - 1 ? "1px solid rgba(5,150,105,0.07)" : "none" }}>
                <button onClick={() => setChecklist(c => c.map((x, j) => j === i ? { ...x, done: !x.done } : x))}
                  style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${item.done ? "#059669" : "rgba(5,150,105,0.3)"}`, background: item.done ? "#059669" : "transparent", cursor: "pointer", flexShrink: 0, marginTop: 2, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700, transition: "all 0.2s" }}>
                  {item.done ? "✓" : ""}
                </button>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: item.done ? "#64748b" : "#f1f5f9", textDecoration: item.done ? "line-through" : "none" }}>{i + 1}. {item.title}</div>
                  <div style={{ fontSize: 11, color: "#64748b", marginTop: 2, lineHeight: 1.5 }}>{item.detail}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#64748b", marginBottom: 6 }}>
                <span>Progress</span><span>{checklist.filter(c => c.done).length}/{checklist.length}</span>
              </div>
              <div className="pb"><div className="pf" style={{ width: `${(checklist.filter(c => c.done).length / checklist.length) * 100}%` }} /></div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="card" style={{ padding: 18 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", marginBottom: 12 }}>🔗 Firebase Console Links</div>
            {[
              { label: "Firebase Console", url: "console.firebase.google.com", color: "#f59e0b" },
              { label: "Firestore Database", url: "console.firebase.google.com > Firestore", color: "#10b981" },
              { label: "Authentication", url: "console.firebase.google.com > Auth", color: "#3b82f6" },
              { label: "FlutterFlow", url: "flutterflow.io", color: "#8b5cf6" },
            ].map((l, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < 3 ? "1px solid rgba(5,150,105,0.07)" : "none" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: l.color, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#f1f5f9" }}>{l.label}</div>
                  <div style={{ fontSize: 10, color: "#64748b" }} className="mono">{l.url}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardScreen({ groups, members, payments, draws, setNav, thisMonthTotal, totalCollection, activeMembers, gName, mName }) {
  const stats = [
    { label: "Active Members", value: activeMembers, color: "#10b981", icon: "◉", sub: "Across all groups" },
    { label: "This Month", value: fmt(thisMonthTotal), color: "#3b82f6", icon: "₹", sub: `${payments.filter(p => new Date(p.payment_date).getMonth() === new Date().getMonth()).length} payments` },
    { label: "Total Collection", value: fmt(totalCollection), color: "#f59e0b", icon: "◈", sub: "All time" },
    { label: "Active Groups", value: groups.filter(g => g.status === "Active").length, color: "#8b5cf6", icon: "★", sub: "Running schemes" },
  ];
  return (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: "#f1f5f9" }}>Dashboard</div>
        <div style={{ fontSize: 13, color: "#64748b", marginTop: 3 }}>{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(195px,1fr))", gap: 14, marginBottom: 22 }}>
        {stats.map((s, i) => (
          <div key={i} className="card" style={{ position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "-20%", right: "-10px", width: 80, height: "150%", background: `radial-gradient(circle, rgba(${s.color === "#10b981" ? "16,185,129" : s.color === "#3b82f6" ? "59,130,246" : s.color === "#f59e0b" ? "245,158,11" : "139,92,246"},0.07) 0%, transparent 70%)`, borderRadius: "50%", pointerEvents: "none" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ fontSize: 11, color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 7 }}>{s.label}</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: "#f1f5f9", letterSpacing: "-1px" }}>{s.value}</div>
                <div style={{ fontSize: 11, color: s.color, marginTop: 3 }}>{s.sub}</div>
              </div>
              <div style={{ width: 40, height: 40, background: `rgba(${s.color === "#10b981" ? "16,185,129" : s.color === "#3b82f6" ? "59,130,246" : s.color === "#f59e0b" ? "245,158,11" : "139,92,246"},0.1)`, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, color: s.color }}>
                {s.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 16 }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#f1f5f9" }}>Recent Payments</div>
            <button className="btn-g" style={{ fontSize: 12, padding: "6px 12px" }} onClick={() => setNav("reports")}>View All →</button>
          </div>
          {payments.slice(-5).reverse().map(p => (
            <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", borderBottom: "1px solid rgba(5,150,105,0.07)" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9" }}>{mName(p.member_id)}</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>{gName(p.group_id)} · {fmtDate(p.payment_date)}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(p.amount)}</div>
                <span className={p.payment_mode === "UPI" ? "chip chip-b" : "chip chip-g"} style={{ fontSize: 10, padding: "1px 7px" }}>{p.payment_mode}</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="card" style={{ padding: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9", marginBottom: 12 }}>Quick Actions</div>
            {[["₹", "New Payment", "payment", "#059669"], ["◉", "Add Member", "members", "#3b82f6"], ["★", "Run Draw", "draw", "#f59e0b"], ["🔥", "Firebase Setup", "firebase", "#ef4444"]].map(([e, l, n, c]) => (
              <button key={n} onClick={() => setNav(n)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", background: "rgba(15,23,42,0.5)", border: "1px solid rgba(5,150,105,0.1)", borderRadius: 9, cursor: "pointer", marginBottom: 7, transition: "all 0.2s", color: "#94a3b8", fontFamily: "'Sora',sans-serif", fontSize: 12, fontWeight: 600 }}>
                <span style={{ color: c, fontSize: 15 }}>{e}</span> {l}
              </button>
            ))}
          </div>
          <div className="card" style={{ padding: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#f1f5f9", marginBottom: 12 }}>🏆 Recent Winners</div>
            {draws.slice(-3).reverse().map(d => (
              <div key={d.id} style={{ padding: "9px 0", borderBottom: "1px solid rgba(5,150,105,0.07)" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#f59e0b" }}>★ {mName(d.winner_member_id)}</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>{gName(d.group_id)} · Month {d.month_number}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(d.prize_amount)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── GROUPS ───────────────────────────────────────────────────────────────────
function GroupsScreen({ groups, setGroups, setModal, showToast, FirebaseService }) {
  return (
    <div className="fade-in">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
        <div><div style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9" }}>Kitty Groups</div><div style={{ fontSize: 13, color: "#64748b" }}>{groups.length} groups · {groups.filter(g => g.status === "Active").length} active</div></div>
        <button className="btn-p" onClick={() => setModal({ type: "addGroup" })}>+ Add Group</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 14 }}>
        {groups.map(g => (
          <div key={g.id} className="card">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div><div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>{g.group_name}</div><div style={{ fontSize: 11, color: "#64748b" }}>{g.scheme_type}</div></div>
              <span className={g.status === "Active" ? "ba" : "bc"}>{g.status}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              {[["Kitty", fmt(g.kitty_amount), "#10b981"], ["EMI", fmt(g.emi_amount), "#3b82f6"], ["Months", g.total_months, "#f59e0b"], ["Draw Day", g.draw_day, "#8b5cf6"]].map(([l, v, c]) => (
                <div key={l} style={{ background: "rgba(15,23,42,0.5)", borderRadius: 9, padding: "9px 11px" }}>
                  <div style={{ fontSize: 10, color: "#64748b", fontWeight: 700, marginBottom: 3 }}>{l}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: c }} className="mono">{v}</div>
                </div>
              ))}
            </div>
            <div className="pb" style={{ marginBottom: 12 }}><div className="pf" style={{ width: `${(g.members_count / g.total_months) * 100}%` }} /></div>
            <div style={{ fontSize: 11, color: "#64748b", marginBottom: 12 }}>{g.members_count}/{g.total_months} members</div>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn-g" style={{ flex: 1, justifyContent: "center", fontSize: 12, padding: "8px" }}>✎ Edit</button>
              <button className="btn-g" style={{ flex: 1, justifyContent: "center", fontSize: 12, padding: "8px" }} onClick={() => { if(g.status === "Active") { setGroups(gs => gs.map(x => x.id === g.id ? {...x, status: "Closed"} : x)); showToast("Group closed"); } }}>
                {g.status === "Active" ? "✕ Close" : "Closed"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MEMBERS ──────────────────────────────────────────────────────────────────
function MembersScreen({ members, setMembers, groups, setModal, showToast, gName }) {
  const [search, setSearch] = useState("");
  const filtered = members.filter(m => m.member_name.toLowerCase().includes(search.toLowerCase()) || m.mobile.includes(search));
  return (
    <div className="fade-in">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
        <div><div style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9" }}>Members</div><div style={{ fontSize: 13, color: "#64748b" }}>{members.length} total · {members.filter(m => m.status === "Active").length} active</div></div>
        <button className="btn-p" onClick={() => setModal({ type: "addMember" })}>+ Add Member</button>
      </div>
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(5,150,105,0.1)", display: "flex", gap: 10 }}>
          <input className="inp" placeholder="⌕ Search by name or mobile..." style={{ flex: 1 }} value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid rgba(5,150,105,0.14)" }}>
            {["#", "Member", "Mobile", "Group", "Paid", "Status", ""].map(h => (
              <th key={h} style={{ padding: "12px 14px", fontSize: 10, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em", textAlign: "left" }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {filtered.map(m => (
              <tr key={m.id} className="tr" style={{ borderBottom: "1px solid rgba(5,150,105,0.06)" }}>
                <td style={{ padding: "12px 14px" }}><span style={{ background: "rgba(5,150,105,0.1)", color: "#10b981", border: "1px solid rgba(5,150,105,0.28)", borderRadius: 7, padding: "3px 9px", fontSize: 12, fontWeight: 700 }} className="mono">#{m.lucky_number}</span></td>
                <td style={{ padding: "12px 14px" }}><div style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9" }}>{m.member_name}</div><div style={{ fontSize: 11, color: "#64748b" }}>📍 {m.address}</div></td>
                <td style={{ padding: "12px 14px", fontSize: 12, color: "#94a3b8" }} className="mono">{m.mobile}</td>
                <td style={{ padding: "12px 14px", fontSize: 12, color: "#94a3b8" }}>{gName(m.group_id)}</td>
                <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(m.total_paid)}</td>
                <td style={{ padding: "12px 14px" }}><span className={m.status === "Active" ? "ba" : "bs"}>{m.status}</span></td>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn-g" style={{ padding: "5px 10px", fontSize: 11 }} onClick={() => setModal({ type: "ledger", member: m })}>Ledger</button>
                    {m.status === "Active" && <button style={{ padding: "5px 10px", fontSize: 11, background: "rgba(239,68,68,0.08)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 8, cursor: "pointer", fontFamily: "'Sora',sans-serif", fontWeight: 600 }} onClick={() => { setMembers(ms => ms.map(x => x.id === m.id ? { ...x, status: "Stopped" } : x)); showToast(`${m.member_name} stopped`); }}>Stop</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── PAYMENT ──────────────────────────────────────────────────────────────────
function PaymentScreen({ groups, members, payments, setPayments, setMembers, showToast, gName, mName, FirebaseService }) {
  const [form, setForm] = useState({ group_id: "", member_id: "", month_number: "", amount: "", payment_mode: "Cash", remarks: "", payment_date: new Date().toISOString().split("T")[0] });
  const [saving, setSaving] = useState(false);
  const filteredMembers = members.filter(m => m.group_id === form.group_id && m.status === "Active");
  const selGroup = groups.find(g => g.id === form.group_id);

  const handleSave = async () => {
    if (!form.group_id || !form.member_id || !form.month_number || !form.amount) { showToast("Fill all required fields", "error"); return; }
    setSaving(true);
    const saved = await FirebaseService.savePayment(form, payments, form.member_id);
    setPayments(p => [...p, saved]);
    setMembers(ms => ms.map(m => m.id === form.member_id ? { ...m, total_paid: m.total_paid + Number(form.amount) } : m));
    setSaving(false);
    showToast(`Receipt ${saved.receipt_no} saved! Firebase batch write complete.`);
    setForm(f => ({ ...f, member_id: "", month_number: "", remarks: "" }));
  };

  return (
    <div className="fade-in" style={{ maxWidth: 660 }}>
      <div style={{ marginBottom: 24 }}><div style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9" }}>EMI Entry</div><div style={{ fontSize: 13, color: "#64748b" }}>Firebase atomic batch write · Auto receipt number</div></div>
      <div className="card">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {[["Select Group *", <select className="sel" value={form.group_id} onChange={e => setForm(f => ({ ...f, group_id: e.target.value, member_id: "", amount: groups.find(g => g.id === e.target.value)?.emi_amount || "" }))}><option value="">— Select Group —</option>{groups.filter(g => g.status === "Active").map(g => <option key={g.id} value={g.id}>{g.group_name}</option>)}</select>],
            ["Select Member *", <select className="sel" value={form.member_id} onChange={e => setForm(f => ({ ...f, member_id: e.target.value }))}><option value="">— Select Member —</option>{filteredMembers.map(m => <option key={m.id} value={m.id}>#{m.lucky_number} — {m.member_name}</option>)}</select>],
            ["Month Number *", <input className="inp" type="number" min="1" placeholder="e.g. 5" value={form.month_number} onChange={e => setForm(f => ({ ...f, month_number: e.target.value }))} />],
            ["Amount (₹) *", <><input className="inp mono" type="number" placeholder="Auto from group" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} />{selGroup && <div style={{ fontSize: 11, color: "#10b981", marginTop: 4 }}>EMI: ₹{selGroup.emi_amount}</div>}</>],
          ].map(([label, field], i) => (
            <div key={i}><label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 7 }}>{label}</label>{field}</div>
          ))}
          <div>
            <label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 7 }}>Payment Mode</label>
            <div style={{ display: "flex", gap: 6 }}>
              {["Cash", "UPI", "Cheque"].map(m => (
                <button key={m} onClick={() => setForm(f => ({ ...f, payment_mode: m }))} style={{ flex: 1, padding: "11px 0", borderRadius: 9, border: `1px solid ${form.payment_mode === m ? "#059669" : "rgba(5,150,105,0.2)"}`, background: form.payment_mode === m ? "rgba(5,150,105,0.15)" : "rgba(15,23,42,0.8)", color: form.payment_mode === m ? "#10b981" : "#64748b", fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: "'Sora',sans-serif", transition: "all 0.2s" }}>{m}</button>
              ))}
            </div>
          </div>
          <div><label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 7 }}>Payment Date</label><input className="inp" type="date" value={form.payment_date} onChange={e => setForm(f => ({ ...f, payment_date: e.target.value }))} /></div>
          <div style={{ gridColumn: "1/-1" }}><label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 7 }}>Remarks</label><input className="inp" placeholder="Optional notes (e.g. GPay txn ID)..." value={form.remarks} onChange={e => setForm(f => ({ ...f, remarks: e.target.value }))} /></div>
        </div>
        <div className="div" />
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button className="btn-g" onClick={() => setForm({ group_id: "", member_id: "", month_number: "", amount: "", payment_mode: "Cash", remarks: "", payment_date: new Date().toISOString().split("T")[0] })}>↻ Reset</button>
          <button className="btn-p" style={{ minWidth: 150, justifyContent: "center" }} onClick={handleSave} disabled={saving}>{saving ? "Saving to Firebase..." : "💾 Save Receipt"}</button>
        </div>
      </div>

      <div className="card" style={{ marginTop: 18 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", marginBottom: 14 }}>Recent Receipts</div>
        {payments.slice(-5).reverse().map(p => (
          <div key={p.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid rgba(5,150,105,0.07)" }}>
            <div><span className="mono" style={{ fontSize: 11, color: "#64748b" }}>{p.receipt_no} · </span><span style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9" }}>{mName(p.member_id)}</span><div style={{ fontSize: 11, color: "#64748b" }}>{gName(p.group_id)} · Month {p.month_number} · {fmtDate(p.payment_date)}</div></div>
            <div style={{ textAlign: "right" }}><div style={{ fontSize: 14, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(p.amount)}</div><span className={p.payment_mode === "UPI" ? "chip chip-b" : "chip chip-g"} style={{ fontSize: 10, padding: "1px 7px" }}>{p.payment_mode}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── DRAW ─────────────────────────────────────────────────────────────────────
function DrawScreen({ groups, members, draws, setDraws, gName, mName, showToast, FirebaseService }) {
  const [form, setForm] = useState({ group_id: "", month_number: "" });
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);

  const runDraw = () => {
    if (!form.group_id || !form.month_number) { showToast("Select group and month", "error"); return; }
    const wonIds = draws.filter(d => d.group_id === form.group_id).map(d => d.winner_member_id);
    const eligible = members.filter(m => m.group_id === form.group_id && m.status === "Active" && !wonIds.includes(m.id));
    if (!eligible.length) { showToast("No eligible members", "error"); return; }
    setSpinning(true); setWinner(null);
    let i = 0;
    const iv = setInterval(() => {
      setWinner({ ...eligible[Math.floor(Math.random() * eligible.length)], preview: true });
      if (++i > 22) {
        clearInterval(iv);
        const w = eligible[Math.floor(Math.random() * eligible.length)];
        const grp = groups.find(g => g.id === form.group_id);
        setWinner({ ...w, draw: { id: `d${Date.now()}`, group_id: form.group_id, month_number: Number(form.month_number), winner_member_id: w.id, prize_amount: grp?.kitty_amount || 0, draw_date: new Date().toISOString().split("T")[0] }, preview: false });
        setSpinning(false);
      }
    }, 100);
  };

  const confirmDraw = async () => {
    const saved = await FirebaseService.saveDraw(winner.draw);
    setDraws(d => [...d, saved]);
    showToast(`🎉 ${winner.member_name} wins ${fmt(winner.draw.prize_amount)}! Saved to Firebase.`);
    setWinner(null); setForm({ group_id: "", month_number: "" });
  };

  return (
    <div className="fade-in" style={{ maxWidth: 680 }}>
      <div style={{ marginBottom: 24 }}><div style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9" }}>Draw Management</div><div style={{ fontSize: 13, color: "#64748b" }}>Admin-only · Results saved to Firebase</div></div>
      <div className="card">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
          <div><label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 7 }}>Select Group</label>
            <select className="sel" value={form.group_id} onChange={e => setForm(f => ({ ...f, group_id: e.target.value }))}>
              <option value="">— Select Group —</option>{groups.filter(g => g.status === "Active").map(g => <option key={g.id} value={g.id}>{g.group_name}</option>)}
            </select>
          </div>
          <div><label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 7 }}>Month Number</label>
            <input className="inp" type="number" min="1" placeholder="e.g. 3" value={form.month_number} onChange={e => setForm(f => ({ ...f, month_number: e.target.value }))} />
          </div>
        </div>
        {winner && (
          <div style={{ textAlign: "center", padding: 24, margin: "0 0 18px", background: winner.preview ? "rgba(148,163,184,0.04)" : "rgba(245,158,11,0.05)", border: `1px solid ${winner.preview ? "rgba(148,163,184,0.1)" : "rgba(245,158,11,0.25)"}`, borderRadius: 14, transition: "all 0.1s", boxShadow: !winner.preview ? "0 0 40px rgba(245,158,11,0.2)" : "none", animation: spinning ? "pulse 0.3s infinite" : "fadeIn 0.5s" }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🏆</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: winner.preview ? "#94a3b8" : "#f59e0b", transition: "color 0.1s" }}>{winner.member_name}</div>
            {!winner.preview && <><div style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>Lucky #{winner.lucky_number}</div><div style={{ fontSize: 30, fontWeight: 800, color: "#10b981", marginTop: 10 }} className="mono">{fmt(winner.draw.prize_amount)}</div></>}
          </div>
        )}
        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          {!winner?.draw ? <button className="btn-gold" style={{ minWidth: 180, justifyContent: "center", padding: "13px 28px", fontSize: 14 }} onClick={runDraw} disabled={spinning}>{spinning ? "🎲 Drawing..." : "★ Run Lucky Draw"}</button>
            : <><button className="btn-g" onClick={() => setWinner(null)}>✕ Cancel</button><button className="btn-gold" style={{ minWidth: 160, justifyContent: "center" }} onClick={confirmDraw}>✓ Confirm & Save</button></>}
        </div>
      </div>
      <div className="card" style={{ marginTop: 18 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#f1f5f9", marginBottom: 14 }}>🏆 Draw History</div>
        {draws.map(d => (
          <div key={d.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid rgba(5,150,105,0.07)" }}>
            <div><div style={{ fontSize: 13, fontWeight: 700, color: "#f59e0b" }}>★ {mName(d.winner_member_id)}</div><div style={{ fontSize: 11, color: "#64748b" }}>{gName(d.group_id)} · Month {d.month_number} · {fmtDate(d.draw_date)}</div></div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#f59e0b" }} className="mono">{fmt(d.prize_amount)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── REPORTS ──────────────────────────────────────────────────────────────────
function ReportsScreen({ payments, members, groups, draws, gName, mName, totalCollection, thisMonthTotal }) {
  return (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}><div style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9" }}>Reports</div><div style={{ fontSize: 13, color: "#64748b" }}>Analytics & exports</div></div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(175px,1fr))", gap: 12, marginBottom: 20 }}>
        {[["Total Collection", fmt(totalCollection), "#10b981"], ["This Month", fmt(thisMonthTotal), "#3b82f6"], ["Total Receipts", payments.length, "#f59e0b"], ["Prize Given", fmt(draws.reduce((a, d) => a + d.prize_amount, 0)), "#8b5cf6"]].map(([l, v, c]) => (
          <div key={l} style={{ background: "linear-gradient(135deg,#1e293b,#162032)", border: "1px solid rgba(5,150,105,0.14)", borderRadius: 13, padding: 16 }}>
            <div style={{ fontSize: 10, color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 7 }}>{l}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: c }} className="mono">{v}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(5,150,105,0.1)", display: "flex", gap: 8 }}>
          <button className="btn-g" style={{ fontSize: 12, padding: "7px 12px" }}>📊 Export Excel</button>
          <button className="btn-g" style={{ fontSize: 12, padding: "7px 12px" }}>📄 PDF Report</button>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr style={{ borderBottom: "1px solid rgba(5,150,105,0.14)" }}>
            {["Receipt", "Member", "Group", "Month", "Amount", "Mode", "Date"].map(h => <th key={h} style={{ padding: "12px 14px", fontSize: 10, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.06em", textAlign: "left" }}>{h}</th>)}
          </tr></thead>
          <tbody>
            {payments.map(p => (
              <tr key={p.id} className="tr" style={{ borderBottom: "1px solid rgba(5,150,105,0.05)" }}>
                <td style={{ padding: "11px 14px" }} className="mono"><span style={{ fontSize: 12, color: "#94a3b8" }}>{p.receipt_no}</span></td>
                <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 600, color: "#f1f5f9" }}>{mName(p.member_id)}</td>
                <td style={{ padding: "11px 14px", fontSize: 12, color: "#94a3b8" }}>{gName(p.group_id)}</td>
                <td style={{ padding: "11px 14px" }} className="mono"><span style={{ fontSize: 12, color: "#64748b" }}>M-{p.month_number}</span></td>
                <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(p.amount)}</td>
                <td style={{ padding: "11px 14px" }}><span className={p.payment_mode === "UPI" ? "chip chip-b" : "chip chip-g"} style={{ fontSize: 10, padding: "1px 7px" }}>{p.payment_mode}</span></td>
                <td style={{ padding: "11px 14px", fontSize: 11, color: "#64748b" }}>{fmtDate(p.payment_date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MODALS ───────────────────────────────────────────────────────────────────
function AddGroupModal({ setGroups, setModal, showToast, FirebaseService }) {
  const [form, setForm] = useState({ group_name: "", kitty_amount: "", emi_amount: "", start_date: "", total_months: "", draw_week: "2", draw_day: "Sunday", scheme_type: "Gold Scheme" });
  const [saving, setSaving] = useState(false);
  const save = async () => {
    if (!form.group_name || !form.kitty_amount) { showToast("Fill required fields", "error"); return; }
    setSaving(true);
    const saved = await FirebaseService.addGroup({ ...form, kitty_amount: Number(form.kitty_amount), emi_amount: Number(form.emi_amount), total_months: Number(form.total_months), draw_week: Number(form.draw_week), status: "Active" });
    setGroups(g => [...g, saved]); showToast("Group created in Firebase!"); setModal(null);
  };
  return (
    <div className="mb">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 22 }}><div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>New Kitty Group</div><button className="btn-g" style={{ padding: "5px 10px" }} onClick={() => setModal(null)}>✕</button></div>
      <div style={{ display: "grid", gap: 12 }}>
        {[["Group Name *", "group_name", "text", "e.g. Gold Kitty A"], ["Kitty Amount (₹) *", "kitty_amount", "number", "e.g. 50000"], ["Monthly EMI (₹)", "emi_amount", "number", "e.g. 1000"], ["Start Date", "start_date", "date", ""], ["Total Months", "total_months", "number", "e.g. 50"]].map(([l, k, t, ph]) => (
          <div key={k}><label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>{l}</label><input className="inp" type={t} placeholder={ph} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} /></div>
        ))}
        <div><label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>Draw Day</label>
          <select className="sel" value={form.draw_day} onChange={e => setForm(f => ({ ...f, draw_day: e.target.value }))}>{["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map(d => <option key={d}>{d}</option>)}</select>
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
        <button className="btn-g" style={{ flex: 1, justifyContent: "center" }} onClick={() => setModal(null)}>Cancel</button>
        <button className="btn-p" style={{ flex: 2, justifyContent: "center" }} onClick={save} disabled={saving}>{saving ? "Saving..." : "✓ Create Group"}</button>
      </div>
    </div>
  );
}

function AddMemberModal({ groups, setMembers, setModal, showToast }) {
  const [form, setForm] = useState({ member_name: "", mobile: "", address: "", lucky_number: "", group_id: "", join_date: new Date().toISOString().split("T")[0] });
  const [saving, setSaving] = useState(false);
  const save = async () => {
    if (!form.member_name || !form.mobile || !form.group_id) { showToast("Fill required fields", "error"); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 600));
    setMembers(m => [...m, { ...form, id: `m${Date.now()}`, lucky_number: Number(form.lucky_number), total_paid: 0, status: "Active" }]);
    showToast("Member added to Firebase!"); setModal(null);
  };
  return (
    <div className="mb">
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 22 }}><div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>Add New Member</div><button className="btn-g" style={{ padding: "5px 10px" }} onClick={() => setModal(null)}>✕</button></div>
      <div style={{ display: "grid", gap: 12 }}>
        {[["Member Name *", "member_name", "text", "Full name"], ["Mobile *", "mobile", "tel", "10-digit"], ["Address", "address", "text", "Area, City"], ["Lucky Number", "lucky_number", "number", "e.g. 7"]].map(([l, k, t, ph]) => (
          <div key={k}><label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>{l}</label><input className="inp" type={t} placeholder={ph} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} /></div>
        ))}
        <div><label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>Assign Group *</label>
          <select className="sel" value={form.group_id} onChange={e => setForm(f => ({ ...f, group_id: e.target.value }))}><option value="">— Select —</option>{groups.filter(g => g.status === "Active").map(g => <option key={g.id} value={g.id}>{g.group_name}</option>)}</select>
        </div>
        <div><label style={{ fontSize: 11, color: "#94a3b8", fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", display: "block", marginBottom: 6 }}>Join Date</label><input className="inp" type="date" value={form.join_date} onChange={e => setForm(f => ({ ...f, join_date: e.target.value }))} /></div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
        <button className="btn-g" style={{ flex: 1, justifyContent: "center" }} onClick={() => setModal(null)}>Cancel</button>
        <button className="btn-p" style={{ flex: 2, justifyContent: "center" }} onClick={save} disabled={saving}>{saving ? "Saving..." : "✓ Add Member"}</button>
      </div>
    </div>
  );
}

function LedgerModal({ member, payments, gName, setModal }) {
  const mp = payments.filter(p => p.member_id === member.id);
  return (
    <div className="mb" style={{ maxWidth: 520 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}><div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>Member Ledger</div><button className="btn-g" style={{ padding: "5px 10px" }} onClick={() => setModal(null)}>✕</button></div>
      <div style={{ background: "rgba(5,150,105,0.06)", border: "1px solid rgba(5,150,105,0.14)", borderRadius: 12, padding: 14, marginBottom: 18 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: "#f1f5f9" }}>{member.member_name}</div>
        <div style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>Lucky #{member.lucky_number} · {gName(member.group_id)} · 📞 {member.mobile}</div>
        <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
          <div><div style={{ fontSize: 10, color: "#64748b", fontWeight: 700 }}>TOTAL PAID</div><div style={{ fontSize: 20, fontWeight: 800, color: "#10b981" }} className="mono">{fmt(member.total_paid)}</div></div>
          <div><div style={{ fontSize: 10, color: "#64748b", fontWeight: 700 }}>PAYMENTS</div><div style={{ fontSize: 20, fontWeight: 800, color: "#f1f5f9" }}>{mp.length}</div></div>
        </div>
      </div>
      <div style={{ maxHeight: 280, overflowY: "auto" }}>
        {mp.length === 0 ? <div style={{ textAlign: "center", color: "#64748b", padding: 24 }}>No payments recorded</div> :
          mp.map(p => (
            <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(5,150,105,0.07)" }}>
              <div><span className="mono" style={{ fontSize: 11, color: "#64748b" }}>{p.receipt_no}</span><div style={{ fontSize: 12, color: "#94a3b8" }}>Month {p.month_number} · {fmtDate(p.payment_date)}</div>{p.remarks && <div style={{ fontSize: 11, color: "#64748b" }}>{p.remarks}</div>}</div>
              <div style={{ textAlign: "right" }}><div style={{ fontSize: 14, fontWeight: 700, color: "#10b981" }} className="mono">{fmt(p.amount)}</div><div style={{ fontSize: 11, color: "#64748b" }}>{p.payment_mode}</div></div>
            </div>
          ))}
      </div>
      <button className="btn-g" style={{ width: "100%", justifyContent: "center", marginTop: 16 }}>📄 Print Ledger</button>
    </div>
  );
}
