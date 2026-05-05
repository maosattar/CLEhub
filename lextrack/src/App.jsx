import { useState, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=DM+Sans:wght@300;400;500;600&display=swap');`;

/* ── TOKENS ─────────────────────────────────────────────────────────────────── */
const T = {
  /* Backgrounds — kept cream/white as requested */
  white:   "#FAFAF8",
  paper:   "#F4F2EE",
  border:  "#E5E2DC",

  /* Primary text — #041922 deep navy-black */
  ink:     "#041922",

  /* Supporting text tones derived from ink */
  slate:   "#2A3D45",   /* darkened mid */
  stone:   "#607880",   /* muted mid-tone */
  dust:    "#A8B4B8",   /* lightest text */

  /* Accent 1 — #422C35 deep burgundy (CA, primary action) */
  burg:    "#422C35",
  burgL:   "#F2EAEC",   /* tint for backgrounds */
  burgM:   "#C4A0AA",   /* mid for borders */

  /* Accent 2 — #29281E dark warm charcoal (UT, secondary) */
  char:    "#29281E",
  charL:   "#EEEEE8",   /* tint */
  charM:   "#B0AFA4",   /* mid */

  /* Status colors */
  ok:      "#3A6645",   /* success green */
  okL:     "#E8F2EB",
  warn:    "#7A5320",   /* warning amber */
  warnL:   "#F5EDE0",
  err:     "#7A3030",
  errL:    "#F5E8E8",
};

/* ── SVG ICONS ───────────────────────────────────────────────────────────────── */
const Icon = {
  overview: (c=T.ink, s=20) => (
    <svg width={s} height={s} viewBox="0 0 20 20" fill="none">
      <rect x="2" y="2" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.5"/>
      <rect x="11" y="2" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.5"/>
      <rect x="2" y="11" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.5"/>
      <rect x="11" y="11" width="7" height="7" rx="1.5" stroke={c} strokeWidth="1.5"/>
    </svg>
  ),
  california: (c=T.ink, s=20) => (
    <svg width={s} height={s} viewBox="0 0 20 20" fill="none">
      <path d="M10 2.5C6.41 2.5 3.5 5.41 3.5 9c0 5.25 6.5 10 6.5 10s6.5-4.75 6.5-10c0-3.59-2.91-6.5-6.5-6.5z"
        stroke={c} strokeWidth="1.5" strokeLinejoin="round"/>
      <circle cx="10" cy="9" r="2" stroke={c} strokeWidth="1.4"/>
    </svg>
  ),
  utah: (c=T.ink, s=20) => (
    <svg width={s} height={s} viewBox="0 0 20 20" fill="none">
      <rect x="3" y="3" width="9" height="9" rx="1" stroke={c} strokeWidth="1.5"/>
      <polyline points="12,3 17,3 17,12 12,12" stroke={c} strokeWidth="1.5" strokeLinejoin="round"/>
      <line x1="3" y1="12" x2="3" y2="17" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="3" y1="17" x2="12" y2="17" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  log: (c=T.ink, s=20) => (
    <svg width={s} height={s} viewBox="0 0 20 20" fill="none">
      <rect x="4" y="3" width="12" height="15" rx="2" stroke={c} strokeWidth="1.5"/>
      <line x1="7" y1="7.5" x2="13" y2="7.5" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="7" y1="10.5" x2="13" y2="10.5" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="7" y1="13.5" x2="11" y2="13.5" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  plus: (c=T.white, s=16) => (
    <svg width={s} height={s} viewBox="0 0 16 16" fill="none">
      <line x1="8" y1="2" x2="8" y2="14" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="2" y1="8" x2="14" y2="8" stroke={c} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  check: (c=T.ok, s=15) => (
    <svg width={s} height={s} viewBox="0 0 15 15" fill="none">
      <circle cx="7.5" cy="7.5" r="6" stroke={c} strokeWidth="1.4"/>
      <polyline points="4.5,8 6.5,10 10.5,5.5" stroke={c} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  alert: (c=T.warn, s=15) => (
    <svg width={s} height={s} viewBox="0 0 15 15" fill="none">
      <path d="M7.5 1.5L13.5 12.5H1.5L7.5 1.5Z" stroke={c} strokeWidth="1.4" strokeLinejoin="round"/>
      <line x1="7.5" y1="6" x2="7.5" y2="9.5" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <circle cx="7.5" cy="11" r="0.6" fill={c}/>
    </svg>
  ),
  close: (c=T.stone, s=13) => (
    <svg width={s} height={s} viewBox="0 0 13 13" fill="none">
      <line x1="2" y1="2" x2="11" y2="11" stroke={c} strokeWidth="1.6" strokeLinecap="round"/>
      <line x1="11" y1="2" x2="2" y2="11" stroke={c} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  trash: (c=T.dust, s=15) => (
    <svg width={s} height={s} viewBox="0 0 15 15" fill="none">
      <line x1="2" y1="4" x2="13" y2="4" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M5 4V3C5 2.45 5.45 2 6 2H9C9.55 2 10 2.45 10 3V4" stroke={c} strokeWidth="1.4"/>
      <rect x="3.5" y="4" width="8" height="9" rx="1" stroke={c} strokeWidth="1.4"/>
    </svg>
  ),
  person: (c=T.ink, s=18) => (
    <svg width={s} height={s} viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="5.5" r="3" stroke={c} strokeWidth="1.5"/>
      <path d="M2.5 15.5C2.5 12.46 5.46 10 9 10s6.5 2.46 6.5 5.5" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  edit: (c=T.stone, s=14) => (
    <svg width={s} height={s} viewBox="0 0 14 14" fill="none">
      <path d="M9.5 2.5L11.5 4.5L5 11H3V9L9.5 2.5Z" stroke={c} strokeWidth="1.4" strokeLinejoin="round"/>
    </svg>
  ),
};

/* ── CONFIG ──────────────────────────────────────────────────────────────────── */
const CONFIG = {
  california: {
    group: "N–Z",
    cycleEnd: new Date("2026-03-29"),
    totalRequired: 25,
    participatoryRequired: 12.5,
    categories: [
      { id:"ethics",     label:"Legal Ethics",        required:4, color:T.burg  },
      { id:"bias",       label:"Elimination of Bias", required:2, color:T.char  },
      { id:"competence", label:"Competence Issues",   required:2, color:T.ok    },
      { id:"technology", label:"Technology in Law",   required:1, color:T.slate },
      { id:"civility",   label:"Civility",            required:1, color:T.stone },
      { id:"general",    label:"General CLE",         required:0, color:T.dust  },
    ],
  },
  utah: {
    cycleEnd:       new Date("2026-06-30"),
    reportDeadline: new Date("2026-07-31"),
    totalRequired:  12,
    verifiedRequired: 6,
    categories: [
      { id:"ethics",          label:"Ethics",                    required:1, color:T.burg },
      { id:"professionalism", label:"Professionalism & Civility", required:1, color:T.ok  },
      { id:"general",         label:"General / Elective",        required:0, color:T.dust },
    ],
  },
};

/* ── DEFAULT PROFILE ─────────────────────────────────────────────────────────── */
const DEFAULT_PROFILE = {
  name: "",
  caBarId: "",
  utBarId: "",
};

/* ── SAMPLE DATA ─────────────────────────────────────────────────────────────── */
const INITIAL = [
  { id:1, date:"2025-09-15", course:"AI & Ethics in Legal Practice",      provider:"ABA",            caCategory:"ethics",      utCategory:"ethics",          hours:1.5, participatory:true,  state:"both",       utApprovalStatus:"approved" },
  { id:2, date:"2025-10-02", course:"Implicit Bias in the Courtroom",     provider:"CA Bar",         caCategory:"bias",        utCategory:"general",         hours:2,   participatory:true,  state:"both",       utApprovalStatus:"approved" },
  { id:3, date:"2025-11-18", course:"Cybersecurity for Lawyers",          provider:"State Bar Tech", caCategory:"technology",  utCategory:"general",         hours:1,   participatory:false, state:"california", utApprovalStatus:null       },
  { id:4, date:"2026-01-10", course:"Professionalism in Modern Practice", provider:"Utah Bar CLE",   caCategory:"civility",    utCategory:"professionalism", hours:1,   participatory:true,  state:"both",       utApprovalStatus:"approved" },
  { id:5, date:"2026-02-20", course:"Federal Civil Procedure Update",     provider:"Nevada CLE",     caCategory:"general",     utCategory:"general",         hours:3,   participatory:true,  state:"utah",       utApprovalStatus:"pending"  },
  { id:6, date:"2026-03-05", course:"Mental Health & Lawyer Wellbeing",   provider:"CA Bar",         caCategory:"competence",  utCategory:"general",         hours:2,   participatory:false, state:"california", utApprovalStatus:null       },
];

/* ── UTILS ───────────────────────────────────────────────────────────────────── */
const daysUntil = d => Math.ceil((d - new Date()) / 86400000);
const pct       = (v,t) => Math.min(100, Math.round((v / (t||1)) * 100));
const fmt       = n => Number.isInteger(n) ? String(n) : parseFloat(n).toFixed(1);

function computeCA(entries) {
  const es = entries.filter(e => e.state==="california" || e.state==="both");
  const total = es.reduce((s,e) => s+e.hours, 0);
  const participatory = es.filter(e=>e.participatory).reduce((s,e)=>s+e.hours, 0);
  const byCategory = {};
  CONFIG.california.categories.forEach(c => { byCategory[c.id] = 0; });
  es.forEach(e => { if (e.caCategory) byCategory[e.caCategory] = (byCategory[e.caCategory]||0) + e.hours; });
  return { total, participatory, selfStudy: total - participatory, byCategory };
}

function computeUT(entries) {
  const approved = entries.filter(e => (e.state==="utah"||e.state==="both") && e.utApprovalStatus!=="pending");
  const pending  = entries.filter(e => (e.state==="utah"||e.state==="both") && e.utApprovalStatus==="pending");
  const total    = approved.reduce((s,e)=>s+e.hours, 0);
  const verified = approved.filter(e=>e.participatory).reduce((s,e)=>s+e.hours, 0);
  const byCategory = {};
  CONFIG.utah.categories.forEach(c => { byCategory[c.id] = 0; });
  approved.forEach(e => { if (e.utCategory) byCategory[e.utCategory] = (byCategory[e.utCategory]||0) + e.hours; });
  return { total, verified, selfStudy: total-verified, byCategory,
    pendingHours: pending.reduce((s,e)=>s+e.hours, 0), pendingCount: pending.length };
}

/* ── ANIMATED BAR ────────────────────────────────────────────────────────────── */
function Bar({ value, max, color=T.burg, height=4 }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(pct(value,max)), 150); return () => clearTimeout(t); }, [value,max]);
  return (
    <div style={{ background:T.border, borderRadius:99, height, overflow:"hidden" }}>
      <div style={{ width:`${w}%`, height:"100%", background:color, borderRadius:99,
        transition:"width 1.1s cubic-bezier(0.4,0,0.2,1)" }}/>
    </div>
  );
}

/* ── ARC ─────────────────────────────────────────────────────────────────────── */
function Arc({ percent, size=96, stroke=7, color=T.burg }) {
  const r = (size - stroke*2) / 2, circ = 2*Math.PI*r;
  const [p, setP] = useState(0);
  useEffect(() => { const t = setTimeout(() => setP(percent), 180); return () => clearTimeout(t); }, [percent]);
  return (
    <svg width={size} height={size} style={{ transform:"rotate(-90deg)", flexShrink:0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={T.border} strokeWidth={stroke}/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={circ*(1-p/100)} strokeLinecap="round"
        style={{ transition:"stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }}/>
    </svg>
  );
}

/* ── PILL ────────────────────────────────────────────────────────────────────── */
function Pill({ ok, warn, label, size=11 }) {
  const [bg,col] = ok ? [T.okL,T.ok] : warn ? [T.warnL,T.warn] : [T.errL,T.err];
  return (
    <span style={{ fontSize:size, padding:"3px 9px", borderRadius:4, background:bg, color:col,
      fontFamily:"'DM Sans',sans-serif", fontWeight:500, letterSpacing:0.3, whiteSpace:"nowrap" }}>
      {label}
    </span>
  );
}

/* ── SHARED FIELD STYLES ─────────────────────────────────────────────────────── */
const fieldLabel = { display:"block", fontSize:11, letterSpacing:1.2, color:T.stone,
  textTransform:"uppercase", marginBottom:6, fontFamily:"'DM Sans',sans-serif" };
const fieldInput = { width:"100%", background:T.paper, border:`1px solid ${T.border}`,
  borderRadius:10, padding:"12px 14px", color:T.ink, fontSize:15, outline:"none",
  fontFamily:"'DM Sans',sans-serif", boxSizing:"border-box",
  WebkitAppearance:"none", appearance:"none" };

/* ══════════════════════════════════════════════════════════════════════════════
   PROFILE SHEET
══════════════════════════════════════════════════════════════════════════════ */
function ProfileSheet({ profile, onSave, onClose }) {
  const [form, setForm] = useState({ ...profile });
  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const isNew = !profile.name;

  return (
    <div style={{ position:"fixed", inset:0, zIndex:200, display:"flex",
      flexDirection:"column", justifyContent:"flex-end",
      background:"rgba(4,25,34,0.5)", backdropFilter:"blur(4px)" }}>
      <div style={{ background:T.white, borderRadius:"20px 20px 0 0",
        padding:"20px 20px 48px", maxHeight:"88vh", overflowY:"auto",
        boxShadow:"0 -8px 40px rgba(4,25,34,0.12)" }}>

        <div style={{ width:36, height:4, background:T.border, borderRadius:99, margin:"0 auto 20px" }}/>

        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
          <h2 style={{ margin:0, fontSize:22, fontFamily:"'Cormorant Garamond',serif",
            fontWeight:500, color:T.ink }}>
            {isNew ? "Set Up Your Profile" : "Bar Member Profile"}
          </h2>
          {!isNew && (
            <button onClick={onClose}
              style={{ background:T.paper, border:"none", borderRadius:99, width:32, height:32,
                cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              {Icon.close(T.stone, 13)}
            </button>
          )}
        </div>
        {isNew && (
          <p style={{ fontSize:13, color:T.stone, fontFamily:"'DM Sans',sans-serif",
            lineHeight:1.6, marginBottom:24 }}>
            Enter your name and bar member IDs. These are used to label your compliance records.
          </p>
        )}
        {!isNew && <div style={{ height:20 }}/>}

        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <div>
            <label style={fieldLabel}>Full Name</label>
            <input type="text" value={form.name} placeholder="Your full legal name"
              onChange={e=>set("name",e.target.value)} style={fieldInput}/>
          </div>

          {/* CA Bar */}
          <div style={{ background:T.burgL, border:`1px solid ${T.burgM}`,
            borderRadius:12, padding:"16px" }}>
            <div style={{ fontSize:10, letterSpacing:2, color:T.burg, textTransform:"uppercase",
              fontFamily:"'DM Sans',sans-serif", marginBottom:12 }}>California State Bar</div>
            <label style={{...fieldLabel, color:T.burg}}>Bar Member ID</label>
            <input type="text" value={form.caBarId} placeholder="e.g. 123456"
              onChange={e=>set("caBarId",e.target.value)}
              style={{...fieldInput, background:T.white, border:`1px solid ${T.burgM}`}}/>
            <div style={{ fontSize:11, color:T.burg, fontFamily:"'DM Sans',sans-serif",
              marginTop:8, opacity:0.75 }}>
              Found at calbar.ca.gov · My State Bar Profile
            </div>
          </div>

          {/* UT Bar */}
          <div style={{ background:T.charL, border:`1px solid ${T.charM}`,
            borderRadius:12, padding:"16px" }}>
            <div style={{ fontSize:10, letterSpacing:2, color:T.char, textTransform:"uppercase",
              fontFamily:"'DM Sans',sans-serif", marginBottom:12 }}>Utah State Bar</div>
            <label style={{...fieldLabel, color:T.char}}>Bar Member ID</label>
            <input type="text" value={form.utBarId} placeholder="e.g. 789012"
              onChange={e=>set("utBarId",e.target.value)}
              style={{...fieldInput, background:T.white, border:`1px solid ${T.charM}`}}/>
            <div style={{ fontSize:11, color:T.char, fontFamily:"'DM Sans',sans-serif",
              marginTop:8, opacity:0.75 }}>
              Found at utahbar.org · Member Portal
            </div>
          </div>
        </div>

        <button onClick={() => { onSave(form); onClose(); }}
          style={{ width:"100%", marginTop:24, padding:"16px", background:T.ink,
            border:"none", borderRadius:12, color:T.white, fontSize:15, fontWeight:500,
            cursor:"pointer", fontFamily:"'DM Sans',sans-serif", letterSpacing:0.3 }}>
          {isNew ? "Save Profile & Continue" : "Save Changes"}
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   OVERVIEW TAB
══════════════════════════════════════════════════════════════════════════════ */
function Overview({ ca, ut, profile, onTabChange }) {
  const caRemaining = Math.max(0, CONFIG.california.totalRequired - ca.total);
  const utRemaining = Math.max(0, CONFIG.utah.totalRequired - ut.total);
  const caDays = daysUntil(CONFIG.california.cycleEnd);
  const utDays = daysUntil(CONFIG.utah.cycleEnd);

  return (
    <div>
      <div style={{ marginBottom:22 }}>
        <h1 style={{ fontSize:22, fontFamily:"'Cormorant Garamond',serif", fontWeight:400,
          color:T.ink, marginBottom:2 }}>Overview</h1>
        <p style={{ fontSize:12, color:T.stone, fontFamily:"'DM Sans',sans-serif" }}>
          {new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})}
        </p>
      </div>

      {/* State ring cards */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:20 }}>
        {[
          { key:"california", label:"California", color:T.burg, data:ca,
            req:CONFIG.california.totalRequired, remaining:caRemaining, days:caDays },
          { key:"utah",       label:"Utah",       color:T.char, data:ut,
            req:CONFIG.utah.totalRequired,       remaining:utRemaining, days:utDays },
        ].map(s => (
          <button key={s.key} onClick={() => onTabChange(s.key)}
            style={{ background:T.white, border:`1px solid ${T.border}`, borderRadius:14,
              padding:"20px 16px", cursor:"pointer", display:"flex",
              flexDirection:"column", alignItems:"center", gap:12 }}>
            <div style={{ position:"relative", width:96, height:96 }}>
              <Arc percent={pct(s.data.total, s.req)} size={96} stroke={7} color={s.color}/>
              <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column",
                alignItems:"center", justifyContent:"center" }}>
                <span style={{ fontSize:18, fontFamily:"'Cormorant Garamond',serif", fontWeight:600,
                  color:T.ink, lineHeight:1 }}>{pct(s.data.total,s.req)}%</span>
                <span style={{ fontSize:9, color:T.stone, fontFamily:"'DM Sans',sans-serif",
                  letterSpacing:0.5, marginTop:2 }}>done</span>
              </div>
            </div>
            <div style={{ width:"100%", textAlign:"center" }}>
              <div style={{ fontSize:11, color:T.stone, fontFamily:"'DM Sans',sans-serif",
                letterSpacing:0.5, marginBottom:3 }}>{s.label}</div>
              <div style={{ fontSize:22, fontFamily:"'Cormorant Garamond',serif", fontWeight:500,
                color:T.ink, lineHeight:1, marginBottom:8 }}>
                {fmt(s.remaining)}<span style={{ fontSize:13, color:T.stone }}> hrs left</span>
              </div>
              <Pill ok={s.days>=180} warn={s.days>=0&&s.days<180}
                label={s.days<0?"Overdue":`${s.days}d`} size={10}/>
            </div>
          </button>
        ))}
      </div>

      {/* Quick stats */}
      <div style={{ background:T.white, border:`1px solid ${T.border}`, borderRadius:14, overflow:"hidden" }}>
        {[
          { label:"CA Deadline",         value:"Mar 29, 2026", sub:`Group N–Z · ${caDays} days`, accent:caDays<90 },
          { label:"UT Deadline",         value:"Jun 30, 2026", sub:`Report by Jul 31 · ${utDays} days`, accent:utDays<90 },
          { label:"UT Pending Approval", value:`${ut.pendingCount} CLE${ut.pendingCount!==1?"s":""}`,
            sub:`${fmt(ut.pendingHours)} hrs on hold`, accent:ut.pendingCount>0 },
        ].map((row,i) => (
          <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
            padding:"14px 18px", borderBottom:i<2?`1px solid ${T.border}`:"none" }}>
            <div>
              <div style={{ fontSize:11, color:T.stone, fontFamily:"'DM Sans',sans-serif",
                letterSpacing:0.3, marginBottom:2 }}>{row.label}</div>
              <div style={{ fontSize:12, color:T.dust, fontFamily:"'DM Sans',sans-serif" }}>{row.sub}</div>
            </div>
            <div style={{ fontSize:16, fontFamily:"'Cormorant Garamond',serif", fontWeight:500,
              color:row.accent?T.warn:T.ink }}>{row.value}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize:11, color:T.dust, fontFamily:"'DM Sans',sans-serif",
        textAlign:"center", marginTop:16 }}>
        Tap a state card to view full compliance detail
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   STATE TAB (shared by CA and UT)
══════════════════════════════════════════════════════════════════════════════ */
function StateTab({ title, sub, cycleEnd, reportDeadline, total, totalReq, arcColor,
  subMetrics, categories, catData, warning, footNote }) {

  const days = daysUntil(cycleEnd);
  const p = pct(total, totalReq);
  const remaining = Math.max(0, totalReq - total);
  const deadlineStr = cycleEnd.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"});

  return (
    <div>
      <div style={{ marginBottom:22 }}>
        <div style={{ fontSize:11, color:T.stone, fontFamily:"'DM Sans',sans-serif",
          letterSpacing:0.5, marginBottom:3 }}>{sub}</div>
        <h1 style={{ fontSize:22, fontFamily:"'Cormorant Garamond',serif", fontWeight:400,
          color:T.ink }}>{title}</h1>
      </div>

      {/* Hero card */}
      <div style={{ background:T.white, border:`1px solid ${T.border}`, borderRadius:14,
        padding:"24px 20px", marginBottom:14 }}>
        <div style={{ display:"flex", alignItems:"center", gap:20, marginBottom:22 }}>
          <div style={{ position:"relative", width:96, height:96, flexShrink:0 }}>
            <Arc percent={p} size={96} stroke={7} color={arcColor}/>
            <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column",
              alignItems:"center", justifyContent:"center" }}>
              <span style={{ fontSize:18, fontFamily:"'Cormorant Garamond',serif", fontWeight:600,
                color:T.ink, lineHeight:1 }}>{p}%</span>
              <span style={{ fontSize:9, color:T.stone, fontFamily:"'DM Sans',sans-serif",
                letterSpacing:0.5, marginTop:2 }}>complete</span>
            </div>
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:34, fontFamily:"'Cormorant Garamond',serif", fontWeight:500,
              color:T.ink, lineHeight:1 }}>
              {fmt(remaining)}
              <span style={{ fontSize:16, color:T.stone, fontWeight:400, marginLeft:4 }}>hrs left</span>
            </div>
            <div style={{ fontSize:12, color:T.stone, fontFamily:"'DM Sans',sans-serif", marginTop:3, marginBottom:10 }}>
              {fmt(total)} of {totalReq} hrs complete
            </div>
            <Pill ok={days>=180} warn={days>=0&&days<180}
              label={days<0?"Overdue":`${days} days to deadline`} size={11}/>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
          <span style={{ fontSize:11, color:T.stone, fontFamily:"'DM Sans',sans-serif",
            letterSpacing:0.3 }}>Total Hours</span>
          <span style={{ fontSize:11, color:T.stone, fontFamily:"'DM Sans',sans-serif" }}>
            {fmt(total)} / {totalReq}
          </span>
        </div>
        <Bar value={total} max={totalReq} color={arcColor} height={5}/>
      </div>

      {/* Format breakdown */}
      <div style={{ background:T.white, border:`1px solid ${T.border}`, borderRadius:14,
        padding:"18px 20px", marginBottom:14 }}>
        <div style={{ fontSize:10, letterSpacing:2, color:T.stone, textTransform:"uppercase",
          fontFamily:"'DM Sans',sans-serif", marginBottom:14 }}>Format Breakdown</div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {subMetrics.map((m,i) => (
            <div key={i}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                <span style={{ fontSize:13, color:T.slate, fontFamily:"'DM Sans',sans-serif" }}>{m.label}</span>
                <span style={{ fontSize:13, color:T.stone, fontFamily:"'DM Sans',sans-serif" }}>
                  {fmt(m.value)} / {m.max}h
                </span>
              </div>
              <Bar value={m.value} max={m.max} color={m.color} height={4}/>
            </div>
          ))}
        </div>
      </div>

      {/* Warning */}
      {warning && (
        <div style={{ background:T.warnL, border:`1px solid #D4B896`, borderRadius:12,
          padding:"13px 15px", marginBottom:14, display:"flex", gap:10, alignItems:"flex-start" }}>
          {Icon.alert(T.warn, 15)}
          <span style={{ fontSize:13, color:T.warn, fontFamily:"'DM Sans',sans-serif",
            lineHeight:1.6 }}>{warning}</span>
        </div>
      )}

      {/* Categories */}
      <div style={{ background:T.white, border:`1px solid ${T.border}`, borderRadius:14,
        padding:"18px 20px", marginBottom:14 }}>
        <div style={{ fontSize:10, letterSpacing:2, color:T.stone, textTransform:"uppercase",
          fontFamily:"'DM Sans',sans-serif", marginBottom:16 }}>Required Categories</div>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {categories.map(cat => {
            const earned = catData[cat.id] || 0;
            const met = earned >= cat.required;
            return (
              <div key={cat.id} style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:2, height:32, borderRadius:99, background:cat.color, flexShrink:0 }}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", justifyContent:"space-between",
                    alignItems:"center", marginBottom:5 }}>
                    <span style={{ fontSize:13, color:T.slate, fontFamily:"'DM Sans',sans-serif" }}>
                      {cat.label}
                    </span>
                    <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
                      <span style={{ fontSize:12, color:T.stone, fontFamily:"'DM Sans',sans-serif" }}>
                        {fmt(earned)}/{cat.required}h
                      </span>
                      {met ? Icon.check(T.ok, 15)
                           : <Pill warn={earned>0} label={`${fmt(cat.required-earned)}h needed`} size={10}/>}
                    </div>
                  </div>
                  <Bar value={earned} max={cat.required} color={cat.color} height={3}/>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Deadlines */}
      <div style={{ background:T.white, border:`1px solid ${T.border}`, borderRadius:14,
        padding:"14px 18px" }}>
        {[
          { label:"Compliance Deadline", value:deadlineStr },
          ...(reportDeadline ? [{ label:"Report By",
            value:reportDeadline.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}) }] : []),
          { label:"Records Retention", value:"4 years post-cycle" },
        ].map((row,i,arr) => (
          <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
            paddingBottom:i<arr.length-1?12:0, marginBottom:i<arr.length-1?12:0,
            borderBottom:i<arr.length-1?`1px solid ${T.border}`:"none" }}>
            <span style={{ fontSize:12, color:T.stone, fontFamily:"'DM Sans',sans-serif" }}>{row.label}</span>
            <span style={{ fontSize:13, color:T.ink, fontFamily:"'DM Sans',sans-serif",
              fontWeight:500 }}>{row.value}</span>
          </div>
        ))}
      </div>

      {footNote && (
        <div style={{ fontSize:11, color:T.dust, fontFamily:"'DM Sans',sans-serif",
          textAlign:"center", marginTop:14, lineHeight:1.6 }}>{footNote}</div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   CERTIFICATES TAB
══════════════════════════════════════════════════════════════════════════════ */
function CertLog({ entries, onDelete, onApprove, onAdd }) {
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between",
        alignItems:"center", marginBottom:18 }}>
        <div>
          <h1 style={{ margin:"0 0 2px", fontSize:22, fontFamily:"'Cormorant Garamond',serif",
            fontWeight:400, color:T.ink }}>Certificates</h1>
          <p style={{ margin:0, fontSize:12, color:T.stone, fontFamily:"'DM Sans',sans-serif" }}>
            {entries.length} record{entries.length!==1?"s":""}
          </p>
        </div>
        <button onClick={onAdd}
          style={{ display:"flex", alignItems:"center", gap:7, padding:"9px 16px",
            background:T.ink, border:"none", borderRadius:10, color:T.white,
            fontSize:13, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:500 }}>
          {Icon.plus(T.white, 14)} Add
        </button>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
        {entries.map(e => (
          <div key={e.id} style={{ background:T.white, border:`1px solid ${T.border}`,
            borderRadius:14, padding:"16px 18px" }}>
            <div style={{ display:"flex", justifyContent:"space-between",
              alignItems:"flex-start", marginBottom:10 }}>
              <div style={{ flex:1, minWidth:0, paddingRight:12 }}>
                <div style={{ fontSize:15, fontFamily:"'Cormorant Garamond',serif", fontWeight:500,
                  color:T.ink, lineHeight:1.3, marginBottom:3 }}>{e.course}</div>
                <div style={{ fontSize:12, color:T.stone, fontFamily:"'DM Sans',sans-serif" }}>
                  {e.provider} · {e.date}
                </div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8, flexShrink:0 }}>
                <span style={{ fontSize:17, fontFamily:"'Cormorant Garamond',serif",
                  fontWeight:600, color:T.ink }}>{e.hours}h</span>
                <button onClick={() => onDelete(e.id)}
                  style={{ background:"none", border:"none", cursor:"pointer", padding:2,
                    display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {Icon.trash(T.dust, 15)}
                </button>
              </div>
            </div>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", alignItems:"center" }}>
              <span style={{ fontSize:11, padding:"3px 9px", borderRadius:4,
                background:e.participatory?T.okL:T.charL,
                color:e.participatory?T.ok:T.char, fontFamily:"'DM Sans',sans-serif" }}>
                {e.participatory?"Live":"Self-Study"}
              </span>
              <span style={{ fontSize:11, padding:"3px 9px", borderRadius:4,
                background:T.paper, color:T.slate, fontFamily:"'DM Sans',sans-serif" }}>
                {e.state==="both"?"CA + UT":e.state==="california"?"CA":"UT"}
              </span>
              {(e.state==="utah"||e.state==="both") && (
                e.utApprovalStatus==="pending" ? (
                  <button onClick={() => onApprove(e.id)}
                    style={{ fontSize:11, padding:"3px 10px", borderRadius:4,
                      background:T.warnL, color:T.warn, border:`1px solid #D4B896`,
                      cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:500 }}>
                    Approve
                  </button>
                ) : e.utApprovalStatus==="approved" ? (
                  <span style={{ display:"flex", alignItems:"center", gap:4,
                    fontSize:11, color:T.ok, fontFamily:"'DM Sans',sans-serif" }}>
                    {Icon.check(T.ok, 13)} UT Approved
                  </span>
                ) : null
              )}
            </div>
          </div>
        ))}
        {entries.length===0 && (
          <div style={{ textAlign:"center", padding:"56px 20px", color:T.dust,
            fontFamily:"'DM Sans',sans-serif", fontSize:14 }}>
            No certificates logged yet.<br/>
            <span style={{ color:T.stone }}>Tap Add to record your first CLE.</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   ADD SHEET
══════════════════════════════════════════════════════════════════════════════ */
function AddSheet({ onSave, onClose }) {
  const [form, setForm] = useState({
    date:new Date().toISOString().split("T")[0],
    course:"", provider:"", hours:"", participatory:"true",
    state:"both", caCategory:"general", utCategory:"general", utApprovalStatus:"approved",
  });
  const set = (k,v) => setForm(f => ({...f,[k]:v}));
  const isUT = form.state==="utah"||form.state==="both";
  const isCA = form.state==="california"||form.state==="both";

  return (
    <div style={{ position:"fixed", inset:0, zIndex:200, display:"flex",
      flexDirection:"column", justifyContent:"flex-end",
      background:"rgba(4,25,34,0.5)", backdropFilter:"blur(4px)" }}>
      <div style={{ background:T.white, borderRadius:"20px 20px 0 0",
        padding:"20px 20px 48px", maxHeight:"92vh", overflowY:"auto",
        boxShadow:"0 -8px 40px rgba(4,25,34,0.12)" }}>
        <div style={{ width:36, height:4, background:T.border, borderRadius:99, margin:"0 auto 20px" }}/>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
          <h2 style={{ margin:0, fontSize:22, fontFamily:"'Cormorant Garamond',serif",
            fontWeight:500, color:T.ink }}>Log CLE Credit</h2>
          <button onClick={onClose}
            style={{ background:T.paper, border:"none", borderRadius:99, width:32, height:32,
              cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
            {Icon.close(T.stone, 13)}
          </button>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          {[["Course Name","course","text","Full course title"],
            ["Provider","provider","text","Organization name"],
            ["Date Completed","date","date",null],
            ["Credit Hours","hours","number",null],
          ].map(([l,k,t,ph]) => (
            <div key={k}>
              <label style={fieldLabel}>{l}</label>
              <input type={t} value={form[k]} placeholder={ph||""}
                min={t==="number"?"0.5":undefined} step={t==="number"?"0.5":undefined}
                onChange={e=>set(k,e.target.value)} style={fieldInput}/>
            </div>
          ))}
          {[["Applies To","state",[["both","Both States"],["california","California Only"],["utah","Utah Only"]]],
            ["Format","participatory",[["true","Live / Participatory"],["false","Self-Study / On-Demand"]]],
          ].map(([l,k,opts]) => (
            <div key={k}>
              <label style={fieldLabel}>{l}</label>
              <select value={form[k]} onChange={e=>set(k,e.target.value)}
                style={{...fieldInput, cursor:"pointer"}}>
                {opts.map(([v,ol]) => <option key={v} value={v}>{ol}</option>)}
              </select>
            </div>
          ))}
          {isCA && (
            <div>
              <label style={fieldLabel}>California Category</label>
              <select value={form.caCategory} onChange={e=>set("caCategory",e.target.value)}
                style={{...fieldInput, cursor:"pointer"}}>
                {CONFIG.california.categories.map(c =>
                  <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
          )}
          {isUT && (<>
            <div>
              <label style={fieldLabel}>Utah Category</label>
              <select value={form.utCategory} onChange={e=>set("utCategory",e.target.value)}
                style={{...fieldInput, cursor:"pointer"}}>
                {CONFIG.utah.categories.map(c =>
                  <option key={c.id} value={c.id}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label style={fieldLabel}>Utah Approval Status</label>
              <select value={form.utApprovalStatus} onChange={e=>set("utApprovalStatus",e.target.value)}
                style={{...fieldInput, cursor:"pointer"}}>
                <option value="approved">Approved — UT provider</option>
                <option value="pending">Pending Board Approval</option>
                <option value="not_required">Not Required</option>
              </select>
            </div>
            {form.utApprovalStatus==="pending" && (
              <div style={{ background:T.warnL, border:`1px solid #D4B896`, borderRadius:10,
                padding:"12px 14px", display:"flex", gap:10, alignItems:"flex-start" }}>
                {Icon.alert(T.warn, 15)}
                <span style={{ fontSize:13, color:T.warn, fontFamily:"'DM Sans',sans-serif", lineHeight:1.6 }}>
                  Submit to Utah Board at mcleutah.org. Hours won't count until approved.
                </span>
              </div>
            )}
          </>)}
        </div>

        <button onClick={() => {
          if (!form.course||!form.hours) return;
          onSave({...form, id:Date.now(), hours:parseFloat(form.hours),
            participatory:form.participatory==="true", utApproved:form.utApprovalStatus==="approved"});
          onClose();
        }} style={{ width:"100%", marginTop:24, padding:"16px", background:T.ink,
          border:"none", borderRadius:12, color:T.white, fontSize:15, fontWeight:500,
          cursor:"pointer", fontFamily:"'DM Sans',sans-serif", letterSpacing:0.3 }}>
          Save Credit
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   BOTTOM TAB BAR
══════════════════════════════════════════════════════════════════════════════ */
function TabBar({ tab, setTab }) {
  const tabs = [
    { key:"overview",     label:"Overview",     icon:a => Icon.overview(a?T.ink:T.dust,20)    },
    { key:"california",   label:"California",   icon:a => Icon.california(a?T.ink:T.dust,20)  },
    { key:"utah",         label:"Utah",         icon:a => Icon.utah(a?T.ink:T.dust,20)        },
    { key:"certificates", label:"Certificates", icon:a => Icon.log(a?T.ink:T.dust,20)        },
  ];
  return (
    <nav style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:100,
      background:T.white, borderTop:`1px solid ${T.border}`,
      display:"flex", paddingBottom:"env(safe-area-inset-bottom, 0px)" }}>
      {tabs.map(t => {
        const active = tab===t.key;
        return (
          <button key={t.key} onClick={() => setTab(t.key)}
            style={{ flex:1, padding:"10px 2px 12px", background:"none", border:"none",
              cursor:"pointer", display:"flex", flexDirection:"column",
              alignItems:"center", gap:4, position:"relative" }}>
            {active && (
              <div style={{ position:"absolute", top:0, left:"50%",
                transform:"translateX(-50%)", width:20, height:2,
                background:T.ink, borderRadius:99 }}/>
            )}
            {t.icon(active)}
            <span style={{ fontSize:9, fontFamily:"'DM Sans',sans-serif", letterSpacing:0.4,
              color:active?T.ink:T.stone, fontWeight:active?600:400 }}>
              {t.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

/* ══════════════════════════════════════════════════════════════════════════════
   APP
══════════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [entries,  setEntries]  = useState(INITIAL);
  const [tab,      setTab]      = useState("overview");
  const [showAdd,  setShowAdd]  = useState(false);
  const [profile,  setProfile]  = useState(DEFAULT_PROFILE);
  const [showProf, setShowProf] = useState(false);

  // Show profile setup on first load if name not set
  const [profilePrompted, setProfilePrompted] = useState(false);
  useEffect(() => {
    if (!profilePrompted && !profile.name) {
      setShowProf(true);
      setProfilePrompted(true);
    }
  }, []);

  const addEntry    = e  => setEntries(p => [e,...p]);
  const deleteEntry = id => setEntries(p => p.filter(e => e.id!==id));
  const approveEntry= id => setEntries(p => p.map(e => e.id===id
    ? {...e, utApprovalStatus:"approved", utApproved:true} : e));

  const ca = computeCA(entries);
  const ut = computeUT(entries);

  return (
    <div style={{ minHeight:"100vh", background:T.paper, color:T.ink,
      paddingBottom:"calc(72px + env(safe-area-inset-bottom, 0px))" }}>
      <style>{`
        ${FONTS}
        * { box-sizing:border-box; margin:0; padding:0; -webkit-tap-highlight-color:transparent; }
        body { -webkit-font-smoothing:antialiased; }
        input, select { font-size:16px !important; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Header */}
      <header style={{ background:T.white, borderBottom:`1px solid ${T.border}`,
        padding:"16px 20px 14px",
        paddingTop:"calc(16px + env(safe-area-inset-top, 0px))",
        position:"sticky", top:0, zIndex:90 }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>

          {/* Logo */}
          <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
            <span style={{ fontSize:20, fontFamily:"'Cormorant Garamond',serif",
              fontWeight:600, color:T.ink, letterSpacing:0.5 }}>CLEhub</span>
            <span style={{ fontSize:10, color:T.dust, letterSpacing:2,
              fontFamily:"'DM Sans',sans-serif", textTransform:"uppercase" }}>Compliance</span>
          </div>

          {/* Right side — profile chip + add button */}
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            {/* Profile chip */}
            <button onClick={() => setShowProf(true)}
              style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 12px",
                background:T.paper, border:`1px solid ${T.border}`, borderRadius:99,
                cursor:"pointer" }}>
              {Icon.person(T.slate, 16)}
              <span style={{ fontSize:12, color:T.slate, fontFamily:"'DM Sans',sans-serif",
                fontWeight:500, maxWidth:90, overflow:"hidden", textOverflow:"ellipsis",
                whiteSpace:"nowrap" }}>
                {profile.name || "Set up profile"}
              </span>
            </button>
            {/* Add button */}
            <button onClick={() => setShowAdd(true)}
              style={{ width:36, height:36, background:T.ink, border:"none", borderRadius:10,
                cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
              {Icon.plus(T.white, 16)}
            </button>
          </div>
        </div>

        {/* Bar ID strip — only shown when profile is set */}
        {profile.name && (profile.caBarId || profile.utBarId) && (
          <div style={{ display:"flex", gap:16, marginTop:10, paddingTop:10,
            borderTop:`1px solid ${T.border}` }}>
            {profile.caBarId && (
              <div style={{ display:"flex", align:"center", gap:6 }}>
                <span style={{ fontSize:10, color:T.burg, fontFamily:"'DM Sans',sans-serif",
                  letterSpacing:1, textTransform:"uppercase", fontWeight:600 }}>CA</span>
                <span style={{ fontSize:10, color:T.stone, fontFamily:"'DM Sans',sans-serif",
                  letterSpacing:0.3 }}>#{profile.caBarId}</span>
              </div>
            )}
            {profile.utBarId && (
              <div style={{ display:"flex", align:"center", gap:6 }}>
                <span style={{ fontSize:10, color:T.char, fontFamily:"'DM Sans',sans-serif",
                  letterSpacing:1, textTransform:"uppercase", fontWeight:600 }}>UT</span>
                <span style={{ fontSize:10, color:T.stone, fontFamily:"'DM Sans',sans-serif",
                  letterSpacing:0.3 }}>#{profile.utBarId}</span>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Content */}
      <main style={{ padding:"20px 16px", animation:"fadeUp 0.3s ease",
        maxWidth:600, margin:"0 auto" }}>

        {tab==="overview" && (
          <Overview ca={ca} ut={ut} profile={profile} onTabChange={setTab}/>
        )}
        {tab==="california" && (
          <StateTab
            title="California MCLE"
            sub={`State Bar of California · Group ${CONFIG.california.group}`}
            cycleEnd={CONFIG.california.cycleEnd}
            total={ca.total} totalReq={CONFIG.california.totalRequired}
            arcColor={T.burg}
            subMetrics={[
              { label:"Participatory (min 12.5h)", value:ca.participatory, max:12.5, color:T.slate },
              { label:"Self-Study (max 12.5h)",    value:ca.selfStudy,     max:12.5, color:T.dust  },
            ]}
            categories={CONFIG.california.categories.filter(c=>c.required>0)}
            catData={ca.byCategory}
          />
        )}
        {tab==="utah" && (
          <StateTab
            title="Utah CLE"
            sub="Utah State Bar · Annual Cycle"
            cycleEnd={CONFIG.utah.cycleEnd}
            reportDeadline={CONFIG.utah.reportDeadline}
            total={ut.total} totalReq={CONFIG.utah.totalRequired}
            arcColor={T.char}
            subMetrics={[
              { label:"Verified / Live (min 6h)", value:ut.verified,  max:6, color:T.slate },
              { label:"Self-Study (max 6h)",       value:ut.selfStudy, max:6, color:T.dust  },
            ]}
            categories={CONFIG.utah.categories.filter(c=>c.required>0)}
            catData={ut.byCategory}
            warning={ut.pendingCount>0
              ? `${ut.pendingCount} CLE${ut.pendingCount>1?"s":""} (${fmt(ut.pendingHours)} hrs) pending Utah Board approval — not counted toward your total.`
              : null}
            footNote="July 2026 · Up to 6 verified hrs may carry forward · Ethics & Civility credits cannot carry"
          />
        )}
        {tab==="certificates" && (
          <CertLog entries={entries} onDelete={deleteEntry}
            onApprove={approveEntry} onAdd={() => setShowAdd(true)}/>
        )}
      </main>

      <TabBar tab={tab} setTab={setTab}/>

      {showAdd  && <AddSheet onSave={addEntry} onClose={() => setShowAdd(false)}/>}
      {showProf && (
        <ProfileSheet
          profile={profile}
          onSave={p => setProfile(p)}
          onClose={() => setShowProf(false)}
        />
      )}
    </div>
  );
}
