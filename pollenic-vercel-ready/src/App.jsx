import { useState } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #F7F6F2; --surface: #FFFFFF; --text: #111111; --text-2: #5F646D;
    --border: #E4E1DA; --accent: #1E7A6B; --accent-dk: #14584D; --accent-lt: #EAF4F2;
    --red: #B91C1C; --f: 'Inter', system-ui, sans-serif;
    --r-card: 16px; --r-btn: 12px;
    --s1:8px; --s2:16px; --s3:24px; --s4:32px; --s5:48px; --s6:64px; --s7:96px;
    --max:1200px; --col:680px;
  }
  html { scroll-behavior: smooth; }
  body { background:var(--bg); color:var(--text); font-family:var(--f); font-size:18px; line-height:1.65; -webkit-font-smoothing:antialiased; overflow-x:hidden; }
  header { position:fixed; top:0; left:0; right:0; z-index:400; height:80px; display:flex; align-items:center; padding:0 var(--s7); background:rgba(247,246,242,0.96); backdrop-filter:blur(10px); border-bottom:1px solid var(--border); }
  .h-logo { display:flex; align-items:center; gap:10px; cursor:pointer; flex-shrink:0; }
  .h-logo img { height: 32px; width: auto; display: block; }
  .h-nav { display:flex; align-items:center; gap:2px; margin-left:auto; }
  .h-link { font-size:14px; font-weight:400; color:var(--text-2); background:none; border:none; cursor:pointer; padding:8px 12px; border-radius:8px; transition:color .15s,background .15s; }
  .h-link:hover { color:var(--text); background:var(--border); }
  .h-link.on { color:var(--accent); font-weight:500; }
  .h-link:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
  .h-cta { margin-left:var(--s2); }
  .h-burger { display:none; margin-left:auto; background:none; border:none; cursor:pointer; padding:var(--s1); color:var(--text); font-size:20px; line-height:1; }
  .drawer { display:none; flex-direction:column; position:fixed; top:80px; left:0; right:0; bottom:0; z-index:300; background:var(--surface); padding:var(--s4) var(--s3); border-top:1px solid var(--border); gap:var(--s1); overflow-y:auto; }
  .drawer.open { display:flex; }
  .drawer .h-link { font-size:16px; padding:12px var(--s2); border-radius:var(--r-btn); }
  .drawer .btn-p  { width:100%; margin-top:var(--s2); justify-content:center; }
  .btn-p { display:inline-flex; align-items:center; gap:6px; font-family:var(--f); font-size:15px; font-weight:500; background:var(--accent); color:#fff; border:none; cursor:pointer; padding:0 var(--s4); height:44px; border-radius:var(--r-btn); transition:background .15s,transform .12s; white-space:nowrap; }
  .btn-p:hover { background:var(--accent-dk); transform:translateY(-1px); }
  .btn-p:focus-visible { outline:2px solid var(--accent); outline-offset:3px; }
  .btn-p:disabled { opacity:0.4; pointer-events:none; }
  .btn-s { display:inline-flex; align-items:center; gap:6px; font-family:var(--f); font-size:15px; font-weight:500; background:transparent; color:var(--accent); border:1px solid var(--accent); cursor:pointer; padding:0 var(--s4); height:44px; border-radius:var(--r-btn); transition:background .15s,color .15s,border-color .15s; white-space:nowrap; }
  .btn-s:hover { background:var(--accent-lt); border-color:var(--accent-dk); color:var(--accent-dk); }
  .btn-s:focus-visible { outline:2px solid var(--accent); outline-offset:3px; }
  .btn-row { display:flex; gap:var(--s2); flex-wrap:wrap; align-items:center; margin-top:var(--s4); }
  .pg { padding-top:80px; min-height:100vh; }
  .wrap { max-width:var(--max); margin:0 auto; padding:0 var(--s7); }
  .sec { padding:var(--s7) 0; }
  .divider { height:1px; background:var(--border); }
  .label { display:inline-block; font-size:12px; font-weight:500; letter-spacing:0.12em; text-transform:uppercase; color:var(--accent); margin-bottom:var(--s2); }
  h1.disp { font-size:clamp(34px,5vw,60px); font-weight:600; line-height:1.05; letter-spacing:-1.5px; color:var(--text); margin-bottom:var(--s3); }
  h2.disp { font-size:clamp(26px,3.5vw,40px); font-weight:600; line-height:1.15; letter-spacing:-1px; color:var(--text); margin-bottom:var(--s2); }
  h3.card-h { font-size:18px; font-weight:600; line-height:1.3; letter-spacing:-0.3px; color:var(--text); margin-bottom:var(--s1); }
  p.lead { font-size:18px; color:var(--text-2); line-height:1.65; }
  p.body { font-size:16px; color:var(--text-2); line-height:1.75; }
  .card { background:var(--surface); border:1px solid var(--border); border-radius:var(--r-card); padding:var(--s4); transition:border-color .18s,transform .18s; }
  .card:hover { border-color:#C8C4BC; transform:translateY(-2px); }
  .card-icon { width:40px; height:40px; margin-bottom:var(--s3); color:var(--accent); }
  .card-icon svg { width:100%; height:100%; }
  .hero { min-height:85vh; display:flex; align-items:center; padding:var(--s7) 0; }
  .hero-inner { display:grid; grid-template-columns:7fr 5fr; gap:var(--s6); align-items:center; width:100%; }
  .hero-text { max-width:620px; }
  .hero-vis { background:var(--surface); border:1px solid var(--border); border-radius:var(--r-card); aspect-ratio:4/3; overflow:hidden; }
  .pg-hero { padding:var(--s7) 0 var(--s6); border-bottom:1px solid var(--border); min-height:50vh; display:flex; flex-direction:column; justify-content:flex-end; }
  .pg-hero-sm { padding:var(--s7) 0 var(--s5); border-bottom:1px solid var(--border); min-height:35vh; display:flex; flex-direction:column; justify-content:flex-end; }
  .g3 { display:grid; grid-template-columns:repeat(3,1fr); gap:var(--s2); }
  .g4 { display:grid; grid-template-columns:repeat(4,1fr); gap:var(--s2); }
  .g2 { display:grid; grid-template-columns:1fr 1fr; gap:var(--s6); align-items:center; }
  .tint { background:var(--accent-lt); border:1px solid #C8E8E4; border-radius:var(--r-card); padding:var(--s5); }
  .cta-band { background:#111111; border-radius:var(--r-card); padding:var(--s7); display:flex; flex-direction:column; align-items:flex-start; gap:var(--s4); margin:var(--s5) 0; }
  .cta-band p { font-size:clamp(22px,3vw,32px); font-weight:500; letter-spacing:-0.5px; color:#FFFFFF; max-width:640px; line-height:1.25; }
  .aside-note { background:var(--surface); border:1px solid var(--border); border-radius:var(--r-card); padding:var(--s4); font-size:14px; line-height:1.7; color:var(--text-2); }
  .aside-head { font-size:12px; font-weight:500; letter-spacing:0.1em; text-transform:uppercase; color:var(--accent); margin-bottom:var(--s2); }
  .aside-note ul { list-style:none; display:flex; flex-direction:column; gap:10px; }
  .aside-note li { display:flex; gap:var(--s1); align-items:flex-start; }
  .aside-note li::before { content:''; display:inline-block; width:6px; height:6px; border-radius:50%; background:var(--accent); flex-shrink:0; margin-top:7px; }
  .founder { display:grid; grid-template-columns:56px 1fr; gap:var(--s3); align-items:start; }
  .founder-av { width:56px; height:56px; border-radius:50%; background:var(--accent-lt); border:1px solid #C8E8E4; display:flex; align-items:center; justify-content:center; font-size:20px; font-weight:600; color:var(--accent); flex-shrink:0; }
  .steps { display:grid; grid-template-columns:repeat(3,1fr); gap:0; margin-top:var(--s5); position:relative; }
  .steps::before { content:''; position:absolute; top:23px; left:15%; right:15%; height:1px; background:var(--border); z-index:0; }
  .step { padding:0 var(--s4); text-align:center; position:relative; z-index:1; }
  .step-n { width:46px; height:46px; border-radius:50%; background:var(--surface); border:1px solid var(--border); font-size:15px; font-weight:500; color:var(--accent); display:flex; align-items:center; justify-content:center; margin:0 auto var(--s3); }
  .step-t { font-size:15px; font-weight:600; color:var(--text); margin-bottom:var(--s1); }
  .step-b { font-size:14px; color:var(--text-2); line-height:1.6; }
  .support-g { display:grid; grid-template-columns:1fr 1fr; gap:var(--s2); margin-top:var(--s4); }
  .support-i { display:flex; align-items:center; gap:var(--s2); background:var(--surface); border:1px solid var(--border); border-radius:var(--r-btn); padding:var(--s2) var(--s3); font-size:15px; font-weight:500; color:var(--text); transition:border-color .15s; }
  .support-i:hover { border-color:var(--accent); }
  .s-ico { width:34px; height:34px; border-radius:8px; background:var(--accent-lt); display:flex; align-items:center; justify-content:center; flex-shrink:0; color:var(--accent); }
  .s-ico svg { width:18px; height:18px; }
  .form-wrap { display:flex; flex-direction:column; gap:var(--s2); }
  .f-row { display:grid; grid-template-columns:1fr 1fr; gap:var(--s2); }
  .f-field { display:flex; flex-direction:column; gap:6px; }
  .f-field label { font-size:12px; font-weight:500; letter-spacing:0.1em; text-transform:uppercase; color:var(--text-2); }
  .f-field input,.f-field select,.f-field textarea { font-family:var(--f); font-size:16px; color:var(--text); background:var(--surface); border:1px solid var(--border); border-radius:var(--r-btn); padding:11px var(--s2); outline:none; transition:border-color .15s,box-shadow .15s; resize:vertical; }
  .f-field input:focus,.f-field select:focus,.f-field textarea:focus { border-color:var(--accent); box-shadow:0 0 0 3px rgba(30,122,107,.10); }
  .f-field input.err,.f-field textarea.err { border-color:var(--red); }
  .f-field .err-msg { font-size:13px; color:var(--red); }
  .f-field textarea { min-height:120px; }
  .f-success { background:var(--accent-lt); border:1px solid #C8E8E4; border-radius:var(--r-card); padding:var(--s5) var(--s4); text-align:center; }
  .f-success .chk { font-size:32px; margin-bottom:var(--s2); color:var(--accent); }
  .f-success h3 { font-size:20px; font-weight:600; color:var(--accent-dk); margin-bottom:var(--s1); }
  .f-success p { font-size:15px; color:var(--text-2); }
  .contact-g { display:grid; grid-template-columns:5fr 7fr; gap:var(--s7); align-items:start; margin-top:var(--s5); }
  .c-item { padding:16px 0; border-bottom:1px solid var(--border); }
  .c-item:first-child { border-top:1px solid var(--border); }
  .c-lbl { font-size:12px; font-weight:500; letter-spacing:0.1em; text-transform:uppercase; color:var(--accent); margin-bottom:4px; }
  .c-val { font-size:15px; color:var(--text-2); white-space:pre-line; line-height:1.5; }
  .c-val a { color:var(--accent); text-decoration:underline; text-underline-offset:3px; }
  .intro-blk { max-width:var(--col); margin:0 auto; padding:var(--s6) 0; border-top:1px solid var(--border); text-align:center; }
  .prose-wrap { max-width:760px; margin:0 auto; padding:var(--s7) var(--s7); }
  .prose-wrap h1 { font-size:32px; font-weight:600; letter-spacing:-0.5px; margin-bottom:var(--s4); }
  .prose-wrap h2 { font-size:20px; font-weight:600; margin:var(--s5) 0 var(--s2); }
  .prose-wrap p  { font-size:16px; color:var(--text-2); line-height:1.75; margin-bottom:var(--s2); }
  .prose-wrap ul { padding-left:var(--s4); margin-bottom:var(--s2); }
  .prose-wrap li { font-size:16px; color:var(--text-2); line-height:1.75; margin-bottom:var(--s1); }
  .prose-wrap a  { color:var(--accent); }
  footer { border-top:1px solid var(--border); padding:var(--s4) 0; margin-top:var(--s5); }
  .ft { display:flex; align-items:center; flex-wrap:wrap; gap:var(--s3); }
  .ft-logo { display:flex; align-items:center; gap:10px; cursor:pointer; }
  .ft-logo img { height: 24px; width: auto; display: block; }
  .ft-copy { font-size:13px; color:var(--text-2); margin-left:auto; }
  .ft-links { display:flex; gap:var(--s3); }
  .ft-link { font-size:13px; color:var(--text-2); background:none; border:none; cursor:pointer; transition:color .15s; text-decoration:none; }
  .ft-link:hover { color:var(--accent); }
  .sys-svg { width:100%; height:100%; display:block; }
  @media(max-width:960px){
    :root{--s7:64px;}
    header{height:72px;padding:0 var(--s4);}
    .h-nav,.h-cta{display:none;} .h-burger{display:flex;}
    .drawer{top:72px;} .wrap{padding:0 var(--s4);}
    .hero{min-height:78vh;} .hero-inner{grid-template-columns:1fr;} .hero-vis{display:none;}
    .g3,.g4{grid-template-columns:1fr 1fr;} .g2{grid-template-columns:1fr;gap:var(--s4);}
    .steps{grid-template-columns:1fr;} .steps::before{display:none;}
    .step{text-align:left;display:flex;align-items:flex-start;gap:var(--s2);padding:var(--s2) 0;border-bottom:1px solid var(--border);}
    .step-n{flex-shrink:0;margin:0;} .support-g{grid-template-columns:1fr;}
    .contact-g{grid-template-columns:1fr;gap:var(--s4);}
    .cta-band{padding:var(--s5) var(--s4);} .prose-wrap{padding:var(--s5) var(--s4);}
  }
  @media(max-width:600px){
    :root{--s7:48px;} body{font-size:16px;}
    h1.disp{font-size:34px;letter-spacing:-1px;} h2.disp{font-size:26px;}
    .g3,.g4{grid-template-columns:1fr;} .f-row{grid-template-columns:1fr;}
    .btn-row{flex-direction:column;} .btn-p,.btn-s{width:100%;justify-content:center;}
    .ft-copy,.ft-links{display:none;} .hero{min-height:auto;padding:var(--s6) 0;}
  }
`;

const Ic = {
  leaf:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22V10"/><path d="M12 10C12 6 8 3 4 4c0 4 2 8 8 8z"/><path d="M12 10c0-4 4-7 8-6 0 4-2 8-8 8z"/></svg>,
  angle:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="5 19 5 5 19 5"/><line x1="5" y1="19" x2="15" y2="9"/><rect x="4" y="16" width="3" height="3"/></svg>,
  bolt:      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>,
  recycle:   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 16l-4-4 4-4"/><path d="M3 12h14a4 4 0 0 0 0-8h-2"/><path d="M17 8l4 4-4 4"/><path d="M21 12H7a4 4 0 0 0 0 8h2"/></svg>,
  link2:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
  people:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  beaker:    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M9 3v8l-4.5 9A1 1 0 0 0 5.5 22h13a1 1 0 0 0 .93-1.36L15 11V3"/><line x1="6" y1="16" x2="18" y2="16"/></svg>,
  pin:       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  cal:       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  frame:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>,
  briefcase: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2" y1="12" x2="22" y2="12"/></svg>,
  cog:       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  scope:     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="2" y1="20" x2="22" y2="20"/><line x1="12" y1="20" x2="12" y2="14"/><path d="M8 14v-3a4 4 0 0 1 8 0v3"/><line x1="9" y1="6" x2="15" y2="6"/><path d="M9 3l-1 3h8l-1-3"/></svg>,
};

function SystemMap() {
  const nodes=[
    {x:138,y:116,r:20,label:"Collection",main:true},
    {x:266,y:74,r:15,label:"Segregation",main:false},
    {x:266,y:160,r:15,label:"Processing",main:false},
    {x:385,y:50,r:13,label:"Compost",main:false},
    {x:385,y:106,r:13,label:"Biogas",main:false},
    {x:385,y:160,r:13,label:"Recyclate",main:false},
    {x:385,y:208,r:12,label:"RDF",main:false},
  ];
  const edges=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];
  return (
    <svg className="sys-svg" viewBox="0 0 510 270" fill="none" role="img" aria-label="Concept diagram of Pollenic recovery system">
      <rect width="510" height="270" fill="#FFFFFF"/>
      {Array.from({length:7},(_,i)=><line key={"h"+i} x1="0" y1={i*40} x2="510" y2={i*40} stroke="#E4E1DA" strokeWidth=".6"/>)}
      {Array.from({length:13},(_,i)=><line key={"v"+i} x1={i*40} y1="0" x2={i*40} y2="270" stroke="#E4E1DA" strokeWidth=".6"/>)}
      {edges.map(([a,b],i)=>(
        <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          stroke="#1E7A6B" strokeWidth="1.5" strokeDasharray="4 3" opacity=".4"/>
      ))}
      {nodes.map((n,i)=>(
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={n.r} fill={n.main?"#1E7A6B":"#FFFFFF"} stroke="#1E7A6B" strokeWidth="1.5"/>
          <text x={n.x} y={n.y+4} textAnchor="middle" fontSize={n.main?8:7}
            fill={n.main?"#FFFFFF":"#14584D"} fontFamily="Inter,system-ui,sans-serif" fontWeight="500">
            {n.label}
          </text>
        </g>
      ))}
      <text x="12" y="260" fontSize="8" fill="#9CA0A8" fontFamily="Inter,system-ui,sans-serif" letterSpacing="0.08em">
        POLLENIC · RECOVERY SYSTEM CONCEPT · GOA
      </text>
    </svg>
  );
}

function Footer({go}) {
  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div className="ft-logo" onClick={()=>go("home")}>
            <img src="/pollenic-logo.jpg" alt="Pollenic"/>
          </div>
          <span className="ft-copy">© 2025 Pollenic Waste Management Private Limited · Goa, India</span>
          <nav className="ft-links" aria-label="Footer">
            <button className="ft-link" onClick={()=>go("privacy")}>Privacy Policy</button>
            <button className="ft-link" onClick={()=>go("terms")}>Terms of Use</button>
            <a className="ft-link" href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="ft-link" href="mailto:contact@pollenicwastemanagement.com">Email</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function CTABand({go}) {
  return (
    <div className="cta-band">
      <p>Making Goa cleaner, brighter, and more resourceful — one waste stream at a time.</p>
      <button className="btn-p" onClick={()=>go("contact")}>Contact us</button>
    </div>
  );
}

function Home({go}) {
  const cards=[
    {icon:Ic.leaf,  head:"Goa-first approach",               body:"Built around local conditions and practical implementation."},
    {icon:Ic.angle, head:"Pre-launch and research-informed",  body:"Grounded in careful thinking, not unnecessary scale claims."},
    {icon:Ic.bolt,  head:"Pilot-ready direction",             body:"Designed to move toward structured collaboration and testing."},
  ];
  return (
    <div className="pg">
      <div className="wrap">
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-text">
              <span className="label">Pre-launch circular systems</span>
              <h1 className="disp">Building a cleaner Goa through decentralised circular systems.</h1>
              <p className="lead" style={{maxWidth:"560px"}}>Pollenic is a Goa-based, pre-launch waste-to-commodities company developing practical systems for recovery, traceability, and local value creation.</p>
              <div className="btn-row">
                <button className="btn-p" onClick={()=>go("contact")}>Contact us</button>
                <button className="btn-s" onClick={()=>go("building")}>Explore the project</button>
              </div>
            </div>
            <div className="hero-vis"><SystemMap/></div>
          </div>
        </section>
        <div className="intro-blk">
          <p className="lead">We are focused on building a model that is technically credible, locally relevant, and designed for long-term implementation.</p>
        </div>
        <section className="sec" style={{paddingTop:"var(--s5)"}}>
          <div className="g3">
            {cards.map(c=>(
              <div className="card" key={c.head}>
                <div className="card-icon" aria-hidden="true">{c.icon}</div>
                <h3 className="card-h">{c.head}</h3>
                <p className="body">{c.body}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="sec" style={{paddingTop:0}}>
          <div className="g2">
            <div>
              <span className="label">Why Goa</span>
              <h2 className="disp">The right place to begin.</h2>
              <p className="lead" style={{marginBottom:"var(--s4)"}}>Goa is the right place to begin because it is compact, environmentally sensitive, and shaped by seasonal waste pressures.</p>
              <button className="btn-s" onClick={()=>go("why-goa")}>Explore the project</button>
            </div>
            <div className="aside-note">
              <div className="aside-head">Context</div>
              <ul>
                <li>Compact enough that a decentralised network is feasible to design and run</li>
                <li>Seasonal tourism creates predictable high-pressure waste cycles</li>
                <li>Cross-state recyclable transport adds cost and exports value</li>
                <li>Panchayat-level governance provides a real implementation path</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" style={{paddingTop:0}}>
          <div className="tint" style={{maxWidth:"640px",margin:"0 auto",textAlign:"center"}}>
            <span className="label">Investors & Partners</span>
            <h2 className="disp" style={{fontSize:"clamp(24px,3vw,34px)"}}>Investors & Partners.</h2>
            <p className="lead" style={{fontSize:"16px",margin:"12px auto var(--s4)",maxWidth:"480px"}}>Interested in supporting the next phase of Pollenic? We welcome conversations with aligned investors, strategic partners, and collaborators.</p>
            <button className="btn-p" onClick={()=>go("contact")}>Contact us</button>
          </div>
        </section>
        <CTABand go={go}/>
      </div>
      <Footer go={go}/>
    </div>
  );
}

function About({go}) {
  return (
    <div className="pg">
      <div className="wrap">
        <div className="pg-hero">
          <span className="label">About</span>
          <h1 className="disp" style={{maxWidth:"var(--col)"}}>About Pollenic.</h1>
          <p className="lead" style={{maxWidth:"var(--col)"}}>Pollenic is currently in its pre-launch phase.</p>
        </div>
        <section className="sec">
          <div style={{maxWidth:"var(--col)"}}>
            <span className="label">The company</span>
            <p className="lead">The company is being developed to explore how decentralised waste recovery and material traceability can support a cleaner and more resource-efficient Goa. The work is intentionally focused and deliberately scoped.</p>
          </div>
        </section>
        <div className="divider"/>
        <section className="sec">
          <span className="label">Founder</span>
          <div className="card" style={{maxWidth:"var(--col)"}}>
            <div className="founder">
              <div className="founder-av" aria-hidden="true">P</div>
              <div>
                <h3 className="card-h">Priyanka M.</h3>
                <p className="body">Founded by Priyanka M., Pollenic is grounded in academic work on waste management in Goa and a broader interest in systems that are practical, measurable, and locally relevant.</p>
              </div>
            </div>
          </div>
        </section>
        <div className="divider"/>
        <section className="sec" style={{paddingBottom:"var(--s5)"}}>
          <button className="btn-p" onClick={()=>go("contact")}>Contact us</button>
        </section>
      </div>
      <Footer go={go}/>
    </div>
  );
}

function Building({go}) {
  const model=[
    {icon:Ic.recycle, head:"Material recovery",          body:"Turning waste streams into recoverable value."},
    {icon:Ic.link2,   head:"Traceability",                body:"Building clarity into how materials move through the system."},
    {icon:Ic.people,  head:"Local coordination",          body:"Supporting practical action with local relevance."},
    {icon:Ic.beaker,  head:"Pilot-ready implementation",  body:"Designed to move from concept to structured testing."},
  ];
  const steps=[
    {n:"1",t:"Understand local conditions",     b:"Map waste volumes, generator types, seasonal patterns, and what infrastructure already exists."},
    {n:"2",t:"Design a decentralised system",   b:"Build a recovery model right-sized for Goa — hubs, segregation infrastructure, and off-take arrangements."},
    {n:"3",t:"Prepare for pilot implementation",b:"Move toward a structured test with real partners, real waste, and real measurement."},
  ];
  return (
    <div className="pg">
      <div className="wrap">
        <div className="pg-hero">
          <span className="label">What We're Building</span>
          <h1 className="disp" style={{maxWidth:"var(--col)"}}>What We're Building.</h1>
          <p className="lead" style={{maxWidth:"var(--col)"}}>Pollenic is developing a Goa-first model for decentralised waste recovery.</p>
        </div>
        <section className="sec">
          <span className="label">Core model</span>
          <div className="g4" style={{marginTop:"var(--s3)"}}>
            {model.map(c=>(
              <div className="card" key={c.head}>
                <div className="card-icon" aria-hidden="true">{c.icon}</div>
                <h3 className="card-h">{c.head}</h3>
                <p className="body">{c.body}</p>
              </div>
            ))}
          </div>
        </section>
        <div className="divider"/>
        <section className="sec">
          <span className="label">How it works</span>
          <h2 className="disp">Three steps.</h2>
          <div className="steps">
            {steps.map(s=>(
              <div className="step" key={s.n}>
                <div className="step-n">{s.n}</div>
                <div><div className="step-t">{s.t}</div><div className="step-b">{s.b}</div></div>
              </div>
            ))}
          </div>
        </section>
        <CTABand go={go}/>
      </div>
      <Footer go={go}/>
    </div>
  );
}

function WhyGoa({go}) {
  const pilot=[
    {icon:Ic.pin,   head:"Compact geography",             body:"Goa's size makes a decentralised recovery network feasible to design, fund, and operate."},
    {icon:Ic.cal,   head:"Seasonal pressure",              body:"Tourism-driven waste spikes create a well-defined stress test. A system designed for peak loads performs better year-round."},
    {icon:Ic.frame, head:"Local implementation potential", body:"Existing panchayat structures and collection networks provide a foundation to build on."},
  ];
  return (
    <div className="pg">
      <div className="wrap">
        <div className="pg-hero">
          <span className="label">Location</span>
          <h1 className="disp" style={{maxWidth:"var(--col)"}}>Why Goa.</h1>
          <p className="lead" style={{maxWidth:"var(--col)"}}>Goa is a strong starting point because it is compact, environmentally sensitive, and shaped by seasonal waste pressures.</p>
        </div>
        <section className="sec">
          <div className="g2">
            <div>
              <span className="label">Context</span>
              <h2 className="disp">A meaningful testing ground.</h2>
              <p className="lead">These conditions make Goa a meaningful testing ground for a decentralised approach. A well-designed local system can have a visible and lasting impact.</p>
            </div>
            <div className="aside-note">
              <div className="aside-head">Why the logic holds</div>
              <p style={{fontSize:"14px",lineHeight:"1.7",marginBottom:"12px"}}>Goa generates significantly more per-capita waste during tourist season than its infrastructure is designed to handle. Recyclable material is routinely transported to Maharashtra and Karnataka, adding cost and exporting value.</p>
              <p style={{fontSize:"14px",lineHeight:"1.7"}}>A decentralised model built for Goa's scale keeps that value local and the system legible.</p>
            </div>
          </div>
        </section>
        <div className="divider"/>
        <section className="sec">
          <span className="label">Pilot logic</span>
          <h2 className="disp" style={{marginBottom:"var(--s4)"}}>Three reasons to start here.</h2>
          <div className="g3">
            {pilot.map(c=>(
              <div className="card" key={c.head}>
                <div className="card-icon" aria-hidden="true">{c.icon}</div>
                <h3 className="card-h">{c.head}</h3>
                <p className="body">{c.body}</p>
              </div>
            ))}
          </div>
        </section>
        <section style={{paddingBottom:"var(--s7)"}}>
          <button className="btn-s" onClick={()=>go("building")}>Explore the project</button>
        </section>
      </div>
      <Footer go={go}/>
    </div>
  );
}

function Investors({go}) {
  const support=[
    {icon:Ic.briefcase,label:"Investment interest"},
    {icon:Ic.people,   label:"Strategic partnerships"},
    {icon:Ic.cog,      label:"Operational collaboration"},
    {icon:Ic.scope,    label:"Research and implementation support"},
  ];
  const mt={name:"",email:"",org:"",interest:"",msg:""};
  const [f,setF]=useState(mt);
  const [e,setE]=useState({});
  const [sent,setSent]=useState(false);
  const chg=(k,v)=>{setF(x=>({...x,[k]:v}));setE(x=>({...x,[k]:""}));};
  const sub=()=>{
    const er={};
    if(!f.name.trim()) er.name="Please enter your name.";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er.email="Please enter a valid email address.";
    if(!f.msg.trim()) er.msg="Please include a message.";
    if(Object.keys(er).length){setE(er);return;}
    setSent(true);
  };
  return (
    <div className="pg">
      <div className="wrap">
        <div className="pg-hero">
          <span className="label">Investors & Partners</span>
          <h1 className="disp" style={{maxWidth:"var(--col)"}}>Investors & Partners.</h1>
          <p className="lead" style={{maxWidth:"var(--col)"}}>Are you an interested investor, strategic partner, researcher, or someone who wants to contribute to what comes next?</p>
          <div className="btn-row">
            <button className="btn-p" onClick={()=>go("contact")}>Contact us</button>
            <button className="btn-s" onClick={()=>go("building")}>Explore the project</button>
          </div>
        </div>
        <section className="sec">
          <div style={{maxWidth:"var(--col)"}}>
            <span className="label">Invitation</span>
            <p className="lead" style={{marginBottom:"var(--s4)"}}>We welcome conversations with people who see long-term value in building a cleaner and more intelligent waste system for Goa.</p>
          </div>
          <div className="support-g">
            {support.map(s=>(
              <div className="support-i" key={s.label}>
                <div className="s-ico" aria-hidden="true">{s.icon}</div>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>
        <div className="divider"/>
        <section className="sec" id="inv-form">
          <span className="label">Get in touch</span>
          <h2 className="disp" style={{marginBottom:"var(--s4)"}}>Send an inquiry.</h2>
          {sent?(
            <div className="f-success" style={{maxWidth:"540px"}}>
              <div className="chk">✓</div>
              <h3>Message received.</h3>
              <p>Thank you — we'll review your message and respond directly.</p>
            </div>
          ):(
            <div className="form-wrap" style={{maxWidth:"560px"}}>
              <div className="f-row">
                <div className="f-field">
                  <label htmlFor="i-name">Name</label>
                  <input id="i-name" value={f.name} className={e.name?"err":""} placeholder="Your name" onChange={x=>chg("name",x.target.value)}/>
                  {e.name&&<span className="err-msg" role="alert">{e.name}</span>}
                </div>
                <div className="f-field">
                  <label htmlFor="i-email">Email</label>
                  <input id="i-email" type="email" value={f.email} className={e.email?"err":""} placeholder="you@organisation.com" onChange={x=>chg("email",x.target.value)}/>
                  {e.email&&<span className="err-msg" role="alert">{e.email}</span>}
                </div>
              </div>
              <div className="f-field"><label htmlFor="i-org">Organisation</label><input id="i-org" value={f.org} placeholder="Company or institution (optional)" onChange={x=>chg("org",x.target.value)}/></div>
              <div className="f-field">
                <label htmlFor="i-int">Interest type</label>
                <select id="i-int" value={f.interest} onChange={x=>chg("interest",x.target.value)}>
                  <option value="">Select one</option>
                  <option>Investment interest</option>
                  <option>Strategic partnership</option>
                  <option>Operational collaboration</option>
                  <option>Research and implementation</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="f-field">
                <label htmlFor="i-msg">Message</label>
                <textarea id="i-msg" value={f.msg} className={e.msg?"err":""} placeholder="Tell us what you're exploring and how you'd like to get involved." onChange={x=>chg("msg",x.target.value)}/>
                {e.msg&&<span className="err-msg" role="alert">{e.msg}</span>}
              </div>
              <button className="btn-p" style={{alignSelf:"flex-start"}} onClick={sub}>Send inquiry</button>
            </div>
          )}
        </section>
      </div>
      <Footer go={go}/>
    </div>
  );
}

function Contact({go}) {
  const mt={name:"",email:"",org:"",type:"",msg:""};
  const [f,setF]=useState(mt);
  const [e,setE]=useState({});
  const [sent,setSent]=useState(false);
  const chg=(k,v)=>{setF(x=>({...x,[k]:v}));setE(x=>({...x,[k]:""}));};
  const sub=()=>{
    const er={};
    if(!f.name.trim()) er.name="Required.";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er.email="Please enter a valid email address.";
    if(!f.msg.trim()) er.msg="Required.";
    if(Object.keys(er).length){setE(er);return;}
    setSent(true);
  };
  return (
    <div className="pg">
      <div className="wrap">
        <div className="pg-hero-sm">
          <span className="label">Contact</span>
          <h1 className="disp">Contact.</h1>
          <p className="lead" style={{maxWidth:"var(--col)"}}>For collaboration, partnership, or investor interest, reach out directly.</p>
        </div>
        <div className="contact-g">
          <div>
            {[
              {lbl:"Company",      val:"Pollenic Waste Management\nPrivate Limited"},
              {lbl:"Location",     val:"Goa, India\nRegistered under Indian Companies Act"},
              {lbl:"General",      link:"contact@pollenicwastemanagement.com"},
              {lbl:"Priyanka Meti",link:"PriyankaMeti@pollenicwastemanagement.com"},
              {lbl:"Status",       val:"Pre-launch · Scoping partners and collaborators"},
            ].map(d=>(
              <div className="c-item" key={d.lbl}>
                <div className="c-lbl">{d.lbl}</div>
                {d.link?<div className="c-val"><a href={`mailto:${d.link}`}>{d.link}</a></div>:<div className="c-val">{d.val}</div>}
              </div>
            ))}
          </div>
          {sent?(
            <div className="f-success">
              <div className="chk">✓</div>
              <h3>Message sent.</h3>
              <p>We'll be in touch.</p>
            </div>
          ):(
            <div className="form-wrap">
              <div className="f-row">
                <div className="f-field">
                  <label htmlFor="c-name">Name</label>
                  <input id="c-name" value={f.name} className={e.name?"err":""} placeholder="Your name" onChange={x=>chg("name",x.target.value)}/>
                  {e.name&&<span className="err-msg" role="alert">{e.name}</span>}
                </div>
                <div className="f-field">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" type="email" value={f.email} className={e.email?"err":""} placeholder="you@example.com" onChange={x=>chg("email",x.target.value)}/>
                  {e.email&&<span className="err-msg" role="alert">{e.email}</span>}
                </div>
              </div>
              <div className="f-field"><label htmlFor="c-org">Organisation</label><input id="c-org" value={f.org} placeholder="Optional" onChange={x=>chg("org",x.target.value)}/></div>
              <div className="f-field">
                <label htmlFor="c-type">Reason for contact</label>
                <select id="c-type" value={f.type} onChange={x=>chg("type",x.target.value)}>
                  <option value="">Select one</option>
                  <option>General enquiry</option>
                  <option>Investment</option>
                  <option>Partnership or collaboration</option>
                  <option>Research interest</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="f-field">
                <label htmlFor="c-msg">Message</label>
                <textarea id="c-msg" value={f.msg} className={e.msg?"err":""} placeholder="What would you like to discuss?" onChange={x=>chg("msg",x.target.value)}/>
                {e.msg&&<span className="err-msg" role="alert">{e.msg}</span>}
              </div>
              <button className="btn-p" style={{alignSelf:"flex-start"}} onClick={sub}>Submit</button>
            </div>
          )}
        </div>
      </div>
      <Footer go={go}/>
    </div>
  );
}

function Privacy({go}) {
  return (
    <div className="pg">
      <div className="prose-wrap">
        <span className="label">Legal</span>
        <h1>Privacy Policy</h1>
        <p>Last updated: January 2025</p>
        <h2>1. Who we are</h2>
        <p>Pollenic Waste Management Private Limited is a company registered in Goa, India. This privacy policy explains how we handle information submitted through this website.</p>
        <h2>2. Information we collect</h2>
        <p>We collect information you provide voluntarily through our contact and inquiry forms, including your name, email address, organisation, and the content of your message. We do not collect information automatically beyond standard server logs.</p>
        <h2>3. How we use your information</h2>
        <p>We use submitted information solely to respond to your inquiry. We do not use it for marketing, sell it, or share it with third parties.</p>
        <h2>4. Data retention</h2>
        <p>We retain contact information only as long as necessary to respond to and resolve your inquiry, after which it is deleted.</p>
        <h2>5. Your rights</h2>
        <p>You have the right to request access to, correction of, or deletion of any personal information you have submitted to us. To exercise these rights, contact us at: <a href="mailto:contact@pollenicwastemanagement.com">contact@pollenicwastemanagement.com</a></p>
        <h2>6. Changes to this policy</h2>
        <p>We may update this policy from time to time. The date at the top of this page reflects when it was last revised.</p>
      </div>
      <Footer go={go}/>
    </div>
  );
}

function Terms({go}) {
  return (
    <div className="pg">
      <div className="prose-wrap">
        <span className="label">Legal</span>
        <h1>Terms of Use</h1>
        <p>Last updated: January 2025</p>
        <h2>1. Use of this website</h2>
        <p>This website is provided for informational purposes only. By accessing it, you agree not to use it in any way that violates applicable law or harms Pollenic or its interests.</p>
        <h2>2. Content</h2>
        <p>All content on this website is owned by Pollenic Waste Management Private Limited unless otherwise stated. You may not reproduce or distribute it without written permission.</p>
        <h2>3. Pre-launch status</h2>
        <p>Pollenic is a pre-launch company. Nothing on this website constitutes an offer or solicitation of any investment, and no representations are made about future performance or outcomes.</p>
        <h2>4. External links</h2>
        <p>We may link to third-party websites. We are not responsible for their content or practices.</p>
        <h2>5. Limitation of liability</h2>
        <p>To the extent permitted by law, Pollenic is not liable for any loss or damage arising from use of this website or reliance on its content.</p>
        <h2>6. Governing law</h2>
        <p>These terms are governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in Goa.</p>
        <h2>7. Contact</h2>
        <p>For any questions about these terms: <a href="mailto:contact@pollenicwastemanagement.com">contact@pollenicwastemanagement.com</a></p>
      </div>
      <Footer go={go}/>
    </div>
  );
}

const NAV=[
  {id:"home",     label:"Home"},
  {id:"about",    label:"About"},
  {id:"building", label:"What We're Building"},
  {id:"why-goa",  label:"Why Goa"},
  {id:"investors",label:"Investors & Partners"},
  {id:"contact",  label:"Contact"},
];

export default function App() {
  const [page,setPage]=useState("home");
  const [open,setOpen]=useState(false);
  const go=p=>{setPage(p);setOpen(false);window.scrollTo({top:0,behavior:"smooth"});};
  return (
    <>
      <style>{CSS}</style>
      <header>
        <div className="h-logo" onClick={()=>go("home")} role="link" tabIndex={0} onKeyDown={ev=>ev.key==="Enter"&&go("home")} aria-label="Pollenic home">
          <img src="/pollenic-logo.jpg" alt="Pollenic"/>
        </div>
        <nav className="h-nav" aria-label="Main navigation">
          {NAV.filter(n=>n.id!=="home").map(n=>(
            <button key={n.id} className={"h-link"+(page===n.id?" on":"")} onClick={()=>go(n.id)} aria-current={page===n.id?"page":undefined}>{n.label}</button>
          ))}
        </nav>
        <button className="btn-p h-cta" onClick={()=>go("contact")}>Contact us</button>
        <button className="h-burger" onClick={()=>setOpen(x=>!x)} aria-label={open?"Close menu":"Open menu"} aria-expanded={open}>{open?"✕":"☰"}</button>
      </header>
      <div className={"drawer"+(open?" open":"")} role="dialog" aria-label="Navigation menu">
        {NAV.map(n=>(
          <button key={n.id} className={"h-link"+(page===n.id?" on":"")} onClick={()=>go(n.id)}>{n.label}</button>
        ))}
        <button className="btn-p" onClick={()=>go("contact")}>Contact us</button>
      </div>
      <main>
        {page==="home"      && <Home      go={go}/>}
        {page==="about"     && <About     go={go}/>}
        {page==="building"  && <Building  go={go}/>}
        {page==="why-goa"   && <WhyGoa    go={go}/>}
        {page==="investors" && <Investors go={go}/>}
        {page==="contact"   && <Contact   go={go}/>}
        {page==="privacy"   && <Privacy   go={go}/>}
        {page==="terms"     && <Terms     go={go}/>}
      </main>
    </>
  );
}
