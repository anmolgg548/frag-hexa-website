<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>FRAG HEXA — Admin Panel</title>
  <style>
    :root {
      --bg: #000000;
      --sidebar: #05070a;
      --surface: #0a0e14;
      --card: #0c1017;
      --border: #18202c;
      --accent: #00ffd4;
      --accent-dim: rgba(0, 255, 212, 0.12);
      --accent-glow: rgba(0, 255, 212, 0.25);
      --gold: #f5b942;
      --gold-dim: rgba(245, 185, 66, 0.14);
      --danger: #ff4757;
      --danger-dim: rgba(255, 71, 87, 0.14);
      --blue: #38bdf8;
      --blue-dim: rgba(56, 189, 248, 0.14);
      --text: #f8fafc;
      --muted: #8b9bb4;
    }

    * { box-sizing: border-box; font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif; }
    body { margin: 0; background: var(--bg); color: var(--text); min-height: 100vh; }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: #000000; }
    ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 99px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--accent); }

    /* Login Screen */
    #loginScreen {
      position: fixed; inset: 0; background: #000000; z-index: 95;
      display: flex; align-items: center; justify-content: center; padding: 16px;
    }

    /* App Layout */
    #appLayout { display: none; min-height: 100vh; width: 100%; }

    aside {
      width: 264px; background: var(--sidebar); border-right: 1px solid var(--border);
      display: flex; flex-direction: column; position: fixed; top: 0; bottom: 0; left: 0;
      z-index: 50; transition: transform 0.25s ease;
    }
    .brand-box {
      padding: 16px 18px; border-bottom: 1px solid var(--border);
      display: flex; align-items: center; gap: 12px;
    }
    .brand-logo {
      width: 42px; height: 42px; border-radius: 10px; object-fit: cover;
      border: 1.5px solid var(--accent); box-shadow: 0 0 12px var(--accent-glow);
      background: #000;
    }
    .brand-title { font-size: 17px; font-weight: 800; letter-spacing: 0.6px; color: #fff; }
    .brand-title span { color: var(--accent); }
    .nav-scroll { flex: 1; overflow-y: auto; padding: 10px; }
    .nav-group-label {
      font-size: 10px; font-weight: 800; color: var(--accent); text-transform: uppercase;
      letter-spacing: 1px; padding: 11px 12px 4px; opacity: 0.85;
    }
    .nav-item {
      width: 100%; background: transparent; border: none; color: var(--muted);
      padding: 9px 12px; border-radius: 9px; text-align: left; font-size: 13px;
      font-weight: 600; cursor: pointer; display: flex; align-items: center;
      justify-content: space-between; margin-bottom: 2px; transition: 0.15s;
    }
    .nav-item:hover { background: rgba(0, 255, 212, 0.05); color: #fff; }
    .nav-item.active {
      background: var(--accent-dim); color: var(--accent);
      border-left: 3px solid var(--accent); font-weight: 700;
    }
    .nav-pill {
      font-size: 10px; padding: 2px 7px; border-radius: 99px;
      background: var(--accent); color: #000; font-weight: 900;
    }

    .main-wrap { flex: 1; margin-left: 264px; display: flex; flex-direction: column; min-width: 0; background: #000; }
    header {
      position: sticky; top: 0; z-index: 30;
      background: rgba(5, 7, 10, 0.94); backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border); padding: 12px 24px;
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
    }
    .mobile-menu-btn {
      display: none; background: var(--surface); border: 1px solid var(--border);
      color: var(--accent); padding: 7px 11px; border-radius: 8px; cursor: pointer; font-weight: 700;
    }
    .content { padding: 24px; max-width: 1360px; width: 100%; margin: 0 auto; }

    /* Cards & KPIs */
    .card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 14px; padding: 20px; margin-bottom: 20px;
    }
    h2, h3, h4 { margin: 0 0 14px; font-weight: 700; }
    .kpi-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
      gap: 12px; margin-bottom: 20px;
    }
    .kpi {
      background: var(--card); border: 1px solid var(--border);
      border-radius: 12px; padding: 15px; position: relative; overflow: hidden;
    }
    .kpi::after {
      content: ""; position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: linear-gradient(90deg, var(--accent), transparent);
    }
    .kpi-lbl { font-size: 11px; color: var(--muted); font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; }
    .kpi-num { font-size: 23px; font-weight: 800; margin-top: 6px; }
    .c-accent { color: var(--accent); }
    .c-gold { color: var(--gold); }
    .c-blue { color: var(--blue); }
    .c-danger { color: var(--danger); }

    .grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 13px; }
    .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }

    /* Subtabs */
    .subtabs {
      display: flex; gap: 6px; flex-wrap: wrap; background: var(--surface);
      padding: 6px; border-radius: 10px; border: 1px solid var(--border); margin-bottom: 18px;
    }
    .subtab {
      background: transparent; border: none; color: var(--muted); padding: 8px 13px;
      border-radius: 7px; font-size: 12px; font-weight: 700; cursor: pointer;
    }
    .subtab.active { background: var(--accent); color: #000000; }

    /* Form Controls */
    label { display: block; font-size: 11.5px; color: var(--muted); margin-bottom: 5px; font-weight: 600; }
    input, select, textarea {
      width: 100%; background: #040609; border: 1px solid var(--border);
      color: var(--text); padding: 9px 11px; border-radius: 9px; font-size: 13.5px;
    }
    input[type="file"] {
      padding: 7px 9px; font-size: 12px; cursor: pointer; color: var(--muted);
    }
    input[type="file"]::file-selector-button {
      background: var(--accent-dim); color: var(--accent); border: 1px solid rgba(0,255,212,0.35);
      padding: 4px 10px; border-radius: 6px; font-weight: 700; cursor: pointer; margin-right: 8px;
    }
    input:focus, select:focus, textarea:focus {
      outline: none; border-color: var(--accent); box-shadow: 0 0 0 2px var(--accent-dim);
    }

    /* Image Picker Preview & Banner Slots */
    .upload-status { font-size: 11px; margin-top: 4px; min-height: 15px; font-weight: 600; }
    .img-preview {
      width: 100%; height: 88px; object-fit: cover; border-radius: 8px;
      border: 1px solid var(--border); margin-top: 6px; background: #040609; display: none;
    }
    .banner-slot-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 12px; padding: 14px; display: flex; flex-direction: column; gap: 8px;
    }
    .banner-slot-head {
      display: flex; align-items: center; justify-content: space-between;
    }

    /* Buttons */
    .btn {
      background: var(--accent); color: #000000;
      border: none; padding: 10px 16px; border-radius: 9px; font-weight: 800;
      cursor: pointer; font-size: 13px; transition: 0.15s;
    }
    .btn:hover { opacity: 0.9; box-shadow: 0 0 12px var(--accent-glow); }
    .btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .btn-gold { background: var(--gold); color: #000; }
    .btn-danger { background: var(--danger-dim); color: var(--danger); border: 1px solid rgba(255,71,87,0.3); }
    .btn-dark { background: #0f141d; color: var(--text); border: 1px solid var(--border); }
    .btn-dark:hover { border-color: var(--accent); color: var(--accent); box-shadow: none; }
    .btn-sm { padding: 6px 10px; font-size: 11.5px; border-radius: 7px; }

    /* Export Bar */
    .export-bar {
      display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
      background: #05070b; border: 1px solid var(--border);
      padding: 6px 10px; border-radius: 9px; margin-bottom: 12px;
    }
    .export-label { font-size: 11px; font-weight: 700; color: var(--muted); margin-right: 4px; text-transform: uppercase; }
    .exp-btn {
      background: #0d121b; border: 1px solid #1f2937; color: #e2e8f0;
      padding: 5px 10px; border-radius: 6px; font-size: 11.5px; font-weight: 700;
      cursor: pointer; transition: 0.15s;
    }
    .exp-btn:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-dim); }

    /* Tables */
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    th {
      text-align: left; padding: 11px 9px; color: var(--accent);
      border-bottom: 1px solid var(--border); font-size: 11px; text-transform: uppercase;
      background: #06090e;
    }
    td { padding: 11px 9px; border-bottom: 1px solid #131923; vertical-align: middle; }
    tr:hover td { background: rgba(0, 255, 212, 0.02); }

    .badge { padding: 3px 8px; border-radius: 5px; font-size: 10.5px; font-weight: 800; display: inline-block; }
    .b-UPCOMING, .b-SCHEDULED, .b-OPEN { background: var(--blue-dim); color: var(--blue); }
    .b-LIVE, .b-ACTIVE, .b-APPROVED, .b-SUCCESS { background: var(--accent-dim); color: var(--accent); }
    .b-COMPLETED, .b-PENDING { background: var(--gold-dim); color: var(--gold); }
    .b-DRAFT { background: #1e293b; color: #cbd5e1; }
    .b-CANCELLED, .b-REJECTED, .b-BLOCKED, .b-FAILED { background: var(--danger-dim); color: var(--danger); }

    /* Modal */
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.85);
      backdrop-filter: blur(5px); display: flex; align-items: center; justify-content: center;
      z-index: 80; padding: 16px;
    }
    .modal-box {
      background: var(--card); border: 1px solid var(--accent);
      border-radius: 15px; width: 100%; max-width: 560px; max-height: 90vh;
      overflow-y: auto; padding: 22px;
    }

    .hidden { display: none !important; }
    .toast {
      position: fixed; bottom: 20px; right: 20px; z-index: 100;
      background: #070a0f; border: 1px solid var(--accent); color: #fff;
      padding: 12px 18px; border-radius: 10px; font-weight: 600; font-size: 13px;
      display: none;
    }

    @media (max-width: 920px) {
      aside { transform: translateX(-100%); }
      aside.open { transform: translateX(0); }
      .main-wrap { margin-left: 0; }
      .mobile-menu-btn { display: inline-block; }
    }
  </style>
</head>
<body>

<!-- LOGIN OVERLAY -->
<div id="loginScreen">
  <div class="card" style="max-width:420px;width:100%;margin:0;border-color:#1f2937;">
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:18px;">
      <img class="brand-logo" style="width:52px;height:52px;" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiDIo9pcJ-dWmed4r7kpOpMz3TGFPL5TqJBZZD3aiGInWNIZD9M0yGZ5uhuDAO-djRC-9pfOAuz1pI_WOueCivILrlN0k1aenLR1kPjkb6dbSMPRa3_B7F7mIipEYltp-xUgOX3hMDTFq_JhtUfi60tybLTy_IKceTkZcPcN-DHFUSp0oTF-E52LDb1wtU/s1600/logo.png" alt="FRAG HEXA Logo" />
      <div>
        <div class="brand-title" style="font-size:20px;">FRAG <span>HEXA</span></div>
        <div style="font-size:12px;color:var(--muted);">Tournament Management System</div>
      </div>
    </div>
    <div style="margin-bottom:12px;">
      <label>Admin / Staff Email</label>
      <input type="email" id="loginEmail" value="upadhyayanmol857@gmail.com" />
    </div>
    <div style="margin-bottom:16px;">
      <label>Password</label>
      <input type="password" id="loginPass" placeholder="Enter password" />
    </div>
    <button id="btnLogin" type="button" class="btn" style="width:100%;padding:12px;font-size:14px;">Sign In</button>
    <p id="loginError" style="color:var(--danger);font-size:12.5px;margin-top:10px;line-height:1.4;"></p>
  </div>
</div>

<!-- APP SHELL -->
<div id="appLayout">
  <!-- SIDEBAR (17 SECTIONS) -->
  <aside id="sidebar">
    <div class="brand-box">
      <img class="brand-logo" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiDIo9pcJ-dWmed4r7kpOpMz3TGFPL5TqJBZZD3aiGInWNIZD9M0yGZ5uhuDAO-djRC-9pfOAuz1pI_WOueCivILrlN0k1aenLR1kPjkb6dbSMPRa3_B7F7mIipEYltp-xUgOX3hMDTFq_JhtUfi60tybLTy_IKceTkZcPcN-DHFUSp0oTF-E52LDb1wtU/s1600/logo.png" alt="FRAG HEXA Logo" />
      <div>
        <div class="brand-title">FRAG <span>HEXA</span></div>
        <div style="font-size:11px;color:var(--accent);">Admin Panel</div>
      </div>
    </div>
    <div class="nav-scroll">
      <div class="nav-group-label">Overview</div>
      <button class="nav-item active" data-sec="sec-dashboard">1. Dashboard</button>

      <div class="nav-group-label">Tournaments</div>
      <button class="nav-item" data-sec="sec-matches">2. Matches & Results</button>
      <button class="nav-item" data-sec="sec-gamemodes">3. Game Modes</button>
      <button class="nav-item" data-sec="sec-banners">4. Banners & Media</button>

      <div class="nav-group-label">Users & Wallet</div>
      <button class="nav-item" data-sec="sec-users">5. Users & Devices</button>
      <button class="nav-item" data-sec="sec-wallet">6. Diamond Wallet</button>
      <button class="nav-item" data-sec="sec-deposits">7. Payments & Deposits</button>
      <button class="nav-item" data-sec="sec-withdrawals">8. Withdrawals <span class="nav-pill" id="navPendingW">0</span></button>
      <button class="nav-item" data-sec="sec-bonus">9. Bonus Management</button>
      <button class="nav-item" data-sec="sec-referrals">10. Referral Management</button>

      <div class="nav-group-label">Support & Alerts</div>
      <button class="nav-item" data-sec="sec-notifications">11. Notifications</button>
      <button class="nav-item" data-sec="sec-announcements">12. Announcements</button>
      <button class="nav-item" data-sec="sec-support">13. Customer Support</button>

      <div class="nav-group-label">System</div>
      <button class="nav-item" data-sec="sec-staff">14. Staff & Permissions</button>
      <button class="nav-item" data-sec="sec-reports">15. Reports & Exports</button>
      <button class="nav-item" data-sec="sec-settings">16. App Settings</button>
      <button class="nav-item" data-sec="sec-logs">17. Security & Audit Logs</button>
    </div>
  </aside>

  <!-- MAIN AREA -->
  <div class="main-wrap">
    <header>
      <div style="display:flex;align-items:center;gap:10px;">
        <button class="mobile-menu-btn" id="btnToggleMenu">Menu</button>
        <strong id="pageHeading" style="font-size:16px;color:#fff;">1. Dashboard</strong>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <span id="adminBadge" class="badge b-LIVE">ADMIN</span>
        <span id="adminEmailLabel" style="font-size:12.5px;color:var(--muted);"></span>
        <button id="btnLogout" class="btn btn-dark btn-sm">Logout</button>
      </div>
    </header>

    <div class="content">

      <!-- 1. DASHBOARD -->
      <section id="sec-dashboard" class="page-sec">
        <div class="kpi-grid">
          <div class="kpi"><div class="kpi-lbl">1. Total Users</div><div class="kpi-num" id="dTotalUsers">0</div></div>
          <div class="kpi"><div class="kpi-lbl">2. Active Users</div><div class="kpi-num c-accent" id="dActiveUsers">0</div></div>
          <div class="kpi"><div class="kpi-lbl">3. Blocked Users</div><div class="kpi-num c-danger" id="dBlockedUsers">0</div></div>
          <div class="kpi"><div class="kpi-lbl">4. Total Tournaments</div><div class="kpi-num" id="dTotalMatches">0</div></div>
          <div class="kpi"><div class="kpi-lbl">5. Upcoming Matches</div><div class="kpi-num c-blue" id="dUpcomingMatches">0</div></div>
          <div class="kpi"><div class="kpi-lbl">6. Live Matches</div><div class="kpi-num c-accent" id="dLiveMatches">0</div></div>
          <div class="kpi"><div class="kpi-lbl">7. Completed Matches</div><div class="kpi-num c-gold" id="dCompletedMatches">0</div></div>
          <div class="kpi"><div class="kpi-lbl">8. Cancelled Matches</div><div class="kpi-num c-danger" id="dCancelledMatches">0</div></div>
          <div class="kpi"><div class="kpi-lbl">9. Total Deposits</div><div class="kpi-num c-accent" id="dTotalDeposits">0</div></div>
          <div class="kpi"><div class="kpi-lbl">10. Total Withdrawals</div><div class="kpi-num c-gold" id="dTotalWithdrawals">0</div></div>
          <div class="kpi"><div class="kpi-lbl">11. Pending Withdrawals</div><div class="kpi-num c-accent" id="dPendingWithdrawals">0</div></div>
          <div class="kpi"><div class="kpi-lbl">12. Total Wallet Credits</div><div class="kpi-num c-blue" id="dTotalPurchases">0</div></div>
          <div class="kpi"><div class="kpi-lbl">13. Referral Rewards</div><div class="kpi-num c-gold" id="dReferralRewards">0</div></div>
          <div class="kpi"><div class="kpi-lbl">14. Successful Txns</div><div class="kpi-num" id="dSuccessTxns">0</div></div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h3>Today's Activity</h3>
            <div class="grid-2" style="gap:10px;">
              <div style="background:var(--surface);padding:12px;border-radius:10px;border:1px solid var(--border);">
                <div class="kpi-lbl">Today's New Users</div>
                <div class="kpi-num c-accent" id="dTodayUsers">0</div>
              </div>
              <div style="background:var(--surface);padding:12px;border-radius:10px;border:1px solid var(--border);">
                <div class="kpi-lbl">Today's Match Joins</div>
                <div class="kpi-num c-blue" id="dTodayJoins">0</div>
              </div>
              <div style="background:var(--surface);padding:12px;border-radius:10px;border:1px solid var(--border);">
                <div class="kpi-lbl">Today's Deposits</div>
                <div class="kpi-num c-gold" id="dTodayDeposits">0</div>
              </div>
              <div style="background:var(--surface);padding:12px;border-radius:10px;border:1px solid var(--border);">
                <div class="kpi-lbl">Today's Withdrawals</div>
                <div class="kpi-num c-accent" id="dTodayWithdrawals">0</div>
              </div>
            </div>
          </div>
          <div class="card">
            <h3>Recent Transactions</h3>
            <div class="table-wrap">
              <table>
                <thead><tr><th>User</th><th>Type</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody id="dRecentTxBody"><tr><td colspan="4" style="color:var(--muted);">Loading...</td></tr></tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. MATCHES & RESULTS -->
      <section id="sec-matches" class="page-sec hidden">
        <div class="subtabs">
          <button class="subtab active" data-msub="m-list">All & Filtered Matches</button>
          <button class="subtab" data-msub="m-create">+ Create / Duplicate Match</button>
          <button class="subtab" data-msub="m-bulk">Bulk Match Creation</button>
          <button class="subtab" data-msub="m-results">Result & Payout Settlement</button>
        </div>

        <div id="m-list" class="m-panel card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <h3 style="margin:0;">All Tournaments</h3>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <input id="matchSearch" placeholder="Search match title..." style="width:200px;" />
              <select id="matchStatusFilter" style="width:160px;">
                <option value="ALL">All Statuses</option>
                <option value="UPCOMING">Upcoming</option>
                <option value="LIVE">Live</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
                <option value="DRAFT">Draft</option>
              </select>
            </div>
          </div>
          <div class="export-bar">
            <span class="export-label">Export Matches:</span>
            <button class="exp-btn" onclick="exportData('tournaments','copy')">Copy</button>
            <button class="exp-btn" onclick="exportData('tournaments','csv')">CSV</button>
            <button class="exp-btn" onclick="exportData('tournaments','excel')">Excel</button>
            <button class="exp-btn" onclick="exportData('tournaments','pdf')">PDF</button>
            <button class="exp-btn" onclick="exportData('tournaments','print')">Print</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Match & Schedule</th>
                  <th>Mode & Map</th>
                  <th>Fee / Prize / Kill</th>
                  <th>Slots</th>
                  <th>Room Details</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody id="matchesTableBody"></tbody>
            </table>
          </div>
        </div>

        <div id="m-create" class="m-panel card hidden">
          <h3 id="matchFormHeading">Create New Tournament</h3>
          <input type="hidden" id="editingMatchId" />
          <div class="grid-3">
            <div><label>Match Name</label><input id="fMatchTitle" placeholder="e.g. Bermuda Solo #101" /></div>
            <div>
              <label>Game Mode</label>
              <select id="fMatchMode">
                <option value="per_kill|Per Kill">Per Kill</option>
                <option value="cs_1v1|CS 1vs1">CS 1vs1</option>
                <option value="cs_head|CS Head">CS Head</option>
                <option value="lw_1v1|LW 1vs1">LW 1vs1</option>
                <option value="lw_2v2|LW 2vs2">LW 2vs2</option>
                <option value="lw_head|LW Head">LW Head</option>
                <option value="lw_10rs|LW 10 RS">LW 10 RS</option>
                <option value="cs_2v2|CS 2vs2">CS 2vs2</option>
                <option value="free_match|Free Match">Free Match</option>
                <option value="cs_10rs|CS 10RS">CS 10RS</option>
                <option value="lw_loss_first|LW Loss First">LW Loss First</option>
                <option value="ump_only|UMP Only">UMP Only</option>
              </select>
            </div>
            <div>
              <label>Match Type</label>
              <select id="fMatchType"><option value="SOLO">SOLO</option><option value="DUO">DUO</option><option value="SQUAD">SQUAD</option></select>
            </div>
            <div>
              <label>Map Selection</label>
              <select id="fMatchMap">
                <option value="Bermuda">Bermuda</option><option value="Purgatory">Purgatory</option>
                <option value="Kalahari">Kalahari</option><option value="Alpine">Alpine</option>
                <option value="Nexterra">Nexterra</option><option value="Lone Wolf">Lone Wolf</option>
                <option value="Clash Squad">Clash Squad</option>
              </select>
            </div>
            <div><label>Entry Fee (0 for Free)</label><input id="fEntryFee" type="number" value="10" min="0" /></div>
            <div><label>Total Prize Pool</label><input id="fPrizePool" type="number" value="240" min="0" /></div>
            <div><label>Per Kill Reward</label><input id="fPerKill" type="number" value="4" min="0" /></div>
            <div><label>1st / 2nd / 3rd Prize (Note)</label><input id="fRankPrizes" placeholder="e.g. 100 / 60 / 40" /></div>
            <div><label>Total Slots</label><input id="fTotalSlots" type="number" value="48" min="2" max="100" /></div>
            <div><label>Match Date & Time</label><input id="fMatchTime" type="datetime-local" /></div>
            <div><label>Room ID (Optional)</label><input id="fRoomId" placeholder="Leave blank until release" /></div>
            <div><label>Room Password (Optional)</label><input id="fRoomPass" placeholder="Leave blank until release" /></div>
            <div>
              <label>Match Banner (Gallery Pick or URL)</label>
              <input type="file" id="fBannerFile" accept="image/*" />
              <div id="fBannerStatus" class="upload-status"></div>
              <input id="fBannerUrl" placeholder="Auto-filled after upload or paste URL" />
              <img id="fBannerPreview" class="img-preview" alt="Match Banner Preview" />
            </div>
            <div><label>YouTube Live URL (Optional)</label><input id="fStreamUrl" placeholder="https://youtube.com/..." /></div>
            <div>
              <label>Allow Joining?</label>
              <select id="fAllowJoin"><option value="true">Yes (Open)</option><option value="false">No (Locked)</option></select>
            </div>
          </div>
          <div style="margin-top:12px;">
            <label>Match Rules & Refund Policy</label>
            <textarea id="fMatchRules" rows="3">1. Minimum level 40 required. Screen recording mandatory.
2. No hacks, teaming, or emulator. Full refund if cancelled by admin.</textarea>
          </div>
          <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn" id="btnPublishMatch">Publish Match</button>
            <button class="btn btn-gold" id="btnSaveDraftMatch">Save as Draft</button>
            <button class="btn btn-dark" id="btnResetMatchForm">Clear Form</button>
          </div>
        </div>

        <div id="m-bulk" class="m-panel card hidden">
          <h3>Bulk Match Creation</h3>
          <p style="color:var(--muted);font-size:13px;">Create multiple tournaments in one click with automatic time intervals.</p>
          <div class="grid-3">
            <div><label>Base Title Prefix</label><input id="bPrefix" value="Bermuda Per Kill" /></div>
            <div>
              <label>Game Mode</label>
              <select id="bMode">
                <option value="per_kill|Per Kill">Per Kill</option>
                <option value="cs_1v1|CS 1vs1">CS 1vs1</option>
                <option value="lw_1v1|LW 1vs1">LW 1vs1</option>
                <option value="cs_2v2|CS 2vs2">CS 2vs2</option>
                <option value="free_match|Free Match">Free Match</option>
              </select>
            </div>
            <div><label>Number of Matches (1–20)</label><input id="bCount" type="number" value="5" min="1" max="20" /></div>
            <div><label>First Match Start Time</label><input id="bStartTime" type="datetime-local" /></div>
            <div><label>Interval Between Matches (Minutes)</label><input id="bInterval" type="number" value="30" min="5" /></div>
            <div><label>Entry Fee</label><input id="bEntry" type="number" value="10" min="0" /></div>
            <div><label>Prize Pool</label><input id="bPrize" type="number" value="240" min="0" /></div>
            <div><label>Per Kill Reward</label><input id="bPerKill" type="number" value="4" min="0" /></div>
            <div><label>Slots per Match</label><input id="bSlots" type="number" value="48" min="2" /></div>
          </div>
          <button class="btn" id="btnCreateBulk" style="margin-top:16px;">Publish All Matches</button>
        </div>

        <div id="m-results" class="m-panel card hidden">
          <h3>Result Management & Payout Calculator</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:end;margin-bottom:16px;">
            <div style="flex:1;min-width:250px;">
              <label>Select Tournament</label>
              <select id="resMatchSelect"></select>
            </div>
            <button class="btn" id="btnLoadResultPlayers">Load Participants</button>
          </div>
          <div id="resMatchSummary" class="hidden" style="background:var(--surface);padding:12px;border-radius:9px;margin-bottom:14px;font-size:13px;"></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Slot</th><th>Player IGN</th><th>FF UID</th><th>Rank</th><th>Kills</th><th>Rank Bonus</th><th>Total Win</th></tr></thead>
              <tbody id="resPlayersBody"><tr><td colspan="7" style="color:var(--muted);text-align:center;">Select a match to calculate results.</td></tr></tbody>
            </table>
          </div>
          <button class="btn btn-gold hidden" id="btnApproveResults" style="margin-top:16px;">Approve & Credit Winnings</button>
        </div>
      </section>

      <!-- 3. GAME MODES -->
      <section id="sec-gamemodes" class="page-sec hidden">
        <div class="card">
          <h3 id="gmFormHeading">Add / Update Game Mode (Future-Proof)</h3>
          <p style="color:var(--muted);font-size:12.5px;margin-top:-8px;">Naya mode add karein ya neeche kisi bhi default mode par Edit dabakar gallery se image / status badlein—bina app update ke live change hoga.</p>
          <div class="grid-3">
            <div><label>Mode ID (e.g. per_kill, cs_1v1, nh45)</label><input id="gmId" placeholder="cs_10rs" /></div>
            <div><label>Display Name</label><input id="gmName" placeholder="CS 10RS" /></div>
            <div><label>Subtitle / Tag (Optional)</label><input id="gmSubtitle" placeholder="e.g. Solo • Duo • 1v1" /></div>
            <div><label>Display Order</label><input id="gmOrder" type="number" value="1" /></div>
            <div>
              <label>Status</label>
              <select id="gmActive">
                <option value="true">Active (Playable)</option>
                <option value="coming_soon">Coming Soon (Locked)</option>
                <option value="false">Inactive (Hidden)</option>
              </select>
            </div>
            <div>
              <label>Mode Card Image (Gallery Pick or URL)</label>
              <input type="file" id="gmImageFile" accept="image/*" />
              <div id="gmImageStatus" class="upload-status"></div>
              <input id="gmImage" placeholder="Auto-filled after upload or paste URL" />
              <img id="gmImagePreview" class="img-preview" alt="Mode Card Preview" />
            </div>
          </div>
          <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn" id="btnSaveGameMode">Save Game Mode</button>
            <button class="btn btn-dark" type="button" id="btnResetGameMode">Clear Form</button>
          </div>
        </div>
        <div class="card">
          <h3>Game Modes List (Default + Custom)</h3>
          <div class="export-bar">
            <span class="export-label">Export Game Modes:</span>
            <button class="exp-btn" onclick="exportData('gameModes','copy')">Copy</button>
            <button class="exp-btn" onclick="exportData('gameModes','csv')">CSV</button>
            <button class="exp-btn" onclick="exportData('gameModes','excel')">Excel</button>
            <button class="exp-btn" onclick="exportData('gameModes','pdf')">PDF</button>
            <button class="exp-btn" onclick="exportData('gameModes','print')">Print</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Mode ID</th><th>Name & Subtitle</th><th>Preview</th><th>Status</th><th>Action</th></tr></thead>
              <tbody id="gameModesBody"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 4. BANNERS & MEDIA -->
      <section id="sec-banners" class="page-sec hidden">
        <div class="card">
          <h3>4 Home Screen Banners (Direct Gallery Upload)</h3>
          <p style="color:var(--muted);font-size:12.5px;margin-top:-8px;">Har banner slot me gallery se photo chunte hi auto-upload hogi. Save dabate hi app ke Home slider me bina APK update ke live dikhegi.</p>
          <div class="grid-2" id="homeFourBannersGrid"></div>
          <button class="btn" id="btnSaveFourBanners" style="margin-top:16px;">Save All 4 Home Banners</button>
        </div>

        <div class="card">
          <h3>Add Extra Custom Banner</h3>
          <div class="grid-3">
            <div><label>Banner Title</label><input id="bnTitle" placeholder="25% First Deposit Offer" /></div>
            <div>
              <label>Banner Image (Gallery Pick or URL)</label>
              <input type="file" id="bnFile" accept="image/*" />
              <div id="bnStatus" class="upload-status"></div>
              <input id="bnUrl" placeholder="Auto-filled after upload or paste URL" />
              <img id="bnPreview" class="img-preview" alt="Banner Preview" />
            </div>
            <div><label>Click Action Link (Optional)</label><input id="bnLink" placeholder="wallet / refer / modeId / https://..." /></div>
            <div><label>Display Order</label><input id="bnOrder" type="number" value="5" /></div>
            <div><label>Status</label><select id="bnActive"><option value="true">Active</option><option value="false">Inactive</option></select></div>
          </div>
          <button class="btn" id="btnSaveBanner" style="margin-top:14px;">Publish Extra Banner</button>
        </div>

        <div class="card">
          <h3>All Saved Banners</h3>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Order</th><th>Title</th><th>Preview</th><th>Click Action</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody id="bannersBody"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 5. USERS & DEVICES -->
      <section id="sec-users" class="page-sec hidden">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
            <h3 style="margin:0;">Registered Users</h3>
            <input id="userSearchInput" placeholder="Search username, email, UID, FF UID..." style="max-width:300px;" />
          </div>
          <div class="export-bar">
            <span class="export-label">Export Users:</span>
            <button class="exp-btn" onclick="exportData('users','copy')">Copy</button>
            <button class="exp-btn" onclick="exportData('users','csv')">CSV</button>
            <button class="exp-btn" onclick="exportData('users','excel')">Excel</button>
            <button class="exp-btn" onclick="exportData('users','pdf')">PDF</button>
            <button class="exp-btn" onclick="exportData('users','print')">Print</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>User & IGN</th><th>UID / FF UID</th><th>Playable Balance</th><th>Device</th><th>Status</th><th>Controls</th></tr></thead>
              <tbody id="usersBody"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 6. WALLET -->
      <section id="sec-wallet" class="page-sec hidden">
        <div class="card">
          <h3>Manual Wallet Adjustment</h3>
          <p style="color:var(--muted);font-size:12.5px;">Add test balance or adjust user wallet. Every entry is recorded in the audit log.</p>
          <div class="grid-3">
            <div><label>User UID</label><input id="wUserId" placeholder="Paste User UID" /></div>
            <div>
              <label>Wallet Bucket</label>
              <select id="wBucket">
                <option value="depositCoins">Deposit Balance</option>
                <option value="winCoins">Winning Balance</option>
                <option value="bonusCoins">Bonus Balance</option>
                <option value="referralCoins">Referral Balance</option>
              </select>
            </div>
            <div><label>Action</label><select id="wAction"><option value="CREDIT">Credit (+ Add)</option><option value="DEBIT">Debit (- Deduct)</option></select></div>
            <div><label>Amount</label><input id="wAmount" type="number" min="1" value="100" /></div>
            <div><label>Reason (Required)</label><input id="wReason" placeholder="e.g. Test balance / Deposit verified" /></div>
          </div>
          <button class="btn" id="btnAdjustWallet" style="margin-top:14px;">Update Wallet</button>
        </div>
        <div class="card">
          <h3>Wallet Transaction History</h3>
          <div class="export-bar">
            <span class="export-label">Export Ledger:</span>
            <button class="exp-btn" onclick="exportData('transactions','copy')">Copy</button>
            <button class="exp-btn" onclick="exportData('transactions','csv')">CSV</button>
            <button class="exp-btn" onclick="exportData('transactions','excel')">Excel</button>
            <button class="exp-btn" onclick="exportData('transactions','pdf')">PDF</button>
            <button class="exp-btn" onclick="exportData('transactions','print')">Print</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Tx ID</th><th>User ID</th><th>Type & Bucket</th><th>Amount</th><th>Note</th><th>Time</th></tr></thead>
              <tbody id="txLedgerBody"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 7. PAYMENTS & DEPOSITS -->
      <section id="sec-deposits" class="page-sec hidden">
        <div class="card">
          <h3>Payment Gateway & Wallet Limits (<code>appConfig/payment</code>)</h3>
          <div class="grid-3">
            <div><label>SpacePay Create Order Endpoint URL</label><input id="payGatewayUrl" placeholder="https://www.fraghexa.in/api/spacepay?action=create" /></div>
            <div><label>Minimum Deposit (Diamonds)</label><input id="payMinDep" type="number" value="10" min="1" /></div>
            <div><label>Minimum Withdrawal (Diamonds)</label><input id="payMinWith" type="number" value="50" min="1" /></div>
          </div>
          <button class="btn" id="btnSavePaymentCfg" style="margin-top:14px;">Save Payment Settings</button>
        </div>

        <div class="card">
          <h3>Deposit Orders</h3>
          <div class="export-bar">
            <span class="export-label">Export Deposits:</span>
            <button class="exp-btn" onclick="exportData('deposits','copy')">Copy</button>
            <button class="exp-btn" onclick="exportData('deposits','csv')">CSV</button>
            <button class="exp-btn" onclick="exportData('deposits','excel')">Excel</button>
            <button class="exp-btn" onclick="exportData('deposits','pdf')">PDF</button>
            <button class="exp-btn" onclick="exportData('deposits','print')">Print</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Order ID</th><th>User</th><th>Amount</th><th>Gateway</th><th>Status</th><th>Date</th></tr></thead>
              <tbody id="depositsBody"><tr><td colspan="6" style="color:var(--muted);text-align:center;">Loading deposits...</td></tr></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 8. WITHDRAWALS -->
      <section id="sec-withdrawals" class="page-sec hidden">
        <div class="card">
          <h3>Withdrawal Requests</h3>
          <div class="export-bar">
            <span class="export-label">Export Withdrawals:</span>
            <button class="exp-btn" onclick="exportData('withdrawals','copy')">Copy</button>
            <button class="exp-btn" onclick="exportData('withdrawals','csv')">CSV</button>
            <button class="exp-btn" onclick="exportData('withdrawals','excel')">Excel</button>
            <button class="exp-btn" onclick="exportData('withdrawals','pdf')">PDF</button>
            <button class="exp-btn" onclick="exportData('withdrawals','print')">Print</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>UPI ID</th><th>Amount</th><th>Requested</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody id="withdrawalsBody"></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 9. BONUS MANAGEMENT -->
      <section id="sec-bonus" class="page-sec hidden">
        <div class="card">
          <h3>First Deposit Bonus Settings</h3>
          <div class="grid-3">
            <div><label>First Deposit Offer</label><select id="bnsEnabled"><option value="true">Enabled</option><option value="false">Disabled</option></select></div>
            <div><label>First Deposit Bonus (%)</label><input id="bnsPercent" type="number" value="25" /></div>
            <div><label>Subsequent Deposits (%)</label><input id="bnsSubPercent" type="number" value="0" disabled /></div>
          </div>
          <button class="btn" id="btnSaveBonusCfg" style="margin-top:14px;">Save Bonus Rules</button>
        </div>
      </section>

      <!-- 10. REFERRAL MANAGEMENT -->
      <section id="sec-referrals" class="page-sec hidden">
        <div class="card">
          <h3>Refer & Earn Settings</h3>
          <div class="grid-3">
            <div><label>Referral System</label><select id="refEnabled"><option value="true">Enabled</option><option value="false">Disabled</option></select></div>
            <div><label>Reward per Referral</label><input id="refReward" type="number" value="2" /></div>
            <div><label>Eligibility Rule</label><input id="refRule" value="First paid match join or deposit" /></div>
          </div>
          <button class="btn" id="btnSaveRefCfg" style="margin-top:14px;">Save Referral Settings</button>
        </div>
      </section>

      <!-- 11. NOTIFICATIONS -->
      <section id="sec-notifications" class="page-sec hidden">
        <div class="card">
          <h3>Send Notification</h3>
          <div class="grid-3">
            <div><label>Title</label><input id="ntTitle" placeholder="Room ID Released!" /></div>
            <div>
              <label>Target Audience</label>
              <select id="ntAudience">
                <option value="ALL">All Users</option>
                <option value="UPCOMING_PLAYERS">Players in Upcoming Matches</option>
                <option value="SINGLE_USER">Specific User UID</option>
              </select>
            </div>
            <div><label>Target UID / Match ID (Optional)</label><input id="ntTargetId" placeholder="Optional" /></div>
          </div>
          <div style="margin-top:12px;"><label>Message</label><textarea id="ntMsg" rows="2" placeholder="Join room 10 mins before match start..."></textarea></div>
          <button class="btn" id="btnSendNotif" style="margin-top:14px;">Send Notification</button>
        </div>
      </section>

      <!-- 12. ANNOUNCEMENTS -->
      <section id="sec-announcements" class="page-sec hidden">
        <div class="card">
          <h3>Home Screen Announcements</h3>
          <div class="grid-2">
            <div><label>Announcement Text</label><input id="annMsg" placeholder="Frag Hexa par Deposit Karo first Top-up per 25% Bonus" /></div>
            <div><label>Status</label><select id="annActive"><option value="true">Active</option><option value="false">Inactive</option></select></div>
          </div>
          <button class="btn" id="btnSaveAnnouncement" style="margin-top:14px;">Publish Announcement</button>
        </div>
        <div class="card">
          <h3>Announcements List</h3>
          <div class="table-wrap">
            <table><thead><tr><th>Message</th><th>Status</th><th>Action</th></tr></thead><tbody id="annBody"></tbody></table>
          </div>
        </div>
      </section>

      <!-- 13. CUSTOMER SUPPORT -->
      <section id="sec-support" class="page-sec hidden">
        <div class="card">
          <h3>Customer Support Tickets</h3>
          <div class="export-bar">
            <span class="export-label">Export Tickets:</span>
            <button class="exp-btn" onclick="exportData('support','copy')">Copy</button>
            <button class="exp-btn" onclick="exportData('support','csv')">CSV</button>
            <button class="exp-btn" onclick="exportData('support','excel')">Excel</button>
            <button class="exp-btn" onclick="exportData('support','pdf')">PDF</button>
            <button class="exp-btn" onclick="exportData('support','print')">Print</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>User</th><th>Category</th><th>Issue</th><th>Status</th><th>Action</th></tr></thead>
              <tbody id="supportBody"><tr><td colspan="5" style="color:var(--muted);text-align:center;">No open support tickets.</td></tr></tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 14. STAFF & PERMISSIONS -->
      <section id="sec-staff" class="page-sec hidden">
        <div class="card">
          <h3>Add Staff / Host Account</h3>
          <div class="grid-3">
            <div><label>Firebase Auth UID</label><input id="stUid" placeholder="Paste staff user UID" /></div>
            <div><label>Staff Name / Email</label><input id="stName" placeholder="host1@fraghexa.com" /></div>
            <div>
              <label>Role</label>
              <select id="stRole">
                <option value="SUPER_ADMIN">Super Admin</option>
                <option value="MATCH_MANAGER">Match Manager</option>
                <option value="RESULT_MANAGER">Result Manager</option>
                <option value="PAYMENT_MANAGER">Payment Manager</option>
                <option value="SUPPORT_AGENT">Customer Support</option>
                <option value="NOTIF_MANAGER">Notification Manager</option>
              </select>
            </div>
          </div>
          <button class="btn" id="btnAddStaff" style="margin-top:14px;">Add Staff</button>
        </div>
        <div class="card">
          <h3>Authorized Staff</h3>
          <div class="table-wrap">
            <table><thead><tr><th>UID</th><th>Name</th><th>Role</th><th>Action</th></tr></thead><tbody id="staffBody"></tbody></table>
          </div>
        </div>
      </section>

      <!-- 15. REPORTS & EXPORTS -->
      <section id="sec-reports" class="page-sec hidden">
        <div class="card">
          <h3>Reports & Data Export</h3>
          <p style="color:var(--muted);font-size:13px;margin-top:0;">Export any database report using Copy, CSV, Excel, PDF, or Print.</p>
          <div class="grid-2" id="reportsCardsGrid"></div>
        </div>
      </section>

      <!-- 16. APP SETTINGS + WEBSITE / APK CMS -->
      <section id="sec-settings" class="page-sec hidden">
        <div class="card">
          <h3>App Settings (<code>appConfig/general</code>)</h3>
          <div class="grid-3">
            <div><label>App Display Name</label><input id="cfgAppName" value="FRAG HEXA" /></div>
            <div><label>Support Telegram / WhatsApp URL</label><input id="cfgSupportUrl" placeholder="https://t.me/..." /></div>
            <div><label>Maintenance Mode</label><select id="cfgMaint"><option value="false">Off (Live)</option><option value="true">On (Maintenance)</option></select></div>
            <div><label>Minimum App Version</label><input id="cfgMinVer" value="1.0.0" /></div>
            <div><label>Privacy Policy URL</label><input id="cfgPrivacy" placeholder="https://..." /></div>
            <div><label>Terms & Refund Policy URL</label><input id="cfgTerms" placeholder="https://..." /></div>
          </div>
          <button class="btn" id="btnSaveSettings" style="margin-top:16px;">Save Settings</button>
        </div>

        <div class="card">
          <h3>Website APK Link, Screenshots & Live Stats (<code>appConfig/website</code>)</h3>
          <p style="color:var(--muted);font-size:12.5px;margin-top:-8px;">Yahan se APK link aur screenshots save karte hi website (<code>/api/site-config</code>) par live update ho jayenge. Stats overrides khali chhodoge to Firestore ke real counts auto-show honge.</p>

          <div class="grid-2" style="margin-bottom:14px;">
            <div>
              <label>APK Download Link (Direct APK / Release URL)</label>
              <input id="webApkUrl" placeholder="https://github.com/.../FragHexa.apk" />
            </div>
            <div>
              <label>App Version Label</label>
              <input id="webApkVersion" placeholder="v1.0.0" />
            </div>
          </div>

          <h4 style="margin-top:10px;color:var(--accent);">App Screenshots (Gallery Pick or Image URL)</h4>
          <div class="grid-3">
            <div class="banner-slot-card">
              <strong style="font-size:12.5px;">1. Home Screen</strong>
              <input type="file" id="shotHomeFile" accept="image/*" />
              <div id="shotHomeStatus" class="upload-status"></div>
              <input id="shotHomeUrl" placeholder="Image URL" />
              <img id="shotHomePreview" class="img-preview" alt="Home Preview" />
            </div>

            <div class="banner-slot-card">
              <strong style="font-size:12.5px;">2. Wallet Screen</strong>
              <input type="file" id="shotWalletFile" accept="image/*" />
              <div id="shotWalletStatus" class="upload-status"></div>
              <input id="shotWalletUrl" placeholder="Image URL" />
              <img id="shotWalletPreview" class="img-preview" alt="Wallet Preview" />
            </div>

            <div class="banner-slot-card">
              <strong style="font-size:12.5px;">3. Add Coins Screen</strong>
              <input type="file" id="shotAddFile" accept="image/*" />
              <div id="shotAddStatus" class="upload-status"></div>
              <input id="shotAddUrl" placeholder="Image URL" />
              <img id="shotAddPreview" class="img-preview" alt="Add Coins Preview" />
            </div>

            <div class="banner-slot-card">
              <strong style="font-size:12.5px;">4. Withdraw Screen</strong>
              <input type="file" id="shotWithdrawFile" accept="image/*" />
              <div id="shotWithdrawStatus" class="upload-status"></div>
              <input id="shotWithdrawUrl" placeholder="Image URL" />
              <img id="shotWithdrawPreview" class="img-preview" alt="Withdraw Preview" />
            </div>

            <div class="banner-slot-card">
              <strong style="font-size:12.5px;">5. Support Screen</strong>
              <input type="file" id="shotSupportFile" accept="image/*" />
              <div id="shotSupportStatus" class="upload-status"></div>
              <input id="shotSupportUrl" placeholder="Image URL" />
              <img id="shotSupportPreview" class="img-preview" alt="Support Preview" />
            </div>
          </div>

          <h4 style="margin-top:16px;color:var(--gold);">Optional Stats Override (Leave Blank for Auto Live Count)</h4>
          <div class="grid-3">
            <div><label>Registered Players Override</label><input id="statOverridePlayers" type="number" placeholder="Auto from users" /></div>
            <div><label>Matches Completed Override</label><input id="statOverrideMatches" type="number" placeholder="Auto from tournaments" /></div>
            <div><label>New Tournaments Override</label><input id="statOverrideNewTourneys" type="number" placeholder="Auto upcoming/live" /></div>
          </div>

          <button class="btn" id="btnSaveWebsiteCfg" style="margin-top:16px;">Save Website & APK Config</button>
        </div>
      </section>

      <!-- 17. SECURITY & AUDIT LOGS -->
      <section id="sec-logs" class="page-sec hidden">
        <div class="card">
          <h3>Security & Audit Logs</h3>
          <div class="export-bar">
            <span class="export-label">Export Audit Logs:</span>
            <button class="exp-btn" onclick="exportData('logs','copy')">Copy</button>
            <button class="exp-btn" onclick="exportData('logs','csv')">CSV</button>
            <button class="exp-btn" onclick="exportData('logs','excel')">Excel</button>
            <button class="exp-btn" onclick="exportData('logs','pdf')">PDF</button>
            <button class="exp-btn" onclick="exportData('logs','print')">Print</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Timestamp</th><th>Admin / Staff</th><th>Action</th><th>Details</th></tr></thead>
              <tbody id="logsBody"></tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  </div>
</div>

<!-- ROOM & PARTICIPANTS MODAL -->
<div id="roomModal" class="modal-backdrop hidden">
  <div class="modal-box">
    <h3 id="rmTitle">Manage Match Room & Participants</h3>
    <input type="hidden" id="rmMatchId" />
    <div class="grid-2" style="margin-bottom:12px;">
      <div><label>Room ID</label><input id="rmRoomId" placeholder="e.g. 54829104" /></div>
      <div><label>Room Password</label><input id="rmRoomPass" placeholder="e.g. 8899" /></div>
      <div>
        <label>Match Status</label>
        <select id="rmStatus">
          <option value="UPCOMING">UPCOMING</option><option value="LIVE">LIVE</option>
          <option value="COMPLETED">COMPLETED</option><option value="CANCELLED">CANCELLED</option>
          <option value="DRAFT">DRAFT</option>
        </select>
      </div>
      <div>
        <label>Allow Joining</label>
        <select id="rmAllowJoin"><option value="true">Open</option><option value="false">Locked</option></select>
      </div>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-bottom:16px;">
      <button class="btn btn-dark btn-sm" id="btnCloseRm">Close</button>
      <button class="btn btn-sm" id="btnSaveRm">Save Room & Status</button>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <h4 style="margin:0;">Joined Participants (<span id="rmPartCount">0</span>)</h4>
      <div style="display:flex;gap:4px;">
        <button class="exp-btn" onclick="exportData('currentParticipants','copy')">Copy</button>
        <button class="exp-btn" onclick="exportData('currentParticipants','csv')">CSV</button>
        <button class="exp-btn" onclick="exportData('currentParticipants','excel')">Excel</button>
        <button class="exp-btn" onclick="exportData('currentParticipants','pdf')">PDF</button>
        <button class="exp-btn" onclick="exportData('currentParticipants','print')">Print</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Slot</th><th>IGN</th><th>FF UID</th><th>Fee</th></tr></thead>
        <tbody id="rmParticipantsBody"></tbody>
      </table>
    </div>
  </div>
</div>

<div id="toast" class="toast"></div>

<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
  import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
  import {
    getFirestore, collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc,
    query, where, onSnapshot, increment, writeBatch
  } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

  const LOGO_URL = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiDIo9pcJ-dWmed4r7kpOpMz3TGFPL5TqJBZZD3aiGInWNIZD9M0yGZ5uhuDAO-djRC-9pfOAuz1pI_WOueCivILrlN0k1aenLR1kPjkb6dbSMPRa3_B7F7mIipEYltp-xUgOX3hMDTFq_JhtUfi60tybLTy_IKceTkZcPcN-DHFUSp0oTF-E52LDb1wtU/s1600/logo.png";

  const CLOUDINARY_CLOUD_NAME = "oh30u4mp";
  const CLOUDINARY_UPLOAD_PRESET = "fraghexa_preset";

  const DEFAULT_GAME_MODES = [
    { id: "per_kill", name: "Per Kill", displayOrder: 1, isActive: true },
    { id: "cs_1v1", name: "CS 1vs1", displayOrder: 2, isActive: true },
    { id: "cs_head", name: "CS Head", displayOrder: 3, isActive: true },
    { id: "lw_1v1", name: "LW 1vs1", displayOrder: 4, isActive: true },
    { id: "lw_2v2", name: "LW 2vs2", displayOrder: 5, isActive: true },
    { id: "lw_head", name: "LW Head", displayOrder: 6, isActive: true },
    { id: "lw_10rs", name: "LW 10 RS", displayOrder: 7, isActive: true },
    { id: "cs_2v2", name: "CS 2vs2", displayOrder: 8, isActive: true },
    { id: "free_match", name: "Free Match", displayOrder: 9, isActive: true },
    { id: "cs_10rs", name: "CS 10RS", displayOrder: 10, isActive: true },
    { id: "lw_loss_first", name: "LW Loss First", displayOrder: 11, isActive: true },
    { id: "ump_only", name: "UMP Only", displayOrder: 12, isActive: true }
  ];

  const firebaseConfig = {
    apiKey: "AIzaSyD28uDI_10ExoI_UmItReWXBArzCqxT77o",
    authDomain: "frag-hexa.firebaseapp.com",
    databaseURL: "https://frag-hexa-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "frag-hexa",
    storageBucket: "frag-hexa.firebasestorage.app",
    messagingSenderId: "200443531647",
    appId: "1:200443531647:web:e9c9554ef523074a0f8a4a"
  };

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  let currentAdmin = null;
  let listenersStarted = false;
  let store = {
    tournaments: [], users: [], transactions: [], withdrawals: [],
    deposits: [], gameModes: [], banners: [], announcements: [],
    support: [], staff: [], logs: [], currentParticipants: []
  };
  let settlementPlayers = [];
  let settlementMatch = null;
  let fourBannersState = [
    { title: "Banner 1", imageUrl: "", clickLink: "", active: true },
    { title: "Banner 2", imageUrl: "", clickLink: "", active: true },
    { title: "Banner 3", imageUrl: "", clickLink: "", active: true },
    { title: "Banner 4", imageUrl: "", clickLink: "", active: true }
  ];

  const ROLE_SECTIONS = {
    SUPER_ADMIN: null,
    ADMIN: null,
    MATCH_MANAGER: ["sec-dashboard", "sec-matches", "sec-gamemodes"],
    RESULT_MANAGER: ["sec-dashboard", "sec-matches"],
    PAYMENT_MANAGER: ["sec-dashboard", "sec-wallet", "sec-deposits", "sec-withdrawals", "sec-reports"],
    SUPPORT_AGENT: ["sec-dashboard", "sec-users", "sec-support"],
    NOTIF_MANAGER: ["sec-dashboard", "sec-banners", "sec-notifications", "sec-announcements"]
  };

  const toast = (msg, err = false) => {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.style.borderColor = err ? "var(--danger)" : "var(--accent)";
    el.style.display = "block";
    setTimeout(() => (el.style.display = "none"), 3400);
  };

  async function uploadToCloudinary(file) {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
    const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: fd
    });
    const data = await res.json();
    if (!data.secure_url) throw new Error(data.error?.message || "Cloudinary upload failed");
    return data.secure_url;
  }

  function bindImagePicker(fileInputId, urlInputId, previewImgId, statusDivId) {
    const fileInput = document.getElementById(fileInputId);
    const urlInput = document.getElementById(urlInputId);
    const previewImg = document.getElementById(previewImgId);
    const statusDiv = document.getElementById(statusDivId);
    if (!fileInput || !urlInput) return;

    urlInput.addEventListener("input", () => {
      const val = urlInput.value.trim();
      if (previewImg) {
        previewImg.src = val;
        previewImg.style.display = val ? "block" : "none";
      }
    });

    fileInput.addEventListener("change", async () => {
      const file = fileInput.files[0];
      if (!file) return;
      if (statusDiv) {
        statusDiv.style.color = "var(--gold)";
        statusDiv.textContent = "Uploading image...";
      }
      try {
        const secureUrl = await uploadToCloudinary(file);
        urlInput.value = secureUrl;
        if (previewImg) {
          previewImg.src = secureUrl;
          previewImg.style.display = "block";
        }
        if (statusDiv) {
          statusDiv.style.color = "var(--accent)";
          statusDiv.textContent = "Uploaded ✓";
        }
        toast("Image uploaded!");
      } catch (err) {
        if (statusDiv) {
          statusDiv.style.color = "var(--danger)";
          statusDiv.textContent = "Error: " + err.message;
        }
        toast("Image upload failed: " + err.message, true);
      }
    });
  }

  bindImagePicker("fBannerFile", "fBannerUrl", "fBannerPreview", "fBannerStatus");
  bindImagePicker("gmImageFile", "gmImage", "gmImagePreview", "gmImageStatus");
  bindImagePicker("bnFile", "bnUrl", "bnPreview", "bnStatus");

  bindImagePicker("shotHomeFile", "shotHomeUrl", "shotHomePreview", "shotHomeStatus");
  bindImagePicker("shotWalletFile", "shotWalletUrl", "shotWalletPreview", "shotWalletStatus");
  bindImagePicker("shotAddFile", "shotAddUrl", "shotAddPreview", "shotAddStatus");
  bindImagePicker("shotWithdrawFile", "shotWithdrawUrl", "shotWithdrawPreview", "shotWithdrawStatus");
  bindImagePicker("shotSupportFile", "shotSupportUrl", "shotSupportPreview", "shotSupportStatus");

  function renderFourBannersGrid() {
    const grid = document.getElementById("homeFourBannersGrid");
    grid.innerHTML = fourBannersState.map((b, idx) => `
      <div class="banner-slot-card">
        <div class="banner-slot-head">
          <strong style="color:var(--accent);font-size:13px;">Home Banner #${idx + 1}</strong>
          <label style="display:flex;align-items:center;gap:6px;margin:0;cursor:pointer;">
            <input type="checkbox" id="hbActive_${idx}" ${b.active !== false ? "checked" : ""} style="width:auto;" />
            <span>Active</span>
          </label>
        </div>
        <div>
          <label>Select Image from Gallery</label>
          <input type="file" id="hbFile_${idx}" accept="image/*" />
          <div id="hbStatus_${idx}" class="upload-status"></div>
        </div>
        <div>
          <label>Banner Image URL</label>
          <input id="hbUrl_${idx}" value="${b.imageUrl || ""}" placeholder="Auto-filled on upload or paste URL" />
          <img id="hbPreview_${idx}" class="img-preview" src="${b.imageUrl || ""}" style="display:${b.imageUrl ? "block" : "none"};" alt="Banner ${idx + 1}" />
        </div>
        <div class="grid-2" style="gap:8px;">
          <div>
            <label>Banner Title</label>
            <input id="hbTitle_${idx}" value="${b.title || `Banner ${idx + 1}`}" placeholder="Offer Title" />
          </div>
          <div>
            <label>Click Action (Optional)</label>
            <input id="hbLink_${idx}" value="${b.clickLink || ""}" placeholder="wallet / refer / modeId / https://..." />
          </div>
        </div>
      </div>
    `).join("");

    for (let i = 0; i < 4; i++) {
      bindImagePicker(`hbFile_${i}`, `hbUrl_${i}`, `hbPreview_${i}`, `hbStatus_${i}`);
    }
  }

  document.getElementById("btnSaveFourBanners").onclick = async () => {
    const updated = [];
    const batch = writeBatch(db);

    for (let i = 0; i < 4; i++) {
      const title = document.getElementById(`hbTitle_${i}`).value.trim() || `Home Banner #${i + 1}`;
      const imageUrl = document.getElementById(`hbUrl_${i}`).value.trim();
      const clickLink = document.getElementById(`hbLink_${i}`).value.trim();
      const active = document.getElementById(`hbActive_${i}`).checked;

      updated.push({ title, imageUrl, clickLink, active, order: i + 1 });

      const slotDocRef = doc(db, "banners", `home_banner_${i + 1}`);
      if (imageUrl) {
        batch.set(slotDocRef, {
          id: `home_banner_${i + 1}`,
          title,
          imageUrl,
          clickLink,
          order: i + 1,
          isActive: active
        }, { merge: true });
      } else {
        batch.delete(slotDocRef);
      }
    }

    batch.set(doc(db, "appConfig", "homeBanners"), {
      banners: updated,
      updatedAt: Date.now()
    }, { merge: true });

    await batch.commit();
    fourBannersState = updated;
    await logAudit("HOME_BANNERS_UPDATED", "Updated 4 Home Screen Banners");
    toast("All 4 Home Banners saved & live!");
  };

  function applyRolePermissions(role) {
    const allowed = ROLE_SECTIONS[role];
    document.querySelectorAll(".nav-item").forEach((btn) => {
      if (!allowed || allowed.includes(btn.dataset.sec)) {
        btn.classList.remove("hidden");
      } else {
        btn.classList.add("hidden");
      }
    });
  }

  const reportModules = [
    { key: "users", title: "Registered Users Report", desc: "Player list, IGN, Free Fire UIDs, device bindings & wallet balances." },
    { key: "tournaments", title: "Tournaments Report", desc: "All upcoming, live, completed & cancelled tournaments with fees & prize pools." },
    { key: "transactions", title: "Wallet Transactions Report", desc: "Credit/debit history across Deposit, Win, Bonus & Referral balances." },
    { key: "deposits", title: "Payments & Deposits Report", desc: "Deposit orders, gateway references & payment statuses." },
    { key: "withdrawals", title: "Withdrawals Report", desc: "Pending, approved & rejected payout requests with UPI details." },
    { key: "logs", title: "Security & Audit Logs", desc: "Chronological record of admin & staff actions." }
  ];

  document.getElementById("reportsCardsGrid").innerHTML = reportModules.map((r) => `
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:16px;">
      <h4 style="margin:0 0 6px;color:var(--accent);">${r.title}</h4>
      <p style="font-size:12px;color:var(--muted);margin:0 0 12px;">${r.desc}</p>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button class="exp-btn" onclick="exportData('${r.key}','copy')">Copy</button>
        <button class="exp-btn" onclick="exportData('${r.key}','csv')">CSV</button>
        <button class="exp-btn" onclick="exportData('${r.key}','excel')">Excel</button>
        <button class="exp-btn" onclick="exportData('${r.key}','pdf')">PDF</button>
        <button class="exp-btn" onclick="exportData('${r.key}','print')">Print</button>
      </div>
    </div>
  `).join("");

  function formatRowsForExport(key) {
    const raw = store[key] || [];
    return raw.map((item) => {
      const clean = {};
      Object.keys(item).forEach((k) => {
        const val = item[k];
        if (val !== null && typeof val === "object") {
          clean[k] = JSON.stringify(val);
        } else if ((k.toLowerCase().includes("time") || k.toLowerCase().includes("at")) && typeof val === "number" && val > 1000000000000) {
          clean[k] = new Date(val).toLocaleString();
        } else {
          clean[k] = val ?? "";
        }
      });
      return clean;
    });
  }

  window.exportData = async (key, format) => {
    const rows = formatRowsForExport(key);
    if (!rows.length) return toast(`No data available in ${key} to export.`, true);

    const headers = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
    const title = `FRAG HEXA — ${key.toUpperCase()} REPORT`;
    const dateTag = new Date().toISOString().slice(0, 10);

    if (format === "copy") {
      const tsv = [
        headers.join("\t"),
        ...rows.map((r) => headers.map((h) => String(r[h] ?? "").replace(/\t|\n/g, " ")).join("\t"))
      ].join("\n");

      try {
        await navigator.clipboard.writeText(tsv);
        toast(`Copied ${rows.length} rows to clipboard!`);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = tsv;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        toast(`Copied ${rows.length} rows to clipboard!`);
      }
      return;
    }

    if (format === "csv") {
      const csv = "\uFEFF" + [
        headers.join(","),
        ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? "").replace(/"/g, '""')}"`).join(","))
      ].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `fraghexa_${key}_${dateTag}.csv`;
      a.click();
      toast("CSV file downloaded!");
      return;
    }

    if (format === "excel") {
      const htmlTable = `
        <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
        <head><meta charset="UTF-8"></head>
        <body>
          <h3>${title} (${new Date().toLocaleString()})</h3>
          <table border="1">
            <thead>
              <tr style="background:#000000;color:#00FFD4;font-weight:bold;">
                ${headers.map((h) => `<th>${h}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${rows.map((r) => `<tr>${headers.map((h) => `<td>${r[h] ?? ""}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </body></html>`;
      const blob = new Blob([htmlTable], { type: "application/vnd.ms-excel" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `fraghexa_${key}_${dateTag}.xls`;
      a.click();
      toast("Excel file downloaded!");
      return;
    }

    if (format === "pdf" || format === "print") {
      const win = window.open("", "_blank", "width=1000,height=720");
      if (!win) return toast("Allow popups in browser for Print / PDF.", true);
      win.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>${title}</title>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; padding: 24px; color: #111; }
            .rpt-head { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #000; padding-bottom: 12px; margin-bottom: 16px; }
            .rpt-brand { display: flex; align-items: center; gap: 12px; }
            .rpt-brand img { width: 44px; height: 44px; border-radius: 8px; }
            table { width: 100%; border-collapse: collapse; font-size: 11px; }
            th { background: #000; color: #00ffd4; padding: 7px 6px; text-align: left; border: 1px solid #333; }
            td { padding: 6px; border: 1px solid #ccc; word-break: break-word; }
            tr:nth-child(even) td { background: #f8fafc; }
          </style>
        </head>
        <body>
          <div class="rpt-head">
            <div class="rpt-brand">
              <img src="${LOGO_URL}" alt="Logo" />
              <div>
                <strong style="font-size:18px;">${title}</strong><br/>
                <span style="font-size:12px;color:#555;">Generated: ${new Date().toLocaleString()} • Total Records: ${rows.length}</span>
              </div>
            </div>
            <div style="font-size:11px;color:#555;">Choose <b>Save as PDF</b> to export PDF</div>
          </div>
          <table>
            <thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
            <tbody>${rows.map((r) => `<tr>${headers.map((h) => `<td>${r[h] ?? ""}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
          <script>window.onload = function() { window.print(); };<\/script>
        </body>
        </html>
      `);
      win.document.close();
    }
  };

  async function logAudit(action, details) {
    try {
      const ref = doc(collection(db, "auditLogs"));
      await setDoc(ref, {
        id: ref.id,
        adminEmail: currentAdmin?.email || "admin",
        adminUid: currentAdmin?.uid || "",
        action,
        details,
        timestamp: Date.now()
      });
    } catch (_) {}
  }

  document.getElementById("btnToggleMenu").onclick = () => document.getElementById("sidebar").classList.toggle("open");
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".page-sec").forEach((s) => s.classList.add("hidden"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.sec).classList.remove("hidden");
      document.getElementById("pageHeading").textContent = btn.textContent.replace(/\d+$/, "").trim();
      document.getElementById("sidebar").classList.remove("open");
    };
  });

  document.querySelectorAll(".subtab").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".subtab").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".m-panel").forEach((p) => p.classList.add("hidden"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.msub).classList.remove("hidden");
    };
  });

  onAuthStateChanged(auth, async (user) => {
    const loginScreen = document.getElementById("loginScreen");
    const appLayout = document.getElementById("appLayout");
    const errEl = document.getElementById("loginError");

    if (!user) {
      appLayout.style.display = "none";
      loginScreen.style.display = "flex";
      return;
    }

    try {
      const snap = await getDoc(doc(db, "admins", user.uid));
      if (!snap.exists()) {
        errEl.textContent = "Access Denied: UID (" + user.uid + ") is not authorized in 'admins' collection.";
        await signOut(auth);
        return;
      }

      const role = snap.data().role || "SUPER_ADMIN";
      currentAdmin = { uid: user.uid, email: user.email, role };
      applyRolePermissions(role);

      loginScreen.style.display = "none";
      appLayout.style.display = "flex";
      document.getElementById("adminEmailLabel").textContent = user.email;
      document.getElementById("adminBadge").textContent = role;

      if (!listenersStarted) {
        listenersStarted = true;
        logAudit("ADMIN_LOGIN", `Signed in as ${user.email}`);
        renderFourBannersGrid();
        renderGameModes();
        syncMatchModeDropdowns();
        bindAllCollections();
      }
    } catch (e) {
      errEl.textContent = "Login verification error: " + e.message;
      appLayout.style.display = "none";
      loginScreen.style.display = "flex";
    }
  });

  document.getElementById("btnLogin").onclick = async () => {
    const btn = document.getElementById("btnLogin");
    const errEl = document.getElementById("loginError");
    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPass").value;

    errEl.textContent = "";
    if (!email || !pass) {
      errEl.textContent = "Please enter both email and password.";
      return;
    }

    btn.disabled = true;
    btn.textContent = "Signing in...";
    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (e) {
      errEl.textContent = e.message;
    } finally {
      btn.disabled = false;
      btn.textContent = "Sign In";
    }
  };

  document.getElementById("btnLogout").onclick = () => signOut(auth);

  function bindAllCollections() {
    const safeSnap = (colName, cb) => {
      onSnapshot(
        collection(db, colName),
        (s) => cb(s),
        (err) => console.warn(`Listener (${colName}):`, err.message)
      );
    };

    safeSnap("tournaments", (s) => {
      store.tournaments = s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.matchTimestamp || 0) - (a.matchTimestamp || 0));
      renderMatches();
      refreshDashboard();
    });
    safeSnap("users", (s) => {
      store.users = s.docs.map((d) => ({ id: d.id, ...d.data() }));
      renderUsers();
      refreshDashboard();
    });
    safeSnap("transactions", (s) => {
      store.transactions = s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      renderTxLedger();
      refreshDashboard();
    });
    safeSnap("withdrawalRequests", (s) => {
      store.withdrawals = s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      renderWithdrawals();
      refreshDashboard();
    });
    safeSnap("depositOrders", (s) => {
      store.deposits = s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      renderDeposits();
      refreshDashboard();
    });
    safeSnap("gameModes", (s) => {
      store.gameModes = s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
      renderGameModes();
      syncMatchModeDropdowns();
    });
    safeSnap("banners", (s) => {
      store.banners = s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (a.order || 0) - (b.order || 0));
      renderBanners();
    });
    safeSnap("announcements", (s) => {
      store.announcements = s.docs.map((d) => ({ id: d.id, ...d.data() }));
      renderAnnouncements();
    });
    safeSnap("supportTickets", (s) => {
      store.support = s.docs.map((d) => ({ id: d.id, ...d.data() }));
      renderSupport();
    });
    safeSnap("admins", (s) => {
      store.staff = s.docs.map((d) => ({ id: d.id, ...d.data() }));
      renderStaff();
    });
    safeSnap("auditLogs", (s) => {
      store.logs = s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
      renderLogs();
    });

    getDoc(doc(db, "appConfig", "homeBanners")).then((snap) => {
      if (snap.exists() && Array.isArray(snap.data().banners)) {
        snap.data().banners.forEach((b, idx) => {
          if (idx < 4 && b) fourBannersState[idx] = b;
        });
        renderFourBannersGrid();
      }
    }).catch(() => {});

    getDoc(doc(db, "appConfig", "general")).then((snap) => {
      if (snap.exists()) {
        const d = snap.data();
        document.getElementById("cfgAppName").value = d.appName || "FRAG HEXA";
        document.getElementById("cfgSupportUrl").value = d.supportUrl || "";
        document.getElementById("cfgMaint").value = String(!!d.maintenanceMode);
        document.getElementById("cfgMinVer").value = d.minAppVersion || "1.0.0";
        document.getElementById("cfgPrivacy").value = d.privacyUrl || "";
        document.getElementById("cfgTerms").value = d.termsUrl || "";
      }
    }).catch(() => {});

    getDoc(doc(db, "appConfig", "website")).then((snap) => {
      if (snap.exists()) {
        const w = snap.data();
        document.getElementById("webApkUrl").value = w.apkDownloadUrl || "";
        document.getElementById("webApkVersion").value = w.apkVersion || "v1.0.0";

        const setShot = (inputId, prevId, url) => {
          document.getElementById(inputId).value = url || "";
          const p = document.getElementById(prevId);
          if (p) {
            p.src = url || "";
            p.style.display = url ? "block" : "none";
          }
        };
        setShot("shotHomeUrl", "shotHomePreview", w.homeScreenshotUrl || "");
        setShot("shotWalletUrl", "shotWalletPreview", w.walletScreenshotUrl || "");
        setShot("shotAddUrl", "shotAddPreview", w.addCoinsScreenshotUrl || "");
        setShot("shotWithdrawUrl", "shotWithdrawPreview", w.withdrawScreenshotUrl || "");
        setShot("shotSupportUrl", "shotSupportPreview", w.supportScreenshotUrl || "");

        document.getElementById("statOverridePlayers").value = w.registeredPlayersOverride ?? "";
        document.getElementById("statOverrideMatches").value = w.matchesCompletedOverride ?? "";
        document.getElementById("statOverrideNewTourneys").value = w.newTournamentsOverride ?? "";
      }
    }).catch(() => {});

    getDoc(doc(db, "appConfig", "payment")).then((snap) => {
      if (snap.exists()) {
        const d = snap.data();
        document.getElementById("payGatewayUrl").value = d.spacepayCreateOrderUrl || "";
        document.getElementById("payMinDep").value = d.minDeposit ?? 10;
        document.getElementById("payMinWith").value = d.minWithdraw ?? 50;
      }
    }).catch(() => {});

    getDoc(doc(db, "appConfig", "bonusSettings")).then((snap) => {
      if (snap.exists()) {
        const d = snap.data();
        document.getElementById("bnsEnabled").value = String(d.firstDepositEnabled !== false);
        document.getElementById("bnsPercent").value = d.firstDepositPercent ?? 25;
      }
    }).catch(() => {});

    getDoc(doc(db, "appConfig", "referralSettings")).then((snap) => {
      if (snap.exists()) {
        const d = snap.data();
        document.getElementById("refEnabled").value = String(d.enabled !== false);
        document.getElementById("refReward").value = d.rewardAmount ?? 2;
        document.getElementById("refRule").value = d.eligibility || "First paid match join or deposit";
      }
    }).catch(() => {});
  }

  function getMergedGameModes() {
    const map = new Map();
    DEFAULT_GAME_MODES.forEach((m) => map.set(m.id, { ...m, isSavedInDb: false }));
    store.gameModes.forEach((m) => {
      const base = map.get(m.id) || {};
      map.set(m.id, { ...base, ...m, isSavedInDb: true });
    });
    return Array.from(map.values()).sort((a, b) => (a.displayOrder || 99) - (b.displayOrder || 99));
  }

  function syncMatchModeDropdowns() {
    const activeModes = getMergedGameModes().filter((g) => g.isActive !== false);
    const optionsHtml = activeModes.map((g) => `<option value="${g.id}|${g.name}">${g.name}</option>`).join("");
    const fSel = document.getElementById("fMatchMode");
    const bSel = document.getElementById("bMode");
    if (fSel) {
      const prevF = fSel.value;
      fSel.innerHTML = optionsHtml;
      if (prevF && Array.from(fSel.options).some((o) => o.value === prevF)) fSel.value = prevF;
    }
    if (bSel) {
      const prevB = bSel.value;
      bSel.innerHTML = optionsHtml;
      if (prevB && Array.from(bSel.options).some((o) => o.value === prevB)) bSel.value = prevB;
    }
  }

  function refreshDashboard() {
    const startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0);
    const todayMs = startOfDay.getTime();

    document.getElementById("dTotalUsers").textContent = store.users.length;
    document.getElementById("dActiveUsers").textContent = store.users.filter((u) => !u.isBlocked).length;
    document.getElementById("dBlockedUsers").textContent = store.users.filter((u) => u.isBlocked).length;
    document.getElementById("dTodayUsers").textContent = store.users.filter((u) => (u.createdAt || 0) >= todayMs).length;

    document.getElementById("dTotalMatches").textContent = store.tournaments.length;
    document.getElementById("dUpcomingMatches").textContent = store.tournaments.filter((m) => m.status === "UPCOMING").length;
    document.getElementById("dLiveMatches").textContent = store.tournaments.filter((m) => m.status === "LIVE").length;
    document.getElementById("dCompletedMatches").textContent = store.tournaments.filter((m) => m.status === "COMPLETED").length;
    document.getElementById("dCancelledMatches").textContent = store.tournaments.filter((m) => m.status === "CANCELLED").length;

    const succDep = store.deposits.filter((d) => d.status === "SUCCESS");
    document.getElementById("dTotalDeposits").textContent = succDep.reduce((a, b) => a + (Number(b.amount) || 0), 0);
    document.getElementById("dTodayDeposits").textContent = succDep.filter((d) => (d.timestamp || 0) >= todayMs).reduce((a, b) => a + (Number(b.amount) || 0), 0);

    const pendingW = store.withdrawals.filter((w) => (w.status || "PENDING") === "PENDING");
    document.getElementById("dPendingWithdrawals").textContent = pendingW.length;
    document.getElementById("navPendingW").textContent = pendingW.length;
    document.getElementById("dTotalWithdrawals").textContent = store.withdrawals.filter((w) => w.status === "APPROVED").reduce((a, b) => a + (Number(b.amount) || 0), 0);
    document.getElementById("dTodayWithdrawals").textContent = store.withdrawals.filter((w) => (w.timestamp || 0) >= todayMs).reduce((a, b) => a + (Number(b.amount) || 0), 0);

    document.getElementById("dReferralRewards").textContent = store.users.reduce((a, b) => a + (Number(b.referralCoins) || 0), 0);
    document.getElementById("dSuccessTxns").textContent = store.transactions.filter((t) => t.status === "SUCCESS").length;
    document.getElementById("dTotalPurchases").textContent = store.transactions.filter((t) => t.isCredit).reduce((a, b) => a + (Number(b.amount) || 0), 0);
    document.getElementById("dTodayJoins").textContent = store.transactions.filter((t) => t.type === "MATCH_ENTRY" && (t.timestamp || 0) >= todayMs).length;

    document.getElementById("dRecentTxBody").innerHTML = store.transactions.slice(0, 6).map((t) =>
      `<tr><td>${(t.userId || "").slice(0, 8)}...</td><td>${t.type}</td><td><b>${t.amount}</b></td><td><span class="badge b-${t.status || "SUCCESS"}">${t.status || "SUCCESS"}</span></td></tr>`
    ).join("") || `<tr><td colspan="4" style="color:var(--muted);">No transactions yet.</td></tr>`;
  }

  document.getElementById("matchSearch").oninput = renderMatches;
  document.getElementById("matchStatusFilter").onchange = renderMatches;

  function renderMatches() {
    const q = document.getElementById("matchSearch").value.toLowerCase();
    const st = document.getElementById("matchStatusFilter").value;
    const list = store.tournaments.filter((m) => (st === "ALL" || m.status === st) && (!q || (m.title || "").toLowerCase().includes(q)));

    document.getElementById("matchesTableBody").innerHTML = list.map((m) => `
      <tr>
        <td><b>${m.title}</b><div style="font-size:11px;color:var(--muted);">${m.matchTimestamp ? new Date(m.matchTimestamp).toLocaleString() : "-"}</div></td>
        <td>${m.modeName} <span style="color:var(--accent);">[${m.modeId}]</span><div style="font-size:11px;color:var(--muted);">${m.matchType} • ${m.mapName}</div></td>
        <td>Fee: <b>${m.entryFee}</b><div style="font-size:11px;color:var(--gold);">Prize: ${m.prizePool} | Kill: ${m.perKillReward}</div></td>
        <td><b>${m.joinedSlots || 0}/${m.totalSlots}</b></td>
        <td>${m.roomId ? `ID: <b class="c-accent">${m.roomId}</b><br>Pass: <b>${m.roomPassword}</b>` : `<span style="color:var(--muted);">Pending</span>`}</td>
        <td><span class="badge b-${m.status}">${m.status}</span></td>
        <td>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            <button class="btn btn-sm" onclick="openRoomModal('${m.id}')">Room / Players</button>
            <button class="btn btn-dark btn-sm" onclick="duplicateMatch('${m.id}')">Duplicate</button>
            <button class="btn btn-danger btn-sm" onclick="delDoc('tournaments','${m.id}')">Delete</button>
          </div>
        </td>
      </tr>`).join("") || `<tr><td colspan="7" style="text-align:center;color:var(--muted);">No matches found.</td></tr>`;

    const resSel = document.getElementById("resMatchSelect");
    const prev = resSel.value;
    resSel.innerHTML = `<option value="">-- Select Tournament --</option>` + store.tournaments.map((m) => `<option value="${m.id}">[${m.status}] ${m.title}</option>`).join("");
    resSel.value = prev;
  }

  async function saveMatch(statusOverride) {
    const title = document.getElementById("fMatchTitle").value.trim();
    if (!title) return toast("Match Name is required.", true);
    const [modeId, modeName] = document.getElementById("fMatchMode").value.split("|");
    const dtVal = document.getElementById("fMatchTime").value;
    const matchTs = dtVal ? new Date(dtVal).getTime() : Date.now() + 3600000;
    const existingId = document.getElementById("editingMatchId").value;
    const ref = existingId ? doc(db, "tournaments", existingId) : doc(collection(db, "tournaments"));

    await setDoc(ref, {
      id: ref.id, title, modeId, modeName,
      matchType: document.getElementById("fMatchType").value,
      mapName: document.getElementById("fMatchMap").value,
      entryFee: Number(document.getElementById("fEntryFee").value) || 0,
      prizePool: Number(document.getElementById("fPrizePool").value) || 0,
      perKillReward: Number(document.getElementById("fPerKill").value) || 0,
      rankPrizesNote: document.getElementById("fRankPrizes").value.trim(),
      totalSlots: Number(document.getElementById("fTotalSlots").value) || 48,
      joinedSlots: 0, matchTimestamp: matchTs, roomReleaseTime: matchTs - 900000,
      roomId: document.getElementById("fRoomId").value.trim(),
      roomPassword: document.getElementById("fRoomPass").value.trim(),
      bannerUrl: document.getElementById("fBannerUrl").value.trim(),
      streamUrl: document.getElementById("fStreamUrl").value.trim(),
      rules: document.getElementById("fMatchRules").value.trim(),
      status: statusOverride,
      allowJoining: statusOverride === "UPCOMING" && document.getElementById("fAllowJoin").value === "true"
    }, { merge: true });

    await logAudit("MATCH_SAVED", `${statusOverride}: ${title}`);
    document.getElementById("editingMatchId").value = "";
    document.getElementById("fMatchTitle").value = "";
    toast(`Match saved as ${statusOverride}!`);
    document.querySelector('[data-msub="m-list"]').click();
  }

  document.getElementById("btnPublishMatch").onclick = () => saveMatch("UPCOMING");
  document.getElementById("btnSaveDraftMatch").onclick = () => saveMatch("DRAFT");
  document.getElementById("btnResetMatchForm").onclick = () => {
    document.getElementById("editingMatchId").value = "";
    document.getElementById("fMatchTitle").value = "";
    document.getElementById("fBannerUrl").value = "";
    document.getElementById("fBannerFile").value = "";
    document.getElementById("fBannerPreview").style.display = "none";
    document.getElementById("fBannerStatus").textContent = "";
    document.getElementById("matchFormHeading").textContent = "Create New Tournament";
  };

  window.duplicateMatch = (id) => {
    const m = store.tournaments.find((x) => x.id === id);
    if (!m) return;
    document.querySelector('[data-msub="m-create"]').click();
    document.getElementById("matchFormHeading").textContent = "Duplicate Match (Change Date/Time & Publish)";
    document.getElementById("editingMatchId").value = "";
    document.getElementById("fMatchTitle").value = m.title + " (Copy)";
    const modeSel = document.getElementById("fMatchMode");
    const matchedOpt = Array.from(modeSel.options).find((o) => o.value.startsWith(`${m.modeId}|`));
    if (matchedOpt) modeSel.value = matchedOpt.value;
    document.getElementById("fMatchType").value = m.matchType || "SOLO";
    document.getElementById("fMatchMap").value = m.mapName || "Bermuda";
    document.getElementById("fEntryFee").value = m.entryFee || 0;
    document.getElementById("fPrizePool").value = m.prizePool || 0;
    document.getElementById("fPerKill").value = m.perKillReward || 0;
    document.getElementById("fTotalSlots").value = m.totalSlots || 48;
    document.getElementById("fBannerUrl").value = m.bannerUrl || "";
    const prev = document.getElementById("fBannerPreview");
    prev.src = m.bannerUrl || "";
    prev.style.display = m.bannerUrl ? "block" : "none";
    document.getElementById("fMatchRules").value = m.rules || "";
    toast("Settings copied! Set new Date/Time and click Publish.");
  };

  document.getElementById("btnCreateBulk").onclick = async () => {
    const count = Math.min(20, Math.max(1, Number(document.getElementById("bCount").value) || 1));
    const prefix = document.getElementById("bPrefix").value.trim() || "Match";
    const [modeId, modeName] = document.getElementById("bMode").value.split("|");
    const startVal = document.getElementById("bStartTime").value;
    let baseTs = startVal ? new Date(startVal).getTime() : Date.now() + 3600000;
    const intervalMs = (Number(document.getElementById("bInterval").value) || 30) * 60000;

    const batch = writeBatch(db);
    for (let i = 0; i < count; i++) {
      const ref = doc(collection(db, "tournaments"));
      const ts = baseTs + i * intervalMs;
      batch.set(ref, {
        id: ref.id, title: `${prefix} #${i + 1}`, modeId, modeName,
        matchType: "SOLO", mapName: "Bermuda",
        entryFee: Number(document.getElementById("bEntry").value) || 0,
        prizePool: Number(document.getElementById("bPrize").value) || 0,
        perKillReward: Number(document.getElementById("bPerKill").value) || 0,
        totalSlots: Number(document.getElementById("bSlots").value) || 48,
        joinedSlots: 0, matchTimestamp: ts, roomReleaseTime: ts - 900000,
        rules: "Standard Frag Hexa Fair Play Rules.", bannerUrl: "", streamUrl: "",
        roomId: "", roomPassword: "", status: "UPCOMING", allowJoining: true
      });
    }
    await batch.commit();
    await logAudit("BULK_MATCHES", `Created ${count} matches (${prefix})`);
    toast(`${count} tournaments published in bulk!`);
    document.querySelector('[data-msub="m-list"]').click();
  };

  window.openRoomModal = async (id) => {
    const m = store.tournaments.find((x) => x.id === id);
    if (!m) return;
    document.getElementById("rmMatchId").value = m.id;
    document.getElementById("rmTitle").textContent = m.title;
    document.getElementById("rmRoomId").value = m.roomId || "";
    document.getElementById("rmRoomPass").value = m.roomPassword || "";
    document.getElementById("rmStatus").value = m.status || "UPCOMING";
    document.getElementById("rmAllowJoin").value = String(m.allowJoining !== false);
    document.getElementById("roomModal").classList.remove("hidden");

    const snap = await getDocs(query(collection(db, "participations"), where("tournamentId", "==", id)));
    const players = snap.docs.map((d) => d.data()).sort((a, b) => (a.slotNumber || 0) - (b.slotNumber || 0));
    store.currentParticipants = players;
    document.getElementById("rmPartCount").textContent = players.length;
    document.getElementById("rmParticipantsBody").innerHTML = players.map((p) =>
      `<tr><td>#${p.slotNumber}</td><td>${p.inGameName}</td><td>${p.freeFireUid}</td><td>${p.entryFeePaid}</td></tr>`
    ).join("") || `<tr><td colspan="4" style="color:var(--muted);">No players joined yet.</td></tr>`;
  };
  document.getElementById("btnCloseRm").onclick = () => document.getElementById("roomModal").classList.add("hidden");
  document.getElementById("btnSaveRm").onclick = async () => {
    const id = document.getElementById("rmMatchId").value;
    const roomId = document.getElementById("rmRoomId").value.trim();
    const roomPassword = document.getElementById("rmRoomPass").value.trim();
    const status = document.getElementById("rmStatus").value;
    await updateDoc(doc(db, "tournaments", id), {
      roomId, roomPassword, status,
      allowJoining: document.getElementById("rmAllowJoin").value === "true"
    });
    await logAudit("ROOM_UPDATED", `Match ${id}: Room ${roomId}, Status ${status}`);
    document.getElementById("roomModal").classList.add("hidden");
    toast("Room details & status updated!");
  };

  document.getElementById("btnLoadResultPlayers").onclick = async () => {
    const id = document.getElementById("resMatchSelect").value;
    if (!id) return toast("Select a tournament.", true);
    settlementMatch = store.tournaments.find((m) => m.id === id);
    const sum = document.getElementById("resMatchSummary");
    sum.classList.remove("hidden");
    sum.innerHTML = `<b>${settlementMatch.title}</b> • Per Kill: <b class="c-gold">${settlementMatch.perKillReward}</b> • Status: <b>${settlementMatch.status}</b>`;

    const snap = await getDocs(query(collection(db, "participations"), where("tournamentId", "==", id)));
    settlementPlayers = snap.docs.map((d) => ({ docId: d.id, ...d.data() })).sort((a, b) => (a.slotNumber || 0) - (b.slotNumber || 0));

    document.getElementById("resPlayersBody").innerHTML = settlementPlayers.map((p, i) => `
      <tr>
        <td>#${p.slotNumber}</td><td><b>${p.inGameName}</b></td><td>${p.freeFireUid}</td>
        <td><input type="number" id="rk_${i}" value="${p.rank || 0}" style="width:65px;" /></td>
        <td><input type="number" id="kl_${i}" value="${p.kills || 0}" style="width:70px;" oninput="calcRow(${i})" /></td>
        <td><input type="number" id="bn_${i}" value="0" style="width:85px;" oninput="calcRow(${i})" /></td>
        <td><b class="c-accent" id="tot_${i}">0</b></td>
      </tr>`).join("") || `<tr><td colspan="7" style="text-align:center;color:var(--muted);">No participants found.</td></tr>`;

    settlementPlayers.forEach((_, i) => window.calcRow(i));
    document.getElementById("btnApproveResults").classList.toggle("hidden", !settlementPlayers.length);
  };

  window.calcRow = (i) => {
    const pk = Number(settlementMatch?.perKillReward || 0);
    const k = Number(document.getElementById(`kl_${i}`).value) || 0;
    const b = Number(document.getElementById(`bn_${i}`).value) || 0;
    document.getElementById(`tot_${i}`).textContent = k * pk + b;
  };

  document.getElementById("btnApproveResults").onclick = async () => {
    if (!settlementMatch || !settlementPlayers.length) return;
    const pk = Number(settlementMatch.perKillReward || 0);
    const batch = writeBatch(db);
    const now = Date.now();

    settlementPlayers.forEach((p, i) => {
      const rank = Number(document.getElementById(`rk_${i}`).value) || 0;
      const kills = Number(document.getElementById(`kl_${i}`).value) || 0;
      const bonus = Number(document.getElementById(`bn_${i}`).value) || 0;
      const won = kills * pk + bonus;
      batch.update(doc(db, "participations", p.docId), { rank, kills, winningCoins: won });
      if (won > 0 && p.userId) {
        batch.update(doc(db, "users", p.userId), { winCoins: increment(won) });
        const tx = doc(collection(db, "transactions"));
        batch.set(tx, {
          txId: tx.id, userId: p.userId, type: "MATCH_WIN", walletBucket: "WIN_COINS",
          amount: won, isCredit: true, status: "SUCCESS", gatewayRef: "",
          note: `Won ${won} in ${settlementMatch.title} (${kills} Kills)`, timestamp: now
        });
      }
    });
    batch.update(doc(db, "tournaments", settlementMatch.id), { status: "COMPLETED", allowJoining: false });
    await batch.commit();
    await logAudit("RESULTS_PUBLISHED", `Settled ${settlementMatch.title}`);
    toast("Results published & winnings credited!");
  };

  function resetGameModeForm() {
    document.getElementById("gmFormHeading").textContent = "Add / Update Game Mode (Future-Proof)";
    document.getElementById("gmId").value = "";
    document.getElementById("gmName").value = "";
    document.getElementById("gmSubtitle").value = "";
    document.getElementById("gmOrder").value = "1";
    document.getElementById("gmActive").value = "true";
    document.getElementById("gmImage").value = "";
    document.getElementById("gmImageFile").value = "";
    document.getElementById("gmImagePreview").style.display = "none";
    document.getElementById("gmImageStatus").textContent = "";
  }

  document.getElementById("btnResetGameMode").onclick = resetGameModeForm;

  document.getElementById("btnSaveGameMode").onclick = async () => {
    const id = document.getElementById("gmId").value.trim();
    const name = document.getElementById("gmName").value.trim();
    if (!id || !name) return toast("Mode ID and Name required.", true);

    const statusVal = document.getElementById("gmActive").value;
    await setDoc(doc(db, "gameModes", id), {
      id,
      name,
      subtitle: document.getElementById("gmSubtitle").value.trim(),
      imageUrl: document.getElementById("gmImage").value.trim(),
      displayOrder: Number(document.getElementById("gmOrder").value) || 1,
      isActive: statusVal === "true",
      comingSoon: statusVal === "coming_soon",
      status: statusVal === "true" ? "ACTIVE" : (statusVal === "coming_soon" ? "COMING_SOON" : "INACTIVE")
    }, { merge: true });

    await logAudit("GAME_MODE_SAVED", `${name} (${id})`);
    resetGameModeForm();
    toast("Game mode saved & live!");
  };

  window.editGameMode = (id) => {
    const g = getMergedGameModes().find((x) => x.id === id);
    if (!g) return;
    document.getElementById("gmFormHeading").textContent = `Editing Mode: ${g.name}`;
    document.getElementById("gmId").value = g.id || "";
    document.getElementById("gmName").value = g.name || "";
    document.getElementById("gmSubtitle").value = g.subtitle || "";
    document.getElementById("gmOrder").value = g.displayOrder || 1;
    document.getElementById("gmActive").value = g.comingSoon ? "coming_soon" : (g.isActive !== false ? "true" : "false");
    document.getElementById("gmImage").value = g.imageUrl || "";
    const prev = document.getElementById("gmImagePreview");
    prev.src = g.imageUrl || "";
    prev.style.display = g.imageUrl ? "block" : "none";
    document.getElementById("sec-gamemodes").scrollIntoView({ behavior: "smooth" });
  };

  function renderGameModes() {
    const allModes = getMergedGameModes();
    document.getElementById("gameModesBody").innerHTML = allModes.map((g) => {
      const badgeCls = g.comingSoon ? "b-PENDING" : (g.isActive !== false ? "b-ACTIVE" : "b-CANCELLED");
      const badgeTxt = g.comingSoon ? "COMING SOON" : (g.isActive !== false ? "ACTIVE" : "INACTIVE");
      return `
      <tr>
        <td>${g.displayOrder || 0}</td>
        <td><code class="c-accent">${g.id}</code></td>
        <td><b>${g.name}</b><div style="font-size:11px;color:var(--muted);">${g.subtitle || ""}</div></td>
        <td>${g.imageUrl ? `<img src="${g.imageUrl}" style="height:40px;width:72px;object-fit:cover;border-radius:6px;border:1px solid var(--border);" />` : "Default"}</td>
        <td><span class="badge ${badgeCls}">${badgeTxt}</span></td>
        <td>
          <div style="display:flex;gap:5px;">
            <button class="btn btn-dark btn-sm" onclick="editGameMode('${g.id}')">Edit</button>
            ${g.isSavedInDb ? `<button class="btn btn-danger btn-sm" onclick="delDoc('gameModes','${g.id}')">Reset / Del</button>` : ""}
          </div>
        </td>
      </tr>`;
    }).join("");
  }

  document.getElementById("btnSaveBanner").onclick = async () => {
    const imageUrl = document.getElementById("bnUrl").value.trim();
    if (!imageUrl) return toast("Banner image URL required.", true);
    const ref = doc(collection(db, "banners"));
    await setDoc(ref, {
      id: ref.id, title: document.getElementById("bnTitle").value.trim(),
      imageUrl, clickLink: document.getElementById("bnLink").value.trim(),
      order: Number(document.getElementById("bnOrder").value) || 5,
      isActive: document.getElementById("bnActive").value === "true"
    });
    document.getElementById("bnTitle").value = "";
    document.getElementById("bnUrl").value = "";
    document.getElementById("bnLink").value = "";
    document.getElementById("bnFile").value = "";
    document.getElementById("bnPreview").style.display = "none";
    document.getElementById("bnStatus").textContent = "";
    await logAudit("BANNER_PUBLISHED", imageUrl);
    toast("Banner published!");
  };

  function renderBanners() {
    document.getElementById("bannersBody").innerHTML = store.banners.map((b) => `
      <tr>
        <td>${b.order || 1}</td>
        <td>${b.title || "Banner"}</td>
        <td><img src="${b.imageUrl}" style="height:42px;width:90px;object-fit:cover;border-radius:6px;border:1px solid var(--border);" /></td>
        <td><code style="font-size:11px;">${b.clickLink || "-"}</code></td>
        <td><span class="badge ${b.isActive ? "b-ACTIVE" : "b-CANCELLED"}">${b.isActive ? "ACTIVE" : "OFF"}</span></td>
        <td><button class="btn btn-danger btn-sm" onclick="delDoc('banners','${b.id}')">Delete</button></td>
      </tr>`).join("") || `<tr><td colspan="6" style="color:var(--muted);text-align:center;">No custom banners uploaded yet.</td></tr>`;
  }

  document.getElementById("userSearchInput").oninput = renderUsers;
  function renderUsers() {
    const q = document.getElementById("userSearchInput").value.toLowerCase();
    const list = store.users.filter((u) => !q || (u.username || "").toLowerCase().includes(q) || (u.email || "").toLowerCase().includes(q) || (u.id || "").toLowerCase().includes(q) || (u.defaultFfUid || "").includes(q));
    document.getElementById("usersBody").innerHTML = list.map((u) => {
      const total = (u.depositCoins || 0) + (u.winCoins || 0) + (u.bonusCoins || 0) + (u.referralCoins || 0);
      return `
        <tr>
          <td><b>${u.username || "Player"}</b><div style="font-size:11px;color:var(--muted);">IGN: ${u.defaultIgn || "-"}</div></td>
          <td><code style="font-size:11px;">${u.id}</code><div style="font-size:11px;color:var(--accent);">FF UID: ${u.defaultFfUid || "-"}</div></td>
          <td><b>${total}</b> <span style="font-size:11px;color:var(--muted);">(D:${u.depositCoins || 0} | W:${u.winCoins || 0})</span></td>
          <td>${u.deviceModel || "Unbound"}</td>
          <td><span class="badge ${u.isBlocked ? "b-BLOCKED" : "b-ACTIVE"}">${u.isBlocked ? "BLOCKED" : "ACTIVE"}</span></td>
          <td>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button class="btn btn-sm" onclick="prefillWallet('${u.id}')">+ / - Balance</button>
              <button class="btn btn-dark btn-sm" onclick="resetDevice('${u.id}')">Reset Device</button>
              <button class="btn btn-danger btn-sm" onclick="toggleBlock('${u.id}', ${!!u.isBlocked})">${u.isBlocked ? "Unblock" : "Block"}</button>
            </div>
          </td>
        </tr>`;
    }).join("");
  }

  window.prefillWallet = (uid) => {
    document.querySelector('[data-sec="sec-wallet"]').click();
    document.getElementById("wUserId").value = uid;
  };
  window.resetDevice = async (uid) => {
    await updateDoc(doc(db, "users", uid), { boundDeviceId: "", deviceModel: "", isDeviceVerified: false });
    await logAudit("DEVICE_RESET", `Reset device lock for ${uid}`);
    toast("Device binding reset!");
  };
  window.toggleBlock = async (uid, blocked) => {
    await updateDoc(doc(db, "users", uid), { isBlocked: !blocked });
    await logAudit("USER_STATUS", `${!blocked ? "Blocked" : "Unblocked"} ${uid}`);
    toast(!blocked ? "User blocked." : "User unblocked.");
  };

  document.getElementById("btnAdjustWallet").onclick = async () => {
    const uid = document.getElementById("wUserId").value.trim();
    const bucket = document.getElementById("wBucket").value;
    const action = document.getElementById("wAction").value;
    const amount = Number(document.getElementById("wAmount").value) || 0;
    const reason = document.getElementById("wReason").value.trim();
    if (!uid || amount <= 0 || !reason) return toast("User ID, positive amount, and reason are mandatory.", true);

    const delta = action === "CREDIT" ? amount : -amount;
    const batch = writeBatch(db);
    batch.update(doc(db, "users", uid), { [bucket]: increment(delta) });
    const tx = doc(collection(db, "transactions"));
    batch.set(tx, {
      txId: tx.id, userId: uid, type: "ADMIN_ADJUST", walletBucket: bucket.toUpperCase(),
      amount, isCredit: action === "CREDIT", status: "SUCCESS", gatewayRef: "",
      note: `${reason} (By ${currentAdmin.email})`, timestamp: Date.now()
    });
    await batch.commit();
    await logAudit("WALLET_ADJUST", `${action} ${amount} in ${bucket} for ${uid} | Reason: ${reason}`);
    toast(`Wallet ${action}ED by ${amount}!`);
  };

  function renderTxLedger() {
    document.getElementById("txLedgerBody").innerHTML = store.transactions.slice(0, 60).map((t) => `
      <tr>
        <td><code style="font-size:11px;">${(t.txId || t.id).slice(0, 10)}</code></td>
        <td>${t.userId}</td><td>${t.type} (${t.walletBucket})</td>
        <td><b class="${t.isCredit ? "c-accent" : "c-danger"}">${t.isCredit ? "+" : "-"}${t.amount}</b></td>
        <td>${t.note || "-"}</td><td>${t.timestamp ? new Date(t.timestamp).toLocaleString() : "-"}</td>
      </tr>`).join("");
  }

  document.getElementById("btnSavePaymentCfg").onclick = async () => {
    await setDoc(doc(db, "appConfig", "payment"), {
      spacepayCreateOrderUrl: document.getElementById("payGatewayUrl").value.trim(),
      minDeposit: Number(document.getElementById("payMinDep").value) || 10,
      minWithdraw: Number(document.getElementById("payMinWith").value) || 50
    }, { merge: true });
    await logAudit("PAYMENT_SETTINGS", "Updated appConfig/payment");
    toast("Payment settings saved!");
  };

  function renderDeposits() {
    document.getElementById("depositsBody").innerHTML = store.deposits.map((d) => `
      <tr>
        <td><code style="font-size:11px;">${d.orderId || d.id}</code></td>
        <td><b>${d.username || "Player"}</b><div style="font-size:11px;color:var(--muted);">${d.userId || "-"}</div></td>
        <td><b class="c-accent">${d.amount || 0}</b></td>
        <td>${d.gateway || "SPACEPAY"}</td>
        <td><span class="badge b-${d.status || "PENDING"}">${d.status || "PENDING"}</span></td>
        <td>${d.timestamp ? new Date(d.timestamp).toLocaleString() : "-"}</td>
      </tr>`
    ).join("") || `<tr><td colspan="6" style="color:var(--muted);text-align:center;">No deposit orders recorded yet.</td></tr>`;
  }

  function renderWithdrawals() {
    document.getElementById("withdrawalsBody").innerHTML = store.withdrawals.map((w) => {
      const st = w.status || "PENDING";
      return `
        <tr>
          <td><b>${w.username || "Player"}</b><div style="font-size:11px;color:var(--muted);">${w.userId}</div></td>
          <td><b class="c-accent">${w.upiId || "-"}</b></td>
          <td><b class="c-gold">${w.amount}</b></td>
          <td>${w.timestamp ? new Date(w.timestamp).toLocaleString() : "-"}</td>
          <td><span class="badge b-${st}">${st}</span></td>
          <td>${st === "PENDING" ? `
            <button class="btn btn-sm" onclick="processWithdrawal('${w.id}','${w.userId}',${w.amount},'${w.txId || ""}','APPROVED')">Approve</button>
            <button class="btn btn-danger btn-sm" onclick="processWithdrawal('${w.id}','${w.userId}',${w.amount},'${w.txId || ""}','REJECTED')">Reject & Refund</button>
          ` : "Done"}</td>
        </tr>`;
    }).join("") || `<tr><td colspan="6" style="color:var(--muted);text-align:center;">No withdrawal requests.</td></tr>`;
  }

  window.processWithdrawal = async (id, uid, amt, origTxId, status) => {
    const batch = writeBatch(db);
    const now = Date.now();
    batch.update(doc(db, "withdrawalRequests", id), { status, processedAt: now });
    if (origTxId) {
      batch.update(doc(db, "transactions", origTxId), { status: status === "APPROVED" ? "SUCCESS" : "FAILED" });
    }
    if (status === "REJECTED" && uid) {
      batch.update(doc(db, "users", uid), { winCoins: increment(Number(amt) || 0) });
      const refundTx = doc(collection(db, "transactions"));
      batch.set(refundTx, {
        txId: refundTx.id, userId: uid, type: "WITHDRAWAL_REFUND", walletBucket: "WIN_COINS",
        amount: Number(amt) || 0, isCredit: true, status: "SUCCESS", gatewayRef: id,
        note: "Withdrawal rejected & refunded", timestamp: now
      });
    }
    await batch.commit();
    await logAudit("WITHDRAWAL_" + status, `Request ${id} (${amt})`);
    toast(`Withdrawal ${status}!`);
  };

  document.getElementById("btnSaveBonusCfg").onclick = async () => {
    await setDoc(doc(db, "appConfig", "bonusSettings"), {
      firstDepositEnabled: document.getElementById("bnsEnabled").value === "true",
      firstDepositPercent: Number(document.getElementById("bnsPercent").value) || 25
    }, { merge: true });
    await logAudit("BONUS_UPDATED", "Updated first deposit bonus rules");
    toast("Bonus rules saved!");
  };

  document.getElementById("btnSaveRefCfg").onclick = async () => {
    await setDoc(doc(db, "appConfig", "referralSettings"), {
      enabled: document.getElementById("refEnabled").value === "true",
      rewardAmount: Number(document.getElementById("refReward").value) || 2,
      eligibility: document.getElementById("refRule").value.trim()
    }, { merge: true });
    await logAudit("REFERRAL_UPDATED", "Updated referral rules");
    toast("Referral settings saved!");
  };

  document.getElementById("btnSendNotif").onclick = async () => {
    const ref = doc(collection(db, "notifications"));
    await setDoc(ref, {
      id: ref.id, title: document.getElementById("ntTitle").value.trim(),
      message: document.getElementById("ntMsg").value.trim(),
      audience: document.getElementById("ntAudience").value,
      targetId: document.getElementById("ntTargetId").value.trim(),
      timestamp: Date.now()
    });
    await logAudit("NOTIFICATION_SENT", document.getElementById("ntTitle").value.trim());
    toast("Notification sent!");
  };

  document.getElementById("btnSaveAnnouncement").onclick = async () => {
    const ref = doc(collection(db, "announcements"));
    await setDoc(ref, {
      id: ref.id, message: document.getElementById("annMsg").value.trim(),
      isActive: document.getElementById("annActive").value === "true", createdAt: Date.now()
    });
    await logAudit("ANNOUNCEMENT_POSTED", document.getElementById("annMsg").value.trim());
    toast("Announcement published!");
  };

  function renderAnnouncements() {
    document.getElementById("annBody").innerHTML = store.announcements.map((a) => `
      <tr><td>${a.message}</td><td><span class="badge ${a.isActive ? "b-ACTIVE" : "b-CANCELLED"}">${a.isActive ? "ACTIVE" : "OFF"}</span></td>
      <td><button class="btn btn-danger btn-sm" onclick="delDoc('announcements','${a.id}')">Delete</button></td></tr>`).join("");
  }

  function renderSupport() {
    document.getElementById("supportBody").innerHTML = store.support.map((t) => `
      <tr><td>${t.userId}</td><td>${t.category || "General"}</td><td>${t.message}</td><td>${t.status || "OPEN"}</td>
      <td><button class="btn btn-sm" onclick="closeTicket('${t.id}')">Resolve</button></td></tr>`
    ).join("") || `<tr><td colspan="5" style="color:var(--muted);text-align:center;">No support tickets.</td></tr>`;
  }
  window.closeTicket = async (id) => {
    await updateDoc(doc(db, "supportTickets", id), { status: "RESOLVED" });
    toast("Ticket resolved.");
  };

  document.getElementById("btnAddStaff").onclick = async () => {
    const uid = document.getElementById("stUid").value.trim();
    if (!uid) return toast("Staff UID required.", true);
    await setDoc(doc(db, "admins", uid), {
      uid, name: document.getElementById("stName").value.trim(),
      role: document.getElementById("stRole").value, addedAt: Date.now()
    });
    await logAudit("STAFF_ADDED", `Granted ${document.getElementById("stRole").value} to ${uid}`);
    toast("Staff added!");
  };

  function renderStaff() {
    document.getElementById("staffBody").innerHTML = store.staff.map((s) => `
      <tr><td><code class="c-accent">${s.id}</code></td><td>${s.name || "Admin"}</td><td><span class="badge b-UPCOMING">${s.role || "SUPER_ADMIN"}</span></td>
      <td><button class="btn btn-danger btn-sm" onclick="delDoc('admins','${s.id}')">Revoke</button></td></tr>`).join("");
  }

  document.getElementById("btnSaveSettings").onclick = async () => {
    await setDoc(doc(db, "appConfig", "general"), {
      appName: document.getElementById("cfgAppName").value.trim(),
      supportUrl: document.getElementById("cfgSupportUrl").value.trim(),
      maintenanceMode: document.getElementById("cfgMaint").value === "true",
      minAppVersion: document.getElementById("cfgMinVer").value.trim(),
      privacyUrl: document.getElementById("cfgPrivacy").value.trim(),
      termsUrl: document.getElementById("cfgTerms").value.trim()
    }, { merge: true });
    await logAudit("SETTINGS_UPDATED", "Updated appConfig/general");
    toast("App settings saved!");
  };

  document.getElementById("btnSaveWebsiteCfg").onclick = async () => {
    const parseOptNum = (id) => {
      const raw = document.getElementById(id).value.trim();
      if (raw === "") return null;
      const n = Number(raw);
      return Number.isFinite(n) ? n : null;
    };

    const payload = {
      apkDownloadUrl: document.getElementById("webApkUrl").value.trim(),
      apkVersion: document.getElementById("webApkVersion").value.trim() || "v1.0.0",
      homeScreenshotUrl: document.getElementById("shotHomeUrl").value.trim(),
      walletScreenshotUrl: document.getElementById("shotWalletUrl").value.trim(),
      addCoinsScreenshotUrl: document.getElementById("shotAddUrl").value.trim(),
      withdrawScreenshotUrl: document.getElementById("shotWithdrawUrl").value.trim(),
      supportScreenshotUrl: document.getElementById("shotSupportUrl").value.trim(),
      registeredPlayersOverride: parseOptNum("statOverridePlayers"),
      matchesCompletedOverride: parseOptNum("statOverrideMatches"),
      newTournamentsOverride: parseOptNum("statOverrideNewTourneys"),
      updatedAt: Date.now()
    };

    await setDoc(doc(db, "appConfig", "website"), payload, { merge: true });
    await logAudit("WEBSITE_CONFIG_UPDATED", "Updated APK link, screenshots & website stats");
    toast("Website & APK settings saved!");
  };

  function renderLogs() {
    document.getElementById("logsBody").innerHTML = store.logs.slice(0, 80).map((l) => `
      <tr><td>${l.timestamp ? new Date(l.timestamp).toLocaleString() : "-"}</td><td>${l.adminEmail}</td><td><b class="c-accent">${l.action}</b></td><td>${l.details}</td></tr>`
    ).join("");
  }

  window.delDoc = async (col, id) => {
    if (!confirm("Confirm permanent deletion?")) return;
    await deleteDoc(doc(db, col, id));
    await logAudit("DELETED_" + col.toUpperCase(), id);
    toast("Record deleted.");
  };
</script>
</body>
</html>
