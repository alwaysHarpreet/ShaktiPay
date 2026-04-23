import { useState, useEffect, useRef, createContext, useContext } from "react";

// ─── THEME CONTEXT ────────────────────────────────────────────────────────────
const ThemeCtx = createContext({ dark: true });
const useTheme = () => useContext(ThemeCtx);

// Token helper — returns dark or light value
const tk = (dark, d, l) => dark ? d : l;

// ─── SPEECH ───────────────────────────────────────────────────────────────────
const LANG_CODE = { en:"en-IN", hi:"hi-IN", ta:"ta-IN", te:"te-IN", kn:"kn-IN", ml:"ml-IN" };
function speak(text, lang) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANG_CODE[lang] || "en-IN";
  u.rate = 0.82; u.pitch = 1.08; u.volume = 1;
  window.speechSynthesis.speak(u);
}

// ─── SVG ILLUSTRATIONS ────────────────────────────────────────────────────────
const Illus = {
  WomanHero: () => (
    <div style={{position:'relative',width:230,height:250,display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div style={{position:'absolute',bottom:5,left:'50%',transform:'translateX(-50%)',width:170,height:22,borderRadius:'50%',background:'radial-gradient(ellipse,rgba(124,58,237,0.45) 0%,rgba(79,70,229,0.2) 50%,transparent 80%)',filter:'blur(4px)'}}/>
      <svg style={{position:'absolute',top:14,left:22}} width="22" height="22" viewBox="0 0 22 22" fill="none">
        <path d="M11 2 L12.8 9.2 L20 11 L12.8 12.8 L11 20 L9.2 12.8 L2 11 L9.2 9.2Z" fill="#FBBF24" opacity="0.95"/>
      </svg>
      <svg style={{position:'absolute',top:44,right:20}} width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 1 L10.4 7.6 L17 9 L10.4 10.4 L9 17 L7.6 10.4 L1 9 L7.6 7.6Z" fill="#34D399" opacity="0.9"/>
      </svg>
      <svg style={{position:'absolute',top:80,left:14}} width="15" height="15" viewBox="0 0 15 15" fill="none">
        <path d="M7.5 1 L8.7 6.3 L14 7.5 L8.7 8.7 L7.5 14 L6.3 8.7 L1 7.5 L6.3 6.3Z" fill="#F472B6" opacity="0.85"/>
      </svg>
      <div style={{position:'relative',width:200,height:220,borderRadius:'50% 50% 46% 46% / 44% 44% 56% 56%',overflow:'hidden',background:'transparent',boxShadow:'none',transform:'translateY(12px)'}}>
        <img
          src="/Frontdesign.png"
          alt="Woman greeting with folded hands"
          style={{width:'100%',height:'100%',objectFit:'contain',objectPosition:'50% 79%',transform:'scale(1.26)',transformOrigin:'50% 79%',display:'block',mixBlendMode:'screen',filter:'brightness(1.08) contrast(1.08) saturate(1.04)'}}
        />
      </div>
    </div>
  ),
  SendIcon: () => (
    <svg viewBox="0 0 48 48" width="28" height="28" fill="none">
      <circle cx="24" cy="24" r="20" fill="rgba(192,132,252,0.15)"/>
      <path d="M14 24 L34 24 M28 18 L34 24 L28 30" stroke="#C084FC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="16" cy="18" r="4" stroke="#C084FC" strokeWidth="1.5" fill="none"/>
    </svg>
  ),
  ReceiveIcon: () => (
    <svg viewBox="0 0 48 48" width="28" height="28" fill="none">
      <circle cx="24" cy="24" r="20" fill="rgba(52,211,153,0.15)"/>
      <path d="M24 14 L24 32 M18 26 L24 32 L30 26" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M16 36 L32 36" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
  ScanIcon: () => (
    <svg viewBox="0 0 48 48" width="28" height="28" fill="none">
      <circle cx="24" cy="24" r="20" fill="rgba(96,165,250,0.15)"/>
      <rect x="13" y="13" width="9" height="9" rx="2" stroke="#60A5FA" strokeWidth="1.8" fill="none"/>
      <rect x="26" y="13" width="9" height="9" rx="2" stroke="#60A5FA" strokeWidth="1.8" fill="none"/>
      <rect x="13" y="26" width="9" height="9" rx="2" stroke="#60A5FA" strokeWidth="1.8" fill="none"/>
      <rect x="15" y="15" width="5" height="5" rx="1" fill="#60A5FA" opacity="0.5"/>
      <rect x="28" y="15" width="5" height="5" rx="1" fill="#60A5FA" opacity="0.5"/>
      <rect x="15" y="28" width="5" height="5" rx="1" fill="#60A5FA" opacity="0.5"/>
      <path d="M28 28 L28 35 M28 28 L35 28 M31 31 L35 35" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  BalanceIcon: () => (
    <svg viewBox="0 0 48 48" width="28" height="28" fill="none">
      <circle cx="24" cy="24" r="20" fill="rgba(251,191,36,0.15)"/>
      <rect x="12" y="16" width="24" height="16" rx="4" stroke="#FBBF24" strokeWidth="1.8" fill="none"/>
      <path d="M12 22 L36 22" stroke="#FBBF24" strokeWidth="1.8"/>
      <rect x="16" y="26" width="6" height="3" rx="1.5" fill="#FBBF24" opacity="0.6"/>
    </svg>
  ),
  BillIcon: () => (
    <svg viewBox="0 0 48 48" width="28" height="28" fill="none">
      <circle cx="24" cy="24" r="20" fill="rgba(244,114,182,0.15)"/>
      <path d="M17 12 L31 12 L31 36 L24 33 L17 36Z" stroke="#F472B6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M20 19 L28 19 M20 23 L28 23 M20 27 L25 27" stroke="#F472B6" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  RechargeIcon: () => (
    <svg viewBox="0 0 48 48" width="28" height="28" fill="none">
      <circle cx="24" cy="24" r="20" fill="rgba(167,139,250,0.15)"/>
      <rect x="17" y="10" width="14" height="22" rx="3" stroke="#A78BFA" strokeWidth="1.8" fill="none"/>
      <path d="M21 36 L27 36" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M22 20 L20 24 L24 24 L22 30" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  SafetyIcon: () => (
    <svg viewBox="0 0 48 48" width="28" height="28" fill="none">
      <circle cx="24" cy="24" r="20" fill="rgba(251,146,60,0.15)"/>
      <path d="M24 12 L34 16 L34 24 C34 30 29 35 24 37 C19 35 14 30 14 24 L14 16Z" stroke="#FB923C" strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
      <path d="M19 24 L22 27 L29 20" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  LockIllus: () => (
    <svg viewBox="0 0 80 80" width="80" height="80" fill="none">
      <circle cx="40" cy="40" r="36" fill="rgba(192,132,252,0.08)" stroke="rgba(192,132,252,0.2)" strokeWidth="1.5"/>
      <rect x="24" y="38" width="32" height="24" rx="6" fill="url(#lockG)" opacity="0.9"/>
      <path d="M30 38 L30 30 C30 22 50 22 50 30 L50 38" stroke="#C084FC" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <circle cx="40" cy="49" r="4" fill="white" opacity="0.8"/>
      <rect x="38.5" y="49" width="3" height="6" rx="1.5" fill="white" opacity="0.8"/>
      <defs><linearGradient id="lockG" x1="24" y1="38" x2="56" y2="62" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#7C3AED"/><stop offset="100%" stopColor="#4338CA"/></linearGradient></defs>
    </svg>
  ),
  SignInIllus: () => (
    <svg viewBox="0 0 160 120" width="140" height="105" fill="none">
      <rect x="50" y="10" width="60" height="100" rx="12" fill="rgba(124,58,237,0.06)" stroke="rgba(192,132,252,0.3)" strokeWidth="1.5"/>
      <rect x="55" y="20" width="50" height="70" rx="6" fill="rgba(192,132,252,0.08)"/>
      <circle cx="80" cy="42" r="10" fill="rgba(192,132,252,0.2)" stroke="rgba(192,132,252,0.5)" strokeWidth="1"/>
      <path d="M74 42 L78 46 L86 38" stroke="#C084FC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <rect x="62" y="58" width="36" height="5" rx="2.5" fill="rgba(192,132,252,0.3)"/>
      <rect x="67" y="68" width="26" height="5" rx="2.5" fill="rgba(52,211,153,0.4)"/>
      <rect x="72" y="102" width="16" height="4" rx="2" fill="rgba(255,255,255,0.15)"/>
      <path d="M20 30 L22 24 L24 30 L30 32 L24 34 L22 40 L20 34 L14 32Z" fill="#FBBF24" opacity="0.6"/>
      <path d="M130 20 L132 15 L134 20 L139 22 L134 24 L132 29 L130 24 L125 22Z" fill="#34D399" opacity="0.5"/>
    </svg>
  ),
  CheckCircle: () => (
    <svg viewBox="0 0 48 48" width="52" height="52" fill="none">
      <circle cx="24" cy="24" r="22" fill="url(#checkG)"/>
      <path d="M13 24 L21 32 L35 16" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      <defs><linearGradient id="checkG" x1="2" y1="2" x2="46" y2="46" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#34D399"/><stop offset="100%" stopColor="#059669"/></linearGradient></defs>
    </svg>
  ),
  VoiceWave: () => (
    <svg viewBox="0 0 36 28" width="34" height="26" fill="none">
      <rect x="0" y="10" width="4" height="8" rx="2" fill="white" opacity="0.5"/>
      <rect x="6" y="6" width="4" height="16" rx="2" fill="white" opacity="0.7"/>
      <rect x="12" y="2" width="4" height="24" rx="2" fill="white"/>
      <rect x="18" y="5" width="4" height="18" rx="2" fill="white" opacity="0.9"/>
      <rect x="24" y="8" width="4" height="12" rx="2" fill="white" opacity="0.6"/>
      <rect x="30" y="11" width="4" height="6" rx="2" fill="white" opacity="0.4"/>
    </svg>
  ),
  QRFrame: () => (
    <svg viewBox="0 0 140 140" width="140" height="140" fill="none">
      <rect x="10" y="10" width="50" height="50" rx="8" stroke="rgba(192,132,252,0.4)" strokeWidth="2" fill="none"/>
      <rect x="80" y="10" width="50" height="50" rx="8" stroke="rgba(192,132,252,0.4)" strokeWidth="2" fill="none"/>
      <rect x="10" y="80" width="50" height="50" rx="8" stroke="rgba(192,132,252,0.4)" strokeWidth="2" fill="none"/>
      <rect x="18" y="18" width="34" height="34" rx="4" fill="rgba(192,132,252,0.12)"/>
      <rect x="88" y="18" width="34" height="34" rx="4" fill="rgba(192,132,252,0.12)"/>
      <rect x="18" y="88" width="34" height="34" rx="4" fill="rgba(192,132,252,0.12)"/>
      <rect x="26" y="26" width="18" height="18" rx="3" fill="#C084FC" opacity="0.5"/>
      <rect x="96" y="26" width="18" height="18" rx="3" fill="#C084FC" opacity="0.5"/>
      <rect x="26" y="96" width="18" height="18" rx="3" fill="#C084FC" opacity="0.5"/>
      {[88,96,104,112].map(x=>[80,88,96,104,112].map(y=>(x+y)%24===0?<rect key={`${x}${y}`} x={x} y={y} width="4" height="4" rx="1" fill="#C084FC" opacity="0.4"/>:null))}
    </svg>
  ),
  GoogleIcon: () => (
    <svg viewBox="0 0 24 24" width="20" height="20">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  ),
  EyeIcon: ({open=true,th}) => {
    const c = th?.iconColor || "#9CA3AF";
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round">
        {open?<><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>:<><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>}
      </svg>
    );
  },
  BackspaceIcon: ({th}) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke={th?.iconColor||"#9CA3AF"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></svg>,
  ChevronRight: () => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>,
  ChevronLeft: () => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>,
  HomeIcon: () => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  RepeatIcon: () => <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>,
  UserIcon: () => <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  GlobeIcon: () => <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  InfoIcon: () => <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  RupeeIcon: () => <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 3h12M6 8h12M6 13l8 8M6 8a4 4 0 0 0 0 5h3l7-5"/></svg>,
  LockSmIcon: () => <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  SendSmIcon: () => <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  CopyIcon: () => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>,
  CheckSmIcon: () => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>,
  StarIcon: () => <svg viewBox="0 0 24 24" width="12" height="12" fill="#FBBF24" stroke="#FBBF24" strokeWidth="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  SunIcon: () => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  MoonIcon: () => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>,
};

const MOD_ICONS = { send:<Illus.SendIcon/>, receive:<Illus.ReceiveIcon/>, scan:<Illus.ScanIcon/>, balance:<Illus.BalanceIcon/>, bill:<Illus.BillIcon/>, recharge:<Illus.RechargeIcon/>, safety:<Illus.SafetyIcon/> };

// ─── THEME TOKENS ─────────────────────────────────────────────────────────────
function makeTheme(dark) {
  return {
    dark,
    bg:          dark ? '#080612'                : '#F5F3FF',
    bgSub:       dark ? '#0F0A1E'               : '#EDE9FE',
    bgCard:      dark ? 'rgba(255,255,255,0.04)': '#FFFFFF',
    bgCardHov:   dark ? 'rgba(192,132,252,0.07)': 'rgba(124,58,237,0.06)',
    bgInput:     dark ? 'rgba(255,255,255,0.05)': 'rgba(124,58,237,0.04)',
    bgInputFoc:  dark ? 'rgba(192,132,252,0.06)': 'rgba(124,58,237,0.08)',
    bgHeader:    dark ? 'linear-gradient(135deg,#0F0620,#130828)' : 'linear-gradient(135deg,#F5F3FF,#EDE9FE)',
    bgLang:      dark ? 'linear-gradient(160deg,#0A0618,#130828 50%,#080F1C)' : 'linear-gradient(160deg,#F5F3FF,#EDE9FE 50%,#E0E7FF)',
    bgAuth:      dark ? 'linear-gradient(170deg,#0A0618,#110626 60%,#080F1C)' : 'linear-gradient(170deg,#F5F3FF,#EDE9FE 60%,#E0E7FF)',
    bgPin:       dark ? 'linear-gradient(160deg,#0A0618,#110626 60%,#080F1C)' : 'linear-gradient(160deg,#F5F3FF,#EDE9FE 60%,#E0E7FF)',
    bgVoice:     dark ? 'rgba(192,132,252,0.07)' : 'rgba(124,58,237,0.06)',
    bgKeypad:    dark ? 'rgba(255,255,255,0.05)' : '#FFFFFF',
    bgKeypadDel: dark ? 'rgba(255,255,255,0.04)' : '#F3F0FF',
    bgStep:      dark ? 'rgba(255,255,255,0.06)' : 'rgba(124,58,237,0.08)',
    bgWhyOpen:   dark ? 'rgba(52,211,153,0.04)'  : 'rgba(5,150,105,0.04)',
    bgConfirm:   dark ? 'rgba(192,132,252,0.12)' : 'rgba(124,58,237,0.08)',
    border:      dark ? 'rgba(255,255,255,0.08)'  : 'rgba(124,58,237,0.15)',
    borderInput: dark ? 'rgba(255,255,255,0.09)'  : 'rgba(124,58,237,0.2)',
    borderVoice: dark ? 'rgba(192,132,252,0.2)'   : 'rgba(124,58,237,0.2)',
    borderWhy:   dark ? 'rgba(52,211,153,0.2)'    : 'rgba(5,150,105,0.2)',
    borderStep:  dark ? 'rgba(255,255,255,0.07)'  : 'rgba(124,58,237,0.12)',
    borderKeypad:dark ? 'rgba(255,255,255,0.08)'  : 'rgba(124,58,237,0.12)',
    borderCard:  dark ? 'rgba(255,255,255,0.08)'  : 'rgba(124,58,237,0.12)',
    borderConfirm:dark? 'rgba(255,255,255,0.04)'  : 'rgba(124,58,237,0.1)',
    text1:       dark ? '#E2D9F3' : '#1E1B4B',
    text2:       dark ? '#C4B5FD' : '#4C1D95',
    text3:       dark ? '#9CA3AF' : '#6B7280',
    text4:       dark ? '#6B7280' : '#9CA3AF',
    text5:       dark ? '#4B5563' : '#A0A0BC',
    voiceLabel:  dark ? '#A78BFA' : '#7C3AED',
    voiceText:   dark ? '#C4B5FD' : '#4C1D95',
    stepPending: dark ? '#4B5563' : '#C4B5FD',
    tipBg:       dark ? 'rgba(251,191,36,0.07)'  : 'rgba(251,191,36,0.1)',
    tipBorder:   dark ? 'rgba(251,191,36,0.2)'   : 'rgba(251,191,36,0.3)',
    tipColor:    dark ? '#FCD34D' : '#92400E',
    divider:     dark ? 'rgba(255,255,255,0.06)'  : 'rgba(124,58,237,0.1)',
    headingColor:dark ? '#E2D9F3' : '#1E1B4B',
    subColor:    dark ? '#4B5563' : '#7C3AED',
    iconColor:   dark ? '#9CA3AF' : '#7C3AED',
    orColor:     dark ? '#374151' : '#9CA3AF',
    radial1:     dark ? 'radial-gradient(circle,rgba(124,58,237,0.12),transparent)' : 'radial-gradient(circle,rgba(124,58,237,0.08),transparent)',
    radial2:     dark ? 'radial-gradient(circle,rgba(52,211,153,0.07),transparent)'  : 'radial-gradient(circle,rgba(52,211,153,0.06),transparent)',
    successDiv:  dark ? 'rgba(255,255,255,0.08)' : 'rgba(124,58,237,0.15)',
    scanBg:      dark ? '#050308' : '#F0EBFF',
    btnOutBorder:dark ? 'rgba(192,132,252,0.35)' : 'rgba(124,58,237,0.4)',
    confirmHeaderBg: dark ? 'rgba(192,132,252,0.12)' : 'rgba(124,58,237,0.08)',
  };
}

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const COMMON_MOD_COLORS = { send:"#C084FC", receive:"#34D399", scan:"#60A5FA", balance:"#FBBF24", bill:"#F472B6", recharge:"#A78BFA", safety:"#FB923C" };

const T = {
  en: {
    appName:"Shakti Pay", tagline:"Your Voice. Your Power. Your Money.", chooseLanguage:"Choose Your Language",
    signIn:"Sign In", signUp:"Create Account", orWith:"or continue with",
    nameLabel:"Your Name", phoneLabel:"Phone Number", passwordLabel:"Password", confirmPwLabel:"Confirm Password",
    forgotPw:"Forgot password?", haveAccount:"Already have an account?", noAccount:"New here?",
    signInBtn:"Sign In", signUpBtn:"Get Started",
    pinTitle:"Welcome back", pinSubtitle:"Enter your PIN to continue",
    greeting:"Namaste", learnToday:"What would you like to learn today?",
    back:"Back", next:"Next Step", confirm:"Confirm", cancel:"Cancel",
    repeat:"Listen Again", voiceGuide:"Voice Guide",
    success:"Well Done!", successMsg:"Lesson completed!",
    tryAgain:"Practice Again", goHome:"Back to Home",
    switchLang:"Language", menuLabel:"Learning Menu",
    stepLabel:"Step", ofLabel:"of", whyLearn:"Why learn this?", tipLabel:"Smart Tip",
    nextLesson:"Next", darkMode:"Dark", lightMode:"Light",
    modules:{ send:{name:"Send Money",desc:"Transfer money safely to anyone"}, receive:{name:"Receive Money",desc:"Get money from others easily"}, scan:{name:"Scan & Pay",desc:"Pay at shops with QR code"}, balance:{name:"Check Balance",desc:"View your account balance securely"}, bill:{name:"Pay Bills",desc:"Pay electricity, water & gas online"}, recharge:{name:"Recharge",desc:"Top up your mobile number"}, safety:{name:"Stay Safe",desc:"Protect yourself from fraud"} },
    voice:{ welcome:"Namaste! Welcome to Shakti Pay. Tap any topic to start learning. You are doing great!", send:"You chose Send Money. I will guide you step by step.", receive:"You chose Receive Money. Learn how others can send you money.", scan:"You chose Scan and Pay. Learn to pay at shops by scanning QR codes.", balance:"You chose Check Balance. Learn to view your balance safely.", bill:"You chose Pay Bills. Pay your bills from home without standing in queues.", recharge:"You chose Recharge. Learn to top up your mobile in a few taps.", safety:"You chose Stay Safe. These rules will protect your money from fraud.",
      sendStep1:"Step 1. Enter the mobile number or UPI ID of the person.", sendStep2:"Step 2. Enter the amount. Double-check before proceeding.", sendStep3:"Step 3. Enter your secret UPI PIN. Never tell it to anyone.", sendStep4:"Step 4. Check all details carefully before confirming.", sendSuccess:"Wonderful! You completed the Send Money lesson!",
      receiveStep1:"This is your personal QR code. Show it to receive money.", receiveStep2:"You can also share your UPI ID like a phone number.", receiveStep3:"Enter amount and tap Send Request to ask for money.",
      balanceStep1:"Enter your UPI PIN to securely check your balance.", balanceStep2:"Your balance is shown. Keep this private.",
      scanStep1:"Point your camera at the shop QR code steadily.", scanStep2:"The shop name will appear. Check it is correct before paying.", scanStep3:"Enter amount and UPI PIN to complete payment.",
      billStep1:"Choose the type of bill you want to pay.", billStep2:"Enter the Consumer Number from your bill carefully.", billStep3:"Bill amount will appear automatically. Verify it.", billStep4:"Review all details and tap Pay Bill.",
      rechargeStep1:"Enter the mobile number to recharge.", rechargeStep2:"Select your mobile network operator.", rechargeStep3:"Choose a recharge plan that fits your budget.",
      safetyWelcome:"These safety rules protect you from fraud. Listen carefully." },
    send:{steps:["Recipient","Amount","PIN","Confirm"],why:"Digital money transfer is faster and safer than handing cash, and leaves a record.",tip:"Always confirm the recipient name shown on screen before sending.",p1:"Mobile number or UPI ID",p2:"Enter amount (₹)",p3:"Enter your secret UPI PIN",toLabel:"Sending To",amtLabel:"Amount",name:"Priya Sharma"},
    receive:{steps:["Your QR","UPI ID","Request"],why:"Anyone can send money to your phone number. No need to carry cash.",tip:"Your QR code is safe to share. It cannot be misused to take money from you.",upiLabel:"Your UPI ID",qrHint:"Show this QR to receive money",reqTitle:"Request an amount",reqBtn:"Send Request",copied:"Copied!"},
    scan:{steps:["Scan QR","Verify Shop","Pay"],why:"Scan and Pay is quick and hygienic. No need to handle cash.",tip:"Always check the merchant name before entering your PIN.",hint:"Align QR code in the frame",scanning:"Looking for QR code...",scanned:"QR Detected",merchant:"Shop Name"},
    balance:{steps:["Enter PIN","View Balance"],why:"Checking balance regularly helps you track money and spot errors early.",tip:"Check your balance in private. Don't show your screen to strangers.",btn:"Check My Balance",label:"Available Balance",updated:"Updated just now"},
    bill:{steps:["Choose Bill","Consumer No.","Amount","Pay"],why:"Online bill payment saves time and leaves a record. Never miss a due date.",tip:"Save your consumer number in your phone notes for next time.",selectTitle:"Choose Bill Type",electricity:"Electricity",water:"Water",mobile:"Postpaid",internet:"Internet",consumerLabel:"Consumer Number",amtLabel:"Bill Amount",payBtn:"Pay Bill Now"},
    recharge:{steps:["Mobile No.","Network","Plan"],why:"Online recharge is cheaper and can be done from home anytime.",tip:"Compare plans carefully. Higher plans often give much better value.",numLabel:"Mobile number",opLabel:"Select network",planLabel:"Choose a plan",validity:"Validity",data:"Data",btn:"Recharge Now"},
    safety:{steps:["PIN","Verify","Fraud Links","Fake Calls","Strong PIN","Lock Phone"],why:"Fraudsters target women new to digital payments. These rules protect you and your family.",tip:"If anyone asks for your PIN or OTP, hang up and call your bank's official number.",tips:[
      {title:"Never Share Your PIN",desc:"Your UPI PIN is the key to your bank. Never share it with anyone — not husband, children, relatives, or bank staff. A real bank will never ask for your PIN."},
      {title:"Always Verify Before Sending",desc:"Before sending, the recipient's name appears on screen. Read it carefully. If the name looks wrong, stop immediately."},
      {title:"Ignore Suspicious Links",desc:"Do not tap payment links received on WhatsApp or SMS from unknown numbers. Real payments do not need you to click links."},
      {title:"Beware of Fake Calls",desc:"Fraudsters pretend to be bank officers and ask for OTP or PIN. Real banks never ask this. Hang up such calls immediately."},
      {title:"Use a Strong PIN",desc:"Do not use your birthday or phone number as your UPI PIN. Choose a random 6-digit number only you know."},
      {title:"Lock Your Phone",desc:"Always lock your phone when not in use. Use fingerprint or a strong screen lock to prevent misuse."},
    ]},
  },
  hi: {
    appName:"शक्ति पे", tagline:"आपकी आवाज़। आपकी शक्ति। आपके पैसे।", chooseLanguage:"अपनी भाषा चुनें",
    signIn:"साइन इन", signUp:"खाता बनाएं", orWith:"या जारी रखें",
    nameLabel:"आपका नाम", phoneLabel:"फोन नंबर", passwordLabel:"पासवर्ड", confirmPwLabel:"पासवर्ड दोहराएं",
    forgotPw:"पासवर्ड भूल गईं?", haveAccount:"पहले से खाता है?", noAccount:"नई हैं?",
    signInBtn:"साइन इन", signUpBtn:"शुरू करें",
    pinTitle:"वापसी पर स्वागत", pinSubtitle:"जारी रखने के लिए PIN डालें",
    greeting:"नमस्ते", learnToday:"आज आप क्या सीखना चाहेंगी?",
    back:"वापस", next:"अगला", confirm:"पुष्टि करें", cancel:"रद्द करें",
    repeat:"फिर सुनें", voiceGuide:"आवाज़ गाइड",
    success:"शाबाश!", successMsg:"पाठ पूरा हुआ!", tryAgain:"फिर अभ्यास करें", goHome:"होम पर जाएं",
    switchLang:"भाषा", menuLabel:"सीखने का मेन्यू", stepLabel:"कदम", ofLabel:"में से",
    whyLearn:"यह क्यों सीखें?", tipLabel:"स्मार्ट टिप", nextLesson:"अगला", darkMode:"डार्क", lightMode:"लाइट",
    modules:{ send:{name:"पैसे भेजें",desc:"किसी को भी सुरक्षित रूप से पैसे भेजें"}, receive:{name:"पैसे पाएं",desc:"दूसरों से पैसे प्राप्त करें"}, scan:{name:"स्कैन & पे",desc:"QR कोड स्कैन करके भुगतान करें"}, balance:{name:"बैलेंस देखें",desc:"अपना बैलेंस सुरक्षित रूप से देखें"}, bill:{name:"बिल भरें",desc:"बिजली, पानी के बिल ऑनलाइन भरें"}, recharge:{name:"रिचार्ज",desc:"मोबाइल आसानी से रिचार्ज करें"}, safety:{name:"सुरक्षित रहें",desc:"धोखाधड़ी से खुद को बचाएं"} },
    voice:{ welcome:"नमस्ते! शक्ति पे में स्वागत है। नीचे कोई विषय चुनें।", send:"पैसे भेजें चुना। कदम दर कदम सिखाऊंगी।", receive:"पैसे पाएं चुना। QR कोड से पैसे पाना सीखें।", scan:"स्कैन और पे चुना। QR स्कैन करके भुगतान सीखें।", balance:"बैलेंस देखें चुना। सुरक्षित बैलेंस देखना सीखें।", bill:"बिल भरें चुना। घर बैठे बिल भरना सीखें।", recharge:"रिचार्ज चुना। मोबाइल रिचार्ज करना सीखें।", safety:"सुरक्षित रहें चुना। ये नियम आपकी रक्षा करेंगे।",
      sendStep1:"कदम 1. मोबाइल नंबर या UPI ID डालें।", sendStep2:"कदम 2. राशि डालें। दोबारा जांचें।", sendStep3:"कदम 3. गुप्त UPI PIN डालें। किसी को न बताएं।", sendStep4:"कदम 4. सभी जानकारी जांचें। तभी पुष्टि करें।", sendSuccess:"शाबाश! पैसे भेजने का पाठ पूरा किया!",
      receiveStep1:"यह आपका QR कोड है। दिखाएं।", receiveStep2:"UPI ID भी सीधे शेयर कर सकती हैं।", receiveStep3:"राशि डालें और अनुरोध भेजें।",
      balanceStep1:"PIN डालें।", balanceStep2:"बैलेंस निजी रखें।",
      scanStep1:"QR कोड की तरफ कैमरा रखें।", scanStep2:"दुकान का नाम जांचें।", scanStep3:"राशि और PIN डालें।",
      billStep1:"बिल का प्रकार चुनें।", billStep2:"उपभोक्ता नंबर डालें।", billStep3:"राशि जांचें।", billStep4:"सब जांचकर भरें।",
      rechargeStep1:"मोबाइल नंबर डालें।", rechargeStep2:"नेटवर्क चुनें।", rechargeStep3:"प्लान चुनें।",
      safetyWelcome:"ये सुरक्षा नियम ध्यान से सुनें।" },
    send:{steps:["प्राप्तकर्ता","राशि","PIN","पुष्टि"],why:"डिजिटल भुगतान नकद से सुरक्षित है।",tip:"भेजने से पहले नाम जांचें।",p1:"मोबाइल नंबर या UPI ID",p2:"राशि डालें (₹)",p3:"UPI PIN डालें",toLabel:"भेज रहे हैं",amtLabel:"राशि",name:"प्रिया शर्मा"},
    receive:{steps:["QR कोड","UPI ID","मांगें"],why:"नकद की जरूरत नहीं।",tip:"QR शेयर करना सुरक्षित है।",upiLabel:"आपका UPI ID",qrHint:"पैसे पाने के लिए QR दिखाएं",reqTitle:"राशि मांगें",reqBtn:"अनुरोध भेजें",copied:"कॉपी हुआ!"},
    scan:{steps:["QR स्कैन","दुकान जांचें","भुगतान"],why:"नकद लेकर चलने की जरूरत नहीं।",tip:"PIN से पहले दुकान का नाम जांचें।",hint:"QR फ्रेम में लाएं",scanning:"QR ढूंढ रहे हैं...",scanned:"QR मिला",merchant:"दुकान"},
    balance:{steps:["PIN डालें","बैलेंस देखें"],why:"बैलेंस नियमित जांचें।",tip:"बैलेंस अकेले देखें।",btn:"बैलेंस देखें",label:"उपलब्ध बैलेंस",updated:"अभी अपडेट हुआ"},
    bill:{steps:["बिल चुनें","उपभोक्ता नं.","राशि","भरें"],why:"ऑनलाइन बिल से कतार से मुक्ति।",tip:"नंबर नोट्स में सेव करें।",selectTitle:"बिल प्रकार",electricity:"बिजली",water:"पानी",mobile:"पोस्टपेड",internet:"इंटरनेट",consumerLabel:"उपभोक्ता नंबर",amtLabel:"बिल राशि",payBtn:"बिल भरें"},
    recharge:{steps:["मोबाइल नं.","नेटवर्क","प्लान"],why:"ऑनलाइन रिचार्ज सस्ता होता है।",tip:"प्लान ध्यान से चुनें।",numLabel:"मोबाइल नंबर",opLabel:"नेटवर्क चुनें",planLabel:"प्लान चुनें",validity:"वैधता",data:"डेटा",btn:"रिचार्ज करें"},
    safety:{steps:["PIN","जांचें","लिंक","कॉल","PIN","लॉक"],why:"धोखेबाज नई उपयोगकर्ताओं को निशाना बनाते हैं।",tip:"PIN मांगे तो तुरंत फोन काटें।",tips:[
      {title:"PIN कभी न बताएं",desc:"UPI PIN बैंक की चाबी है। किसी को न बताएं।"},
      {title:"भेजने से पहले जांचें",desc:"स्क्रीन पर नाम ध्यान से पढ़ें।"},
      {title:"संदिग्ध लिंक अनदेखा करें",desc:"अनजान लिंक पर टैप न करें।"},
      {title:"नकली कॉल से बचें",desc:"बैंक कभी PIN नहीं मांगता।"},
      {title:"मजबूत PIN रखें",desc:"जन्मतिथि को PIN मत रखें।"},
      {title:"फोन लॉक रखें",desc:"फोन हमेशा लॉक करके रखें।"},
    ]},
  },
  ta: {
    appName:"சக்தி பே", tagline:"உங்கள் குரல். உங்கள் சக்தி. உங்கள் பணம்.", chooseLanguage:"உங்கள் மொழி தேர்வு செய்யுங்கள்",
    signIn:"உள்நுழைக", signUp:"கணக்கு உருவாக்கு", orWith:"அல்லது தொடரவும்",
    nameLabel:"உங்கள் பெயர்", phoneLabel:"போன் நம்பர்", passwordLabel:"கடவுச்சொல்", confirmPwLabel:"கடவுச்சொல் உறுதி",
    forgotPw:"கடவுச்சொல் மறந்தீர்களா?", haveAccount:"கணக்கு உள்ளதா?", noAccount:"புதியவரா?",
    signInBtn:"உள்நுழைக", signUpBtn:"தொடங்குவோம்",
    pinTitle:"மீண்டும் வரவேற்கிறோம்", pinSubtitle:"தொடர PIN உள்ளிடுங்கள்",
    greeting:"வணக்கம்", learnToday:"இன்று என்ன கற்றுக்கொள்ள விரும்புகிறீர்கள்?",
    back:"திரும்பு", next:"அடுத்து", confirm:"உறுதி", cancel:"ரத்து",
    repeat:"மீண்டும் கேளுங்கள்", voiceGuide:"குரல் வழிகாட்டி",
    success:"சாபாஷ்!", successMsg:"பாடம் முடிந்தது!", tryAgain:"மீண்டும் பயிற்சி", goHome:"முகப்பிற்கு திரும்பு",
    switchLang:"மொழி", menuLabel:"கற்றல் மெனு", stepLabel:"படி", ofLabel:"இல்",
    whyLearn:"இதை ஏன் கற்றுக்கொள்வது?", tipLabel:"சிறந்த குறிப்பு", nextLesson:"அடுத்து", darkMode:"இருள்", lightMode:"ஒளி",
    modules:{ send:{name:"பணம் அனுப்பு",desc:"யாருக்கும் பணம் அனுப்பு"}, receive:{name:"பணம் பெறு",desc:"மற்றவர்களிடம் பணம் பெறு"}, scan:{name:"ஸ்கேன் & பே",desc:"QR கோட் ஸ்கேன் செய்து கட்டணம்"}, balance:{name:"இருப்பு பார்",desc:"உங்கள் இருப்பை பாருங்கள்"}, bill:{name:"பில் கட்டு",desc:"மின்சாரம், தண்ணீர் பில் கட்டு"}, recharge:{name:"ரீசார்ஜ்",desc:"மொபைல் ரீசார்ஜ் செய்"}, safety:{name:"பாதுகாப்பாக இரு",desc:"மோசடியிலிருந்து காத்துக்கொள்"} },
    voice:{ welcome:"வணக்கம்! சக்தி பேவிற்கு வரவேற்கிறோம். ஒரு தலைப்பை தேர்வு செய்யுங்கள்.", send:"பணம் அனுப்பு தேர்ந்தெடுத்தீர்கள். படிப்படியாக சொல்கிறேன்.", receive:"பணம் பெறு தேர்ந்தெடுத்தீர்கள்.", scan:"ஸ்கேன் & பே தேர்ந்தெடுத்தீர்கள்.", balance:"இருப்பு பார் தேர்ந்தெடுத்தீர்கள்.", bill:"பில் கட்டு தேர்ந்தெடுத்தீர்கள்.", recharge:"ரீசார்ஜ் தேர்ந்தெடுத்தீர்கள்.", safety:"பாதுகாப்பாக இரு தேர்ந்தெடுத்தீர்கள்.",
      sendStep1:"படி 1. மொபைல் எண் அல்லது UPI ID உள்ளிடுங்கள்.", sendStep2:"படி 2. தொகையை இரண்டு முறை சரிபாருங்கள்.", sendStep3:"படி 3. UPI PIN உள்ளிடுங்கள். யாரிடமும் சொல்லாதீர்கள்.", sendStep4:"படி 4. அனைத்தையும் சரிபாருங்கள்.", sendSuccess:"அருமை! பாடத்தை முடித்தீர்கள்!",
      receiveStep1:"உங்கள் QR கோட் காட்டுங்கள்.", receiveStep2:"UPI ID ஐயும் பகிரலாம்.", receiveStep3:"தொகை உள்ளிட்டு கோரிக்கை அனுப்புங்கள்.",
      balanceStep1:"UPI PIN உள்ளிடுங்கள்.", balanceStep2:"இருப்பை தனிப்பட்டதாக வையுங்கள்.",
      scanStep1:"QR கோட்டை நோக்கி கேமராவை பிடியுங்கள்.", scanStep2:"கடையின் பெயரை சரிபாருங்கள்.", scanStep3:"தொகை மற்றும் PIN உள்ளிடுங்கள்.",
      billStep1:"பில் வகையை தேர்வு செய்யுங்கள்.", billStep2:"நுகர்வோர் எண்ணை உள்ளிடுங்கள்.", billStep3:"தொகை சரிபாருங்கள்.", billStep4:"சரிபார்த்து கட்டுங்கள்.",
      rechargeStep1:"மொபைல் எண்ணை உள்ளிடுங்கள்.", rechargeStep2:"நெட்வொர்க்கை தேர்வு செய்யுங்கள்.", rechargeStep3:"திட்டத்தை தேர்வு செய்யுங்கள்.",
      safetyWelcome:"இந்த பாதுகாப்பு விதிகளை கவனமாக கேளுங்கள்." },
    send:{steps:["பெறுநர்","தொகை","PIN","உறுதி"],why:"டிஜிட்டல் பணம் அனுப்புவது பாதுகாப்பானது.",tip:"அனுப்புவதற்கு முன் பெயரை படியுங்கள்.",p1:"மொபைல் எண் அல்லது UPI ID",p2:"தொகை (₹)",p3:"UPI PIN",toLabel:"அனுப்புகிறோம்",amtLabel:"தொகை",name:"பிரியா சர்மா"},
    receive:{steps:["QR கோட்","UPI ID","கோரு"],why:"போன் நம்பரில் பணம் பெறலாம்.",tip:"QR பகிர்வது பாதுகாப்பானது.",upiLabel:"உங்கள் UPI ID",qrHint:"பணம் பெற QR காட்டுங்கள்",reqTitle:"தொகை கோரு",reqBtn:"கோரிக்கை அனுப்பு",copied:"நகல் எடுக்கப்பட்டது!"},
    scan:{steps:["QR ஸ்கேன்","கடை சரிபார்","கட்டணம்"],why:"கடையில் பணம் எடுத்துச் செல்ல வேண்டாம்.",tip:"PIN முன் கடையின் பெயரை சரிபாருங்கள்.",hint:"QR கோட்டை ஃப்ரேமில் கொண்டு வாருங்கள்",scanning:"QR தேடுகிறோம்...",scanned:"QR கண்டறியப்பட்டது",merchant:"கடை"},
    balance:{steps:["PIN உள்ளிடு","இருப்பு பார்"],why:"இருப்பை தொடர்ந்து சரிபாருங்கள்.",tip:"இருப்பை தனியாக பாருங்கள்.",btn:"இருப்பு பார்",label:"கிடைக்கும் இருப்பு",updated:"இப்போது புதுப்பிக்கப்பட்டது"},
    bill:{steps:["பில் தேர்வு","நுகர்வோர் எண்","தொகை","கட்டு"],why:"ஆன்லைன் பில் கட்டுவது வரிசையை தவிர்க்கிறது.",tip:"நுகர்வோர் எண்ணை நோட்ஸில் சேமியுங்கள்.",selectTitle:"பில் வகை தேர்வு",electricity:"மின்சாரம்",water:"தண்ணீர்",mobile:"போஸ்ட்பெய்ட்",internet:"இன்டர்நெட்",consumerLabel:"நுகர்வோர் எண்",amtLabel:"பில் தொகை",payBtn:"பில் கட்டு"},
    recharge:{steps:["மொபைல் எண்","நெட்வொர்க்","திட்டம்"],why:"ஆன்லைன் ரீசார்ஜ் மலிவானது.",tip:"திட்டங்களை கவனமாக ஒப்பிடுங்கள்.",numLabel:"மொபைல் எண்",opLabel:"நெட்வொர்க் தேர்வு",planLabel:"திட்டம் தேர்வு",validity:"செல்லுபடி",data:"டேட்டா",btn:"ரீசார்ஜ் செய்"},
    safety:{steps:["PIN","சரிபார்","இணைப்பு","அழைப்பு","PIN","பூட்டு"],why:"மோசடி செய்பவர்கள் புதிய பயனர்களை குறிவைக்கிறார்கள்.",tip:"PIN கேட்டால் உடனே போனை வையுங்கள்.",tips:[
      {title:"PIN யாரிடமும் சொல்லாதீர்கள்",desc:"UPI PIN உங்கள் வங்கியின் திறவுகோல்."},
      {title:"அனுப்புவதற்கு முன் சரிபாருங்கள்",desc:"திரையில் பெயரை கவனமாக படியுங்கள்."},
      {title:"சந்தேகமான இணைப்புகளை புறக்கணியுங்கள்",desc:"அறியாத இணைப்புகளை தொடாதீர்கள்."},
      {title:"போலி அழைப்புகளிலிருந்து கவனமாக இருங்கள்",desc:"வங்கி PIN கேட்காது."},
      {title:"வலிமையான PIN பயன்படுத்துங்கள்",desc:"பிறந்த நாளை PIN-ஆக வைக்காதீர்கள்."},
      {title:"போனை பூட்டுங்கள்",desc:"போனை வைக்கும்போது பூட்டுங்கள்."},
    ]},
  },
  te: {
    appName:"శక్తి పే", tagline:"మీ స్వరం. మీ శక్తి. మీ డబ్బు.", chooseLanguage:"మీ భాషను ఎంచుకోండి",
    signIn:"సైన్ ఇన్", signUp:"ఖాతా తెరవండి", orWith:"లేదా కొనసాగించండి",
    nameLabel:"మీ పేరు", phoneLabel:"ఫోన్ నంబర్", passwordLabel:"పాస్‌వర్డ్", confirmPwLabel:"పాస్‌వర్డ్ నిర్ధారించండి",
    forgotPw:"పాస్‌వర్డ్ మర్చిపోయారా?", haveAccount:"ఖాతా ఉందా?", noAccount:"కొత్తవారా?",
    signInBtn:"సైన్ ఇన్", signUpBtn:"ప్రారంభించండి",
    pinTitle:"తిరిగి స్వాగతం", pinSubtitle:"కొనసాగించడానికి PIN నమోదు చేయండి",
    greeting:"నమస్కారం", learnToday:"ఈరోజు మీరు ఏమి నేర్చుకోవాలనుకుంటున్నారు?",
    back:"వెనక్కి", next:"తదుపరి", confirm:"నిర్ధారించండి", cancel:"రద్దు చేయండి",
    repeat:"మళ్ళీ వినండి", voiceGuide:"వాయిస్ గైడ్",
    success:"బహుత్ బాగా!", successMsg:"పాఠం పూర్తయింది!", tryAgain:"మళ్ళీ అభ్యాసం", goHome:"హోమ్‌కు తిరిగి వెళ్ళండి",
    switchLang:"భాష", menuLabel:"నేర్చుకోవడం మెనూ", stepLabel:"దశ", ofLabel:"లో",
    whyLearn:"దీన్ని ఎందుకు నేర్చుకోవాలి?", tipLabel:"స్మార్ట్ చిట్కా", nextLesson:"తదుపరి", darkMode:"డార్క్", lightMode:"లైట్",
    modules:{ send:{name:"డబ్బు పంపండి",desc:"సురక్షితంగా ఎవరికైనా డబ్బు పంపండి"}, receive:{name:"డబ్బు అందుకోండి",desc:"ఇతరుల నుండి డబ్బు అందుకోండి"}, scan:{name:"స్కాన్ & పే",desc:"QR కోడ్ స్కాన్ చేసి చెల్లించండి"}, balance:{name:"బ్యాలెన్స్ చెక్",desc:"మీ ఖాతా నిల్వ చూడండి"}, bill:{name:"బిల్లు చెల్లించండి",desc:"విద్యుత్, నీటి బిల్లులు ఆన్‌లైన్‌లో"}, recharge:{name:"రీచార్జ్",desc:"మొబైల్ రీచార్జ్ చేయండి"}, safety:{name:"సురక్షితంగా ఉండండి",desc:"మోసాల నుండి మిమ్మల్ని రక్షించుకోండి"} },
    voice:{ welcome:"నమస్కారం! శక్తి పేకి స్వాగతం. ఒక అంశాన్ని ఎంచుకోండి.", send:"డబ్బు పంపండి ఎంచుకున్నారు. దశలవారీగా నేర్పిస్తాను.", receive:"డబ్బు అందుకోండి ఎంచుకున్నారు.", scan:"స్కాన్ & పే ఎంచుకున్నారు.", balance:"బ్యాలెన్స్ చెక్ ఎంచుకున్నారు.", bill:"బిల్లు చెల్లించండి ఎంచుకున్నారు.", recharge:"రీచార్జ్ ఎంచుకున్నారు.", safety:"సురక్షితంగా ఉండండి ఎంచుకున్నారు.",
      sendStep1:"దశ 1. మొబైల్ నంబర్ లేదా UPI ID నమోదు చేయండి.", sendStep2:"దశ 2. మొత్తాన్ని రెండుసార్లు తనిఖీ చేయండి.", sendStep3:"దశ 3. రహస్య UPI PIN నమోదు చేయండి. ఎవరికీ చెప్పకండి.", sendStep4:"దశ 4. అన్ని వివరాలు తనిఖీ చేయండి.", sendSuccess:"చాలా బాగా! పాఠం పూర్తి చేశారు!",
      receiveStep1:"ఇది మీ QR కోడ్. చూపించండి.", receiveStep2:"UPI ID కూడా షేర్ చేయవచ్చు.", receiveStep3:"మొత్తం నమోదు చేసి రిక్వెస్ట్ పంపండి.",
      balanceStep1:"UPI PIN నమోదు చేయండి.", balanceStep2:"బ్యాలెన్స్ ప్రైవేట్‌గా ఉంచండి.",
      scanStep1:"QR కోడ్ వైపు కెమెరా పట్టుకోండి.", scanStep2:"షాప్ పేరు తనిఖీ చేయండి.", scanStep3:"మొత్తం మరియు PIN నమోదు చేయండి.",
      billStep1:"బిల్లు రకాన్ని ఎంచుకోండి.", billStep2:"కన్స్యూమర్ నంబర్ నమోదు చేయండి.", billStep3:"మొత్తాన్ని తనిఖీ చేయండి.", billStep4:"అన్నీ తనిఖీ చేసి చెల్లించండి.",
      rechargeStep1:"మొబైల్ నంబర్ నమోదు చేయండి.", rechargeStep2:"నెట్‌వర్క్ ఎంచుకోండి.", rechargeStep3:"ప్లాన్ ఎంచుకోండి.",
      safetyWelcome:"ఈ భద్రత నియమాలు శ్రద్ధగా వినండి." },
    send:{steps:["గ్రహీత","మొత్తం","PIN","నిర్ధారణ"],why:"డిజిటల్ బదిలీ నగదు కంటే సురక్షితం.",tip:"పంపే ముందు పేరు తనిఖీ చేయండి.",p1:"మొబైల్ నంబర్ లేదా UPI ID",p2:"మొత్తం (₹)",p3:"UPI PIN",toLabel:"పంపుతున్నారు",amtLabel:"మొత్తం",name:"ప్రియా శర్మ"},
    receive:{steps:["మీ QR","UPI ID","అభ్యర్థన"],why:"ఫోన్ నంబర్‌కు డబ్బు వస్తుంది.",tip:"QR షేర్ చేయడం సురక్షితం.",upiLabel:"మీ UPI ID",qrHint:"డబ్బు పొందడానికి QR చూపించండి",reqTitle:"మొత్తం అభ్యర్థించండి",reqBtn:"అభ్యర్థన పంపండి",copied:"కాపీ అయింది!"},
    scan:{steps:["QR స్కాన్","షాప్ తనిఖీ","చెల్లింపు"],why:"నగదు తీసుకెళ్ళాల్సిన అవసరం లేదు.",tip:"PIN ముందు షాప్ పేరు తనిఖీ చేయండి.",hint:"QR కోడ్‌ను ఫ్రేమ్‌లో అమర్చండి",scanning:"QR కోడ్ వెతుకుతున్నాం...",scanned:"QR గుర్తించబడింది",merchant:"షాప్ పేరు"},
    balance:{steps:["PIN నమోదు","బ్యాలెన్స్ చూడండి"],why:"నిల్వ తరచుగా తనిఖీ చేయండి.",tip:"బ్యాలెన్స్ ఏకాంతంగా చూడండి.",btn:"బ్యాలెన్స్ చెక్",label:"అందుబాటులో ఉన్న నిల్వ",updated:"ఇప్పుడే అప్‌డేట్ అయింది"},
    bill:{steps:["బిల్లు ఎంచుకోండి","కన్స్యూమర్ నం.","మొత్తం","చెల్లించండి"],why:"ఆన్‌లైన్ బిల్లు వరుసల్లో నిరీక్షించవద్దు.",tip:"కన్స్యూమర్ నంబర్ నోట్స్‌లో సేవ్ చేయండి.",selectTitle:"బిల్లు రకం ఎంచుకోండి",electricity:"విద్యుత్",water:"నీరు",mobile:"పోస్ట్‌పెయిడ్",internet:"ఇంటర్నెట్",consumerLabel:"కన్స్యూమర్ నంబర్",amtLabel:"బిల్లు మొత్తం",payBtn:"బిల్లు చెల్లించండి"},
    recharge:{steps:["మొబైల్ నం.","నెట్‌వర్క్","ప్లాన్"],why:"ఆన్‌లైన్ రీచార్జ్ చవకైనది.",tip:"ప్లాన్‌లను జాగ్రత్తగా పోల్చండి.",numLabel:"మొబైల్ నంబర్",opLabel:"నెట్‌వర్క్ ఎంచుకోండి",planLabel:"ప్లాన్ ఎంచుకోండి",validity:"చెల్లుబాటు",data:"డేటా",btn:"రీచార్జ్ చేయండి"},
    safety:{steps:["PIN","తనిఖీ","లింక్‌లు","కాల్స్","PIN","లాక్"],why:"మోసగాళ్ళు కొత్త వినియోగదారులను టార్గెట్ చేస్తారు.",tip:"PIN అడిగితే వెంటనే కట్ చేయండి.",tips:[
      {title:"PIN ఎవరికీ చెప్పకండి",desc:"UPI PIN మీ బ్యాంక్ తాళం చెవి. ఎవరికీ చెప్పకండి."},
      {title:"పంపే ముందు తనిఖీ చేయండి",desc:"స్క్రీన్‌పై పేరు జాగ్రత్తగా చదవండి."},
      {title:"అనుమానాస్పద లింక్‌లు విస్మరించండి",desc:"అపరిచిత లింక్‌లను క్లిక్ చేయకండి."},
      {title:"నకిలీ కాల్‌లు జాగ్రత్త",desc:"నిజమైన బ్యాంక్ PIN అడగదు."},
      {title:"బలమైన PIN ఉపయోగించండి",desc:"పుట్టినతేదీని PIN చేయకండి."},
      {title:"ఫోన్ లాక్ చేయండి",desc:"ఫోన్ వాడకపోయినప్పుడు లాక్ చేయండి."},
    ]},
  },
  kn: {
    appName:"ಶಕ್ತಿ ಪೇ", tagline:"ನಿಮ್ಮ ಧ್ವನಿ. ನಿಮ್ಮ ಶಕ್ತಿ. ನಿಮ್ಮ ಹಣ.", chooseLanguage:"ನಿಮ್ಮ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    signIn:"ಸೈನ್ ಇನ್", signUp:"ಖಾತೆ ತೆರೆಯಿರಿ", orWith:"ಅಥವಾ ಮುಂದುವರೆಯಿರಿ",
    nameLabel:"ನಿಮ್ಮ ಹೆಸರು", phoneLabel:"ಫೋನ್ ನಂಬರ್", passwordLabel:"ಪಾಸ್‌ವರ್ಡ್", confirmPwLabel:"ಪಾಸ್‌ವರ್ಡ್ ದೃಢಪಡಿಸಿ",
    forgotPw:"ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?", haveAccount:"ಖಾತೆ ಇದೆಯೇ?", noAccount:"ಹೊಸಬರೇ?",
    signInBtn:"ಸೈನ್ ಇನ್", signUpBtn:"ಪ್ರಾರಂಭಿಸಿ",
    pinTitle:"ಮತ್ತೆ ಸ್ವಾಗತ", pinSubtitle:"ಮುಂದುವರೆಯಲು PIN ನಮೂದಿಸಿ",
    greeting:"ನಮಸ್ಕಾರ", learnToday:"ಇಂದು ನೀವು ಏನು ಕಲಿಯಲು ಬಯಸುತ್ತೀರಿ?",
    back:"ಹಿಂದೆ", next:"ಮುಂದೆ", confirm:"ದೃಢಪಡಿಸಿ", cancel:"ರದ್ದು ಮಾಡಿ",
    repeat:"ಮತ್ತೆ ಕೇಳಿ", voiceGuide:"ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿ",
    success:"ಭೇಷ್!", successMsg:"ಪಾಠ ಮುಗಿಯಿತು!", tryAgain:"ಮತ್ತೆ ಅಭ್ಯಾಸ", goHome:"ಮನೆಗೆ ಹಿಂದಿರುಗಿ",
    switchLang:"ಭಾಷೆ", menuLabel:"ಕಲಿಕೆ ಮೆನು", stepLabel:"ಹಂತ", ofLabel:"ರಲ್ಲಿ",
    whyLearn:"ಇದನ್ನು ಏಕೆ ಕಲಿಯಬೇಕು?", tipLabel:"ಚಾಣಾಕ್ಷ ಸಲಹೆ", nextLesson:"ಮುಂದೆ", darkMode:"ಡಾರ್ಕ್", lightMode:"ಲೈಟ್",
    modules:{ send:{name:"ಹಣ ಕಳುಹಿಸಿ",desc:"ಸುರಕ್ಷಿತವಾಗಿ ಯಾರಿಗಾದರೂ ಹಣ ಕಳುಹಿಸಿ"}, receive:{name:"ಹಣ ಸ್ವೀಕರಿಸಿ",desc:"ಇತರರಿಂದ ಹಣ ಸ್ವೀಕರಿಸಿ"}, scan:{name:"ಸ್ಕ್ಯಾನ್ & ಪೇ",desc:"QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಪಾವತಿಸಿ"}, balance:{name:"ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಿ",desc:"ನಿಮ್ಮ ಖಾತೆ ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಿ"}, bill:{name:"ಬಿಲ್ ಪಾವತಿ",desc:"ವಿದ್ಯುತ್, ನೀರಿನ ಬಿಲ್ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ"}, recharge:{name:"ರೀಚಾರ್ಜ್",desc:"ಮೊಬೈಲ್ ರೀಚಾರ್ಜ್ ಮಾಡಿ"}, safety:{name:"ಸುರಕ್ಷಿತರಾಗಿರಿ",desc:"ಮೋಸಗಳಿಂದ ನಿಮ್ಮನ್ನು ರಕ್ಷಿಸಿಕೊಳ್ಳಿ"} },
    voice:{ welcome:"ನಮಸ್ಕಾರ! ಶಕ್ತಿ ಪೇಗೆ ಸ್ವಾಗತ. ಒಂದು ವಿಷಯ ಆಯ್ಕೆಮಾಡಿ.", send:"ಹಣ ಕಳುಹಿಸಿ ಆಯ್ಕೆ ಮಾಡಿದ್ದೀರಿ. ಹಂತ ಹಂತವಾಗಿ ಕಲಿಸುತ್ತೇನೆ.", receive:"ಹಣ ಸ್ವೀಕರಿಸಿ ಆಯ್ಕೆ ಮಾಡಿದ್ದೀರಿ.", scan:"ಸ್ಕ್ಯಾನ್ & ಪೇ ಆಯ್ಕೆ ಮಾಡಿದ್ದೀರಿ.", balance:"ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಿ ಆಯ್ಕೆ ಮಾಡಿದ್ದೀರಿ.", bill:"ಬಿಲ್ ಪಾವತಿ ಆಯ್ಕೆ ಮಾಡಿದ್ದೀರಿ.", recharge:"ರೀಚಾರ್ಜ್ ಆಯ್ಕೆ ಮಾಡಿದ್ದೀರಿ.", safety:"ಸುರಕ್ಷಿತರಾಗಿರಿ ಆಯ್ಕೆ ಮಾಡಿದ್ದೀರಿ.",
      sendStep1:"ಹಂತ 1. ಮೊಬೈಲ್ ನಂಬರ್ ಅಥವಾ UPI ID ನಮೂದಿಸಿ.", sendStep2:"ಹಂತ 2. ಮೊತ್ತ ಎರಡು ಬಾರಿ ಪರಿಶೀಲಿಸಿ.", sendStep3:"ಹಂತ 3. ರಹಸ್ಯ UPI PIN ನಮೂದಿಸಿ. ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.", sendStep4:"ಹಂತ 4. ಎಲ್ಲ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.", sendSuccess:"ಭೇಷ್! ಪಾಠ ಪೂರ್ಣವಾಗಿದೆ!",
      receiveStep1:"ಇದು ನಿಮ್ಮ QR ಕೋಡ್. ತೋರಿಸಿ.", receiveStep2:"UPI ID ಕೂಡ ಶೇರ್ ಮಾಡಬಹುದು.", receiveStep3:"ಮೊತ್ತ ನಮೂದಿಸಿ ಮತ್ತು ವಿನಂತಿ ಕಳುಹಿಸಿ.",
      balanceStep1:"UPI PIN ನಮೂದಿಸಿ.", balanceStep2:"ಬ್ಯಾಲೆನ್ಸ್ ಖಾಸಗಿಯಾಗಿ ಇಡಿ.",
      scanStep1:"QR ಕೋಡ್ ಕಡೆ ಕ್ಯಾಮರಾ ಹಿಡಿಯಿರಿ.", scanStep2:"ಅಂಗಡಿ ಹೆಸರು ಪರಿಶೀಲಿಸಿ.", scanStep3:"ಮೊತ್ತ ಮತ್ತು PIN ನಮೂದಿಸಿ.",
      billStep1:"ಬಿಲ್ ಪ್ರಕಾರ ಆಯ್ಕೆ ಮಾಡಿ.", billStep2:"ಗ್ರಾಹಕ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.", billStep3:"ಮೊತ್ತ ಪರಿಶೀಲಿಸಿ.", billStep4:"ಎಲ್ಲ ಪರಿಶೀಲಿಸಿ ಪಾವತಿಸಿ.",
      rechargeStep1:"ಮೊಬೈಲ್ ನಂಬರ್ ನಮೂದಿಸಿ.", rechargeStep2:"ನೆಟ್‌ವರ್ಕ್ ಆಯ್ಕೆ ಮಾಡಿ.", rechargeStep3:"ಪ್ಲಾನ್ ಆಯ್ಕೆ ಮಾಡಿ.",
      safetyWelcome:"ಈ ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ಗಮನವಿಟ್ಟು ಕೇಳಿ." },
    send:{steps:["ಸ್ವೀಕರಿಸುವವರು","ಮೊತ್ತ","PIN","ದೃಢ"],why:"ಡಿಜಿಟಲ್ ವರ್ಗಾವಣೆ ನಗದಕ್ಕಿಂತ ಸುರಕ್ಷಿತ.",tip:"ಕಳುಹಿಸುವ ಮೊದಲು ಹೆಸರು ಪರಿಶೀಲಿಸಿ.",p1:"ಮೊಬೈಲ್ ನಂಬರ್ ಅಥವಾ UPI ID",p2:"ಮೊತ್ತ (₹)",p3:"UPI PIN",toLabel:"ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ",amtLabel:"ಮೊತ್ತ",name:"ಪ್ರಿಯ ಶರ್ಮ"},
    receive:{steps:["ನಿಮ್ಮ QR","UPI ID","ವಿನಂತಿ"],why:"ಫೋನ್ ನಂಬರ್‌ಗೆ ಹಣ ಬರಬಹುದು.",tip:"QR ಶೇರ್ ಮಾಡುವುದು ಸುರಕ್ಷಿತ.",upiLabel:"ನಿಮ್ಮ UPI ID",qrHint:"ಹಣ ಪಡೆಯಲು QR ತೋರಿಸಿ",reqTitle:"ಮೊತ್ತ ವಿನಂತಿಸಿ",reqBtn:"ವಿನಂತಿ ಕಳುಹಿಸಿ",copied:"ಕಾಪಿ ಆಯಿತು!"},
    scan:{steps:["QR ಸ್ಕ್ಯಾನ್","ಅಂಗಡಿ ಪರಿಶೀಲಿಸಿ","ಪಾವತಿ"],why:"ನಗದು ಒಯ್ಯಬೇಕಿಲ್ಲ.",tip:"PIN ಮೊದಲು ಅಂಗಡಿ ಹೆಸರು ಪರಿಶೀಲಿಸಿ.",hint:"QR ಕೋಡ್ ಫ್ರೇಮ್‌ನಲ್ಲಿ ಇರಿಸಿ",scanning:"QR ಕೋಡ್ ಹುಡುಕುತ್ತಿದ್ದೇವೆ...",scanned:"QR ಪತ್ತೆಯಾಯಿತು",merchant:"ಅಂಗಡಿ ಹೆಸರು"},
    balance:{steps:["PIN ನಮೂದಿಸಿ","ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಿ"],why:"ನಿಯಮಿತವಾಗಿ ಬ್ಯಾಲೆನ್ಸ್ ಪರಿಶೀಲಿಸಿ.",tip:"ಬ್ಯಾಲೆನ್ಸ್ ಏಕಾಂತದಲ್ಲಿ ನೋಡಿ.",btn:"ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಿ",label:"ಲಭ್ಯ ಬ್ಯಾಲೆನ್ಸ್",updated:"ಈಗ ಅಪ್‌ಡೇಟ್ ಆಯಿತು"},
    bill:{steps:["ಬಿಲ್ ಆಯ್ಕೆ","ಗ್ರಾಹಕ ನಂ.","ಮೊತ್ತ","ಪಾವತಿ"],why:"ಆನ್‌ಲೈನ್ ಬಿಲ್ ಸಾಲಿನ ಕಾಯುವಿಕೆ ತಪ್ಪಿಸುತ್ತದೆ.",tip:"ಗ್ರಾಹಕ ಸಂಖ್ಯೆ ನೋಟ್ಸ್‌ನಲ್ಲಿ ಉಳಿಸಿ.",selectTitle:"ಬಿಲ್ ಪ್ರಕಾರ ಆಯ್ಕೆ",electricity:"ವಿದ್ಯುತ್",water:"ನೀರು",mobile:"ಪೋಸ್ಟ್‌ಪೇಯ್ಡ್",internet:"ಇಂಟರ್ನೆಟ್",consumerLabel:"ಗ್ರಾಹಕ ಸಂಖ್ಯೆ",amtLabel:"ಬಿಲ್ ಮೊತ್ತ",payBtn:"ಬಿಲ್ ಪಾವತಿ ಮಾಡಿ"},
    recharge:{steps:["ಮೊಬೈಲ್ ನಂ.","ನೆಟ್‌ವರ್ಕ್","ಪ್ಲಾನ್"],why:"ಆನ್‌ಲೈನ್ ರೀಚಾರ್ಜ್ ಅಗ್ಗ.",tip:"ಪ್ಲಾನ್‌ಗಳನ್ನು ಜಾಗರೂಕತೆಯಿಂದ ಹೋಲಿಸಿ.",numLabel:"ಮೊಬೈಲ್ ನಂಬರ್",opLabel:"ನೆಟ್‌ವರ್ಕ್ ಆಯ್ಕೆ",planLabel:"ಪ್ಲಾನ್ ಆಯ್ಕೆ",validity:"ಮಾನ್ಯತೆ",data:"ಡೇಟಾ",btn:"ರೀಚಾರ್ಜ್ ಮಾಡಿ"},
    safety:{steps:["PIN","ಪರಿಶೀಲಿಸಿ","ಲಿಂಕ್","ಕಾಲ್","PIN","ಲಾಕ್"],why:"ಮೋಸಗಾರರು ಹೊಸ ಬಳಕೆದಾರರನ್ನು ಗುರಿಮಾಡುತ್ತಾರೆ.",tip:"PIN ಕೇಳಿದರೆ ತಕ್ಷಣ ಕಡಿತ ಮಾಡಿ.",tips:[
      {title:"PIN ಯಾರಿಗೂ ಹೇಳಬೇಡಿ",desc:"UPI PIN ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನ ಬೀಗದ ಚಾವಿ."},
      {title:"ಕಳುಹಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ",desc:"ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಹೆಸರು ಗಮನವಿಟ್ಟು ಓದಿ."},
      {title:"ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ",desc:"ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ."},
      {title:"ನಕಲಿ ಕಾಲ್‌ಗಳ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆ",desc:"ನಿಜವಾದ ಬ್ಯಾಂಕ್ PIN ಕೇಳುವುದಿಲ್ಲ."},
      {title:"ಬಲವಾದ PIN ಬಳಸಿ",desc:"ಹುಟ್ಟುಹಬ್ಬದ ದಿನಾಂಕವನ್ನು PIN ಆಗಿ ಇಡಬೇಡಿ."},
      {title:"ಫೋನ್ ಲಾಕ್ ಮಾಡಿ",desc:"ಬಳಸದಿರುವಾಗ ಫೋನ್ ಯಾವಾಗಲೂ ಲಾಕ್ ಮಾಡಿ."},
    ]},
  },
  ml: {
    appName:"ശക്തി പേ", tagline:"നിങ്ങളുടെ ശബ്ദം. നിങ്ങളുടെ ശക്തി. നിങ്ങളുടെ പണം.", chooseLanguage:"നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കൂ",
    signIn:"സൈൻ ഇൻ", signUp:"അക്കൗണ്ട് തുറക്കൂ", orWith:"അല്ലെങ്കിൽ തുടരൂ",
    nameLabel:"നിങ്ങളുടെ പേര്", phoneLabel:"ഫോൺ നമ്പർ", passwordLabel:"പാസ്‌വേഡ്", confirmPwLabel:"പാസ്‌വേഡ് സ്ഥിരീകരിക്കൂ",
    forgotPw:"പാസ്‌വേഡ് മറന്നോ?", haveAccount:"അക്കൗണ്ട് ഉണ്ടോ?", noAccount:"പുതിയതോ?",
    signInBtn:"സൈൻ ഇൻ", signUpBtn:"ആരംഭിക്കൂ",
    pinTitle:"സ്വാഗതം", pinSubtitle:"തുടരാൻ PIN നൽകൂ",
    greeting:"നമസ്കാരം", learnToday:"ഇന്ന് നിങ്ങൾ എന്ത് പഠിക്കാൻ ആഗ്രഹിക്കുന്നു?",
    back:"തിരിച്ച്", next:"അടുത്ത ഘട്ടം", confirm:"സ്ഥിരീകരിക്കൂ", cancel:"റദ്ദാക്കൂ",
    repeat:"വീണ്ടും കേൾക്കൂ", voiceGuide:"ശബ്ദ വഴികാട്ടി",
    success:"ഭേഷ്!", successMsg:"പാഠം പൂർത്തിയായി!", tryAgain:"വീണ്ടും പരിശീലനം", goHome:"ഹോമിലേക്ക് മടങ്ങൂ",
    switchLang:"ഭാഷ", menuLabel:"പഠന മെനു", stepLabel:"ഘട്ടം", ofLabel:"ൽ",
    whyLearn:"ഇത് എന്തിന് പഠിക്കണം?", tipLabel:"സ്മാർട്ട് ടിപ്പ്", nextLesson:"അടുത്തത്", darkMode:"ഡാർക്ക്", lightMode:"ലൈറ്റ്",
    modules:{ send:{name:"പണം അയക്കൂ",desc:"ആർക്കും സുരക്ഷിതമായി പണം അയക്കൂ"}, receive:{name:"പണം സ്വീകരിക്കൂ",desc:"മറ്റുള്ളവരിൽ നിന്ന് പണം സ്വീകരിക്കൂ"}, scan:{name:"സ്കാൻ & പേ",desc:"QR കോഡ് സ്കാൻ ചെയ്ത് പണം നൽകൂ"}, balance:{name:"ബാലൻസ് നോക്കൂ",desc:"അക്കൗണ്ട് ബാലൻസ് സുരക്ഷിതമായി കാണൂ"}, bill:{name:"ബിൽ അടക്കൂ",desc:"വൈദ്യുതി, വെള്ളം ബിൽ ഓൺലൈനിൽ"}, recharge:{name:"റീചാർജ്",desc:"മൊബൈൽ റീചാർജ് ചെയ്യൂ"}, safety:{name:"സുരക്ഷിതമായിരൂ",desc:"തട്ടിപ്പുകളിൽ നിന്ന് സ്വയം സംരക്ഷിക്കൂ"} },
    voice:{ welcome:"നമസ്കാരം! ശക്തി പേ-ലേക്ക് സ്വാഗതം. ഒരു വിഷയം തിരഞ്ഞെടുക്കൂ.", send:"പണം അയക്കൂ തിരഞ്ഞെടുത്തു. ഘട്ടം ഘട്ടമായി പഠിപ്പിക്കാം.", receive:"പണം സ്വീകരിക്കൂ തിരഞ്ഞെടുത്തു.", scan:"സ്കാൻ & പേ തിരഞ്ഞെടുത്തു.", balance:"ബാലൻസ് നോക്കൂ തിരഞ്ഞെടുത്തു.", bill:"ബിൽ അടക്കൂ തിരഞ്ഞെടുത്തു.", recharge:"റീചാർജ് തിരഞ്ഞെടുത്തു.", safety:"സുരക്ഷിതമായിരൂ തിരഞ്ഞെടുത്തു.",
      sendStep1:"ഘട്ടം 1. മൊബൈൽ നമ്പർ അല്ലെങ്കിൽ UPI ID നൽകൂ.", sendStep2:"ഘട്ടം 2. തുക രണ്ടുതവണ പരിശോധിക്കൂ.", sendStep3:"ഘട്ടം 3. രഹസ്യ UPI PIN നൽകൂ. ആർക്കും പറയരുത്.", sendStep4:"ഘട്ടം 4. എല്ലാ വിവരങ്ങളും പരിശോധിക്കൂ.", sendSuccess:"ഭേഷ്! പാഠം പൂർത്തിയാക്കി!",
      receiveStep1:"ഇതാണ് നിങ്ങളുടെ QR കോഡ്. കാണിക്കൂ.", receiveStep2:"UPI ID-ഉം ഷെയർ ചെയ്യാം.", receiveStep3:"തുക നൽകി അഭ്യർഥന അയക്കൂ.",
      balanceStep1:"UPI PIN നൽകൂ.", balanceStep2:"ബാലൻസ് സ്വകാര്യമായി സൂക്ഷിക്കൂ.",
      scanStep1:"QR കോഡ് ലക്ഷ്യമാക്കി ക്യാമറ പിടിക്കൂ.", scanStep2:"കടയുടെ പേര് പരിശോധിക്കൂ.", scanStep3:"തുകയും PIN-ഉം നൽകൂ.",
      billStep1:"ബില്ലിന്റെ തരം തിരഞ്ഞെടുക്കൂ.", billStep2:"കൺസ്യൂമർ നമ്പർ നൽകൂ.", billStep3:"തുക പരിശോധിക്കൂ.", billStep4:"എല്ലാം പരിശോധിച്ച് അടക്കൂ.",
      rechargeStep1:"മൊബൈൽ നമ്പർ നൽകൂ.", rechargeStep2:"നെറ്റ്‌വർക്ക് തിരഞ്ഞെടുക്കൂ.", rechargeStep3:"പ്ലാൻ തിരഞ്ഞെടുക്കൂ.",
      safetyWelcome:"ഈ സുരക്ഷാ നിയമങ്ങൾ ശ്രദ്ധിച്ച് കേൾക്കൂ." },
    send:{steps:["സ്വീകർത്താവ്","തുക","PIN","സ്ഥിരീകരണം"],why:"ഡിജിറ്റൽ കൈമാറ്റം നഗദിനേക്കാൾ സുരക്ഷിതം.",tip:"അയക്കുന്നതിന് മുമ്പ് പേര് പരിശോധിക്കൂ.",p1:"മൊബൈൽ നമ്പർ അല്ലെങ്കിൽ UPI ID",p2:"തുക (₹)",p3:"UPI PIN",toLabel:"അയക്കുന്നു",amtLabel:"തുക",name:"പ്രിയ ശർമ"},
    receive:{steps:["നിങ്ങളുടെ QR","UPI ID","അഭ്യർഥന"],why:"ഫോൺ നമ്പറിൽ പണം ലഭിക്കും.",tip:"QR ഷെയർ ചെയ്യുന്നത് സുരക്ഷിതം.",upiLabel:"നിങ്ങളുടെ UPI ID",qrHint:"പണം ലഭിക്കാൻ QR കാണിക്കൂ",reqTitle:"തുക അഭ്യർഥിക്കൂ",reqBtn:"അഭ്യർഥന അയക്കൂ",copied:"കോപ്പി ആയി!"},
    scan:{steps:["QR സ്കാൻ","കട പരിശോധിക്കൂ","പണം നൽകൂ"],why:"നഗദ് കൊണ്ടുനടക്കേണ്ടതില്ല.",tip:"PIN-ന് മുമ്പ് കടയുടെ പേര് പരിശോധിക്കൂ.",hint:"QR കോഡ് ഫ്രെയിമിൽ പിടിക്കൂ",scanning:"QR കോഡ് തിരയുന്നു...",scanned:"QR കണ്ടെത്തി",merchant:"കടയുടെ പേര്"},
    balance:{steps:["PIN നൽകൂ","ബാലൻസ് നോക്കൂ"],why:"പതിവായി ബാലൻസ് പരിശോധിക്കൂ.",tip:"സ്വകാര്യമായി ബാലൻസ് നോക്കൂ.",btn:"ബാലൻസ് നോക്കൂ",label:"ലഭ്യമായ ബാലൻസ്",updated:"ഇപ്പോൾ അപ്‌ഡേറ്റ് ആയി"},
    bill:{steps:["ബിൽ തിരഞ്ഞെടുക്കൂ","കൺസ്യൂമർ നം.","തുക","അടക്കൂ"],why:"ഓൺലൈൻ ബിൽ ക്യൂ കാത്തിരിക്കൽ ഒഴിവാക്കുന്നു.",tip:"കൺസ്യൂമർ നമ്പർ നോട്ടിൽ സേവ് ചെയ്യൂ.",selectTitle:"ബിൽ തരം തിരഞ്ഞെടുക്കൂ",electricity:"വൈദ്യുതി",water:"വെള്ളം",mobile:"പോസ്റ്റ്‌പെയ്ഡ്",internet:"ഇന്റർനെറ്റ്",consumerLabel:"കൺസ്യൂമർ നമ്പർ",amtLabel:"ബിൽ തുക",payBtn:"ബിൽ അടക്കൂ"},
    recharge:{steps:["മൊബൈൽ നം.","നെറ്റ്‌വർക്ക്","പ്ലാൻ"],why:"ഓൺലൈൻ റീചാർജ് ചെലവ് കുറഞ്ഞതാണ്.",tip:"പ്ലാനുകൾ ശ്രദ്ധയോടെ താരതമ്യം ചെയ്യൂ.",numLabel:"മൊബൈൽ നമ്പർ",opLabel:"നെറ്റ്‌വർക്ക് തിരഞ്ഞെടുക്കൂ",planLabel:"പ്ലാൻ തിരഞ്ഞെടുക്കൂ",validity:"കാലാവധി",data:"ഡേറ്റ",btn:"റീചാർജ് ചെയ്യൂ"},
    safety:{steps:["PIN","പരിശോധിക്കൂ","ലിങ്കുകൾ","കോൾ","PIN","ലോക്ക്"],why:"തട്ടിപ്പുകാർ പുതിയ ഉപയോക്താക്കളെ ലക്ഷ്യമിടുന്നു.",tip:"PIN ആവശ്യപ്പെട്ടാൽ ഉടൻ കട്ട് ചെയ്യൂ.",tips:[
      {title:"PIN ആർക്കും പറയരുത്",desc:"UPI PIN നിങ്ങളുടെ ബാങ്കിന്റെ താക്കോൽ."},
      {title:"അയക്കുന്നതിന് മുമ്പ് പരിശോധിക്കൂ",desc:"സ്ക്രീനിലെ പേര് ശ്രദ്ധയോടെ വായിക്കൂ."},
      {title:"സംശയകരമായ ലിങ്കുകൾ അവഗണിക്കൂ",desc:"അപരിചിത ലിങ്കുകൾ ക്ലിക്ക് ചെയ്യരുത്."},
      {title:"വ്യാജ കോളുകൾ ശ്രദ്ധിക്കൂ",desc:"യഥാർഥ ബാങ്ക് PIN ചോദിക്കില്ല."},
      {title:"ശക്തമായ PIN ഉപയോഗിക്കൂ",desc:"ജന്മദിനം PIN ആക്കരുത്."},
      {title:"ഫോൺ ലോക്ക് ചെയ്യൂ",desc:"ഉപയോഗിക്കാത്തപ്പോൾ ഫോൺ ലോക്ക് ചെയ്യൂ."},
    ]},
  },
};

// ─── CSS ──────────────────────────────────────────────────────────────────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
html,body{height:100%;}
body{font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;}
input,button{font-family:'DM Sans',sans-serif;}
input{outline:none;}
::-webkit-scrollbar{width:0;}
@keyframes fadeUp{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
@keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
@keyframes slideIn{from{opacity:0;transform:translateX(20px);}to{opacity:1;transform:translateX(0);}}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(192,132,252,0.3);}50%{box-shadow:0 0 0 10px rgba(192,132,252,0.03);}}
@keyframes scanLine{0%{top:14px;}100%{top:196px;}}
@keyframes successRing{0%{box-shadow:0 0 0 0 rgba(52,211,153,0.5);}70%{box-shadow:0 0 0 30px rgba(52,211,153,0);}100%{box-shadow:0 0 0 0 rgba(52,211,153,0);}}
@keyframes spin{to{transform:rotate(360deg);}}
`;

// ─── SHARED UI ────────────────────────────────────────────────────────────────
function PrimaryBtn({children, onClick, disabled, gradient, style:s}) {
  const {dark} = useTheme();
  const g = gradient || (dark ? 'linear-gradient(135deg,#7C3AED,#C084FC)' : 'linear-gradient(135deg,#6D28D9,#8B5CF6)');
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width:'100%',padding:'16px',border:'none',borderRadius:14,
      background:disabled?'rgba(128,128,128,0.12)':g,
      color:disabled?'#9CA3AF':'white',fontSize:15,fontWeight:700,
      cursor:disabled?'not-allowed':'pointer',
      display:'flex',alignItems:'center',justifyContent:'center',gap:8,
      boxShadow:disabled?'none':'0 8px 28px rgba(109,40,217,0.3)',
      transition:'all 0.2s',...s,
    }}>{children}</button>
  );
}

function OutlineBtn({children, onClick, style:s}) {
  const th = makeTheme(useTheme().dark);
  return (
    <button onClick={onClick} style={{
      width:'100%',padding:'14px',border:`1.5px solid ${th.btnOutBorder}`,
      borderRadius:14,background:'transparent',color:'#8B5CF6',
      fontSize:14,fontWeight:600,cursor:'pointer',
      display:'flex',alignItems:'center',justifyContent:'center',gap:7,
      transition:'all 0.2s',...s,
    }}>{children}</button>
  );
}

function AuthInput({label, type='text', value, onChange, placeholder, icon, right, th}) {
  return (
    <div style={{marginBottom:14}}>
      {label && <div style={{fontSize:12,fontWeight:600,color:th.text3,marginBottom:6}}>{label}</div>}
      <div style={{position:'relative'}}>
        {icon && <div style={{position:'absolute',left:14,top:'50%',transform:'translateY(-50%)',opacity:0.5}}>{icon}</div>}
        <input type={type} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
          style={{
            width:'100%',padding:icon?'14px 14px 14px 44px':'14px 16px',
            paddingRight:right?48:14,
            background:th.bgInput,border:`1.5px solid ${th.borderInput}`,
            borderRadius:12,color:th.text1,fontSize:15,transition:'all 0.2s',
          }}
          onFocus={e=>{e.target.style.borderColor='#8B5CF6';e.target.style.background=th.bgInputFoc;}}
          onBlur={e=>{e.target.style.borderColor=th.borderInput;e.target.style.background=th.bgInput;}}
        />
        {right && <div style={{position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',cursor:'pointer'}}>{right}</div>}
      </div>
    </div>
  );
}

function VoiceBanner({text, lang, t, autoPlay=true}) {
  const th = makeTheme(useTheme().dark);
  const prev = useRef(null);
  useEffect(()=>{
    if(autoPlay&&text&&text!==prev.current){prev.current=text;setTimeout(()=>speak(text,lang),400);}
  },[text,lang,autoPlay]);
  return (
    <div style={{margin:'14px 16px 0',background:th.bgVoice,border:`1px solid ${th.borderVoice}`,borderRadius:16,padding:'12px 14px',display:'flex',alignItems:'flex-start',gap:12,animation:'pulse 3s ease-in-out infinite'}}>
      <div style={{width:38,height:38,borderRadius:10,background:'linear-gradient(135deg,#7C3AED,#C084FC)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
        <Illus.VoiceWave/>
      </div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:10,fontWeight:700,color:th.voiceLabel,textTransform:'uppercase',letterSpacing:'0.7px',marginBottom:3}}>{t.voiceGuide}</div>
        <div style={{fontSize:13,fontWeight:400,color:th.voiceText,lineHeight:1.65}}>{text}</div>
      </div>
      <button onClick={()=>speak(text,lang)} style={{background:'rgba(139,92,246,0.15)',border:'1px solid rgba(139,92,246,0.3)',borderRadius:8,padding:'5px 9px',color:'#8B5CF6',fontSize:11,fontWeight:700,cursor:'pointer',whiteSpace:'nowrap',flexShrink:0,alignSelf:'center',display:'flex',alignItems:'center',gap:4}}>
        <Illus.RepeatIcon/>{t.repeat}
      </button>
    </div>
  );
}

function StepProgress({steps, current, t}) {
  const th = makeTheme(useTheme().dark);
  return (
    <div style={{padding:'14px 20px 6px'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,marginBottom:10}}>
        <div style={{fontSize:11,color:th.text3,fontWeight:600}}>{t.stepLabel} {current+1} {t.ofLabel} {steps.length}</div>
        {Array.from({length:steps.length}).map((_,i)=>(
          <div key={i} style={{height:3,borderRadius:2,flex:1,maxWidth:28,background:i<current?'#34D399':i===current?'#8B5CF6':th.borderStep,transition:'all 0.3s'}}/>
        ))}
      </div>
      <div style={{display:'flex',alignItems:'center'}}>
        {steps.map((s,i)=>(
          <div key={i} style={{display:'flex',alignItems:'center',flex:1}}>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:4}}>
              <div style={{width:28,height:28,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,fontWeight:700,transition:'all 0.3s',background:i<current?'#34D399':i===current?'#8B5CF6':th.bgStep,color:i<=current?'white':th.stepPending,boxShadow:i===current?'0 0 0 4px rgba(139,92,246,0.2)':'none'}}>
                {i<current?<Illus.CheckSmIcon/>:i+1}
              </div>
              <div style={{fontSize:9,fontWeight:600,color:i===current?'#8B5CF6':i<current?'#34D399':th.stepPending,textAlign:'center',width:52,lineHeight:1.3}}>{s}</div>
            </div>
            {i<steps.length-1&&<div style={{flex:1,height:1.5,background:i<current?'#34D399':th.borderStep,marginBottom:18,marginLeft:-3,marginRight:-3,transition:'all 0.3s'}}/>}
          </div>
        ))}
      </div>
    </div>
  );
}

function WhyLearn({why, tip, t}) {
  const th = makeTheme(useTheme().dark);
  const [open, setOpen] = useState(false);
  return (
    <div style={{margin:'10px 16px 0'}}>
      <button onClick={()=>setOpen(o=>!o)} style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'space-between',background:th.bgWhyOpen,border:`1px solid ${th.borderWhy}`,borderRadius:12,padding:'9px 14px',cursor:'pointer',fontFamily:'inherit'}}>
        <span style={{fontSize:12,fontWeight:600,color:'#059669'}}>{t.whyLearn}</span>
        <span style={{color:'#059669',transform:open?'rotate(90deg)':'rotate(0deg)',transition:'all 0.2s',display:'flex'}}><Illus.ChevronRight/></span>
      </button>
      {open&&<div style={{background:th.bgWhyOpen,border:`1px solid ${th.borderWhy}`,borderTop:'none',borderRadius:'0 0 12px 12px',padding:'12px 14px',animation:'fadeIn 0.25s ease'}}>
        <p style={{fontSize:13,color:th.text3,lineHeight:1.7,margin:0}}>{why}</p>
        <div style={{marginTop:10,background:th.tipBg,border:`1px solid ${th.tipBorder}`,borderRadius:8,padding:'8px 12px',fontSize:12,color:th.tipColor,lineHeight:1.6,fontWeight:500}}>
          <strong>{t.tipLabel}:</strong> {tip}
        </div>
      </div>}
    </div>
  );
}

function PinPad({pin, onKey, onDel, maxLen=6}) {
  const th = makeTheme(useTheme().dark);
  return (
    <>
      <div style={{display:'flex',justifyContent:'center',gap:14,padding:'18px 20px 8px'}}>
        {Array.from({length:maxLen}).map((_,i)=>(
          <div key={i} style={{width:14,height:14,borderRadius:'50%',transition:'all 0.2s',background:i<pin.length?'#8B5CF6':th.borderStep,transform:i<pin.length?'scale(1.2)':'scale(1)',boxShadow:i<pin.length?'0 0 8px rgba(139,92,246,0.5)':'none'}}/>
        ))}
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8,padding:'6px 24px 12px'}}>
        {['1','2','3','4','5','6','7','8','9','','0','del'].map((k,i)=>{
          if(k==='') return <div key={i}/>;
          if(k==='del') return <button key={i} onClick={onDel} style={{height:56,background:th.bgKeypadDel,border:`1px solid ${th.borderKeypad}`,borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}><Illus.BackspaceIcon th={th}/></button>;
          return <button key={i} onClick={()=>pin.length<maxLen&&onKey(k)} style={{height:56,background:th.bgKeypad,border:`1px solid ${th.borderKeypad}`,borderRadius:12,fontSize:22,fontWeight:600,color:th.text1,cursor:'pointer',transition:'all 0.12s'}}>{k}</button>;
        })}
      </div>
    </>
  );
}

function FieldInput({label, icon, placeholder, value, onChange, type='text', hint}) {
  const th = makeTheme(useTheme().dark);
  return (
    <div style={{padding:'12px 20px 0'}}>
      {label&&<div style={{fontSize:12,fontWeight:600,color:th.text3,marginBottom:7,display:'flex',alignItems:'center',gap:5}}>{icon}{label}</div>}
      <input type={type} placeholder={placeholder} value={value} onChange={e=>onChange(e.target.value)}
        style={{width:'100%',padding:'14px 16px',background:th.bgInput,border:`1.5px solid ${th.borderInput}`,borderRadius:12,color:th.text1,fontSize:15,fontWeight:500,transition:'all 0.2s'}}
        onFocus={e=>{e.target.style.borderColor='#8B5CF6';e.target.style.background=th.bgInputFoc;}}
        onBlur={e=>{e.target.style.borderColor=th.borderInput;e.target.style.background=th.bgInput;}}
      />
      {hint&&<div style={{fontSize:11,color:th.text4,marginTop:5,display:'flex',alignItems:'center',gap:4}}><Illus.InfoIcon/>{hint}</div>}
    </div>
  );
}

function SuccessScreen({t, lang, voiceText, amount, subtitle, onHome, onAgain}) {
  const th = makeTheme(useTheme().dark);
  const prev = useRef(null);
  useEffect(()=>{if(voiceText!==prev.current){prev.current=voiceText;setTimeout(()=>speak(voiceText,lang),400);}},[voiceText,lang]);
  return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:'60vh',padding:'40px 24px',textAlign:'center',animation:'fadeUp 0.4s ease'}}>
      <div style={{marginBottom:20,animation:'successRing 1.2s ease-out 0.3s both',borderRadius:'50%'}}><Illus.CheckCircle/></div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:26,fontWeight:800,color:th.text1,marginBottom:6}}>{t.success}</div>
      <div style={{fontSize:14,color:th.text3,marginBottom:16}}>{t.successMsg}</div>
      {amount&&<div style={{fontSize:42,fontWeight:800,color:'#059669',marginBottom:4}}>₹{amount}</div>}
      {subtitle&&<div style={{fontSize:13,color:th.text3,fontWeight:500}}>{subtitle}</div>}
      <div style={{width:48,height:2,background:th.successDiv,borderRadius:2,margin:'20px auto'}}/>
      <div style={{width:'100%',maxWidth:300,display:'flex',flexDirection:'column',gap:10}}>
        <PrimaryBtn onClick={onHome} gradient="linear-gradient(135deg,#059669,#34D399)"><Illus.HomeIcon/> {t.goHome}</PrimaryBtn>
        <OutlineBtn onClick={onAgain}><Illus.RepeatIcon/>{t.tryAgain}</OutlineBtn>
      </div>
    </div>
  );
}

// ─── MODULE SCREENS ────────────────────────────────────────────────────────────
function SendMoney({t,lang,onBack}){
  const th=makeTheme(useTheme().dark);
  const [step,setStep]=useState(0);const [upi,setUpi]=useState('');const [amt,setAmt]=useState('');const [pin,setPin]=useState('');const [done,setDone]=useState(false);
  const sd=t.send;
  if(done)return<SuccessScreen t={t} lang={lang} voiceText={t.voice.sendSuccess} amount={amt} subtitle={`${sd.toLabel}: ${sd.name}`} onHome={onBack} onAgain={()=>{setStep(0);setUpi('');setAmt('');setPin('');setDone(false);}}/>;
  const voices=[t.voice.sendStep1,t.voice.sendStep2,t.voice.sendStep3,t.voice.sendStep4];
  return(<div style={{animation:'slideIn 0.28s ease'}}>
    <VoiceBanner text={voices[step]} lang={lang} t={t}/><WhyLearn why={sd.why} tip={sd.tip} t={t}/><StepProgress steps={sd.steps} current={step} t={t}/>
    {step===0&&<><FieldInput label={sd.p1} icon={<Illus.UserIcon/>} placeholder="9876543210 or name@upi" value={upi} onChange={setUpi} hint="Enter 10-digit number or UPI ID"/><div style={{padding:'12px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn disabled={!upi.trim()} onClick={()=>setStep(1)}>{t.next} <Illus.ChevronRight/></PrimaryBtn></div></>}
    {step===1&&<><FieldInput label={sd.p2} icon={<Illus.RupeeIcon/>} placeholder="0" value={amt} onChange={setAmt} type="number"/><div style={{padding:'12px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn disabled={!amt} onClick={()=>setStep(2)}>{t.next} <Illus.ChevronRight/></PrimaryBtn><OutlineBtn onClick={()=>setStep(0)}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    {step===2&&<><div style={{textAlign:'center',padding:'14px 20px 0',fontSize:12,fontWeight:600,color:th.text3,display:'flex',alignItems:'center',justifyContent:'center',gap:5}}><Illus.LockSmIcon/>{sd.p3}</div><PinPad pin={pin} onKey={k=>setPin(p=>p+k)} onDel={()=>setPin(p=>p.slice(0,-1))}/><div style={{padding:'0 20px',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn disabled={pin.length<4} onClick={()=>setStep(3)}>{t.next} <Illus.ChevronRight/></PrimaryBtn><OutlineBtn onClick={()=>{setStep(1);setPin('');}}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    {step===3&&<><div style={{margin:'14px 20px 0',background:th.bgCard,border:`1px solid ${th.borderCard}`,borderRadius:16,overflow:'hidden'}}>
      <div style={{background:th.confirmHeaderBg,borderBottom:`1px solid ${th.borderConfirm}`,padding:'11px 16px',fontSize:13,fontWeight:700,color:th.text1,display:'flex',alignItems:'center',gap:6}}><Illus.CheckSmIcon/>Review Details</div>
      {[[<Illus.UserIcon/>,sd.toLabel,sd.name],[<Illus.SendSmIcon/>,'UPI ID',upi],[<Illus.RupeeIcon/>,sd.amtLabel,<span style={{color:'#8B5CF6',fontSize:18,fontWeight:800}}>₹{amt}</span>]].map(([ic,k,v],i)=>(
        <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'11px 16px',borderBottom:i<2?`1px solid ${th.borderConfirm}`:'none'}}>
          <span style={{fontSize:12,color:th.text3,fontWeight:600,display:'flex',alignItems:'center',gap:5}}>{ic}{k}</span>
          <span style={{fontSize:14,fontWeight:600,color:th.text1}}>{v}</span>
        </div>
      ))}
    </div>
    <div style={{padding:'12px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn onClick={()=>setDone(true)} gradient="linear-gradient(135deg,#059669,#34D399)"><Illus.CheckSmIcon/>{t.confirm}</PrimaryBtn><OutlineBtn onClick={()=>setStep(2)}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    <div style={{height:24}}/>
  </div>);
}

function ReceiveMoney({t,lang}){
  const th=makeTheme(useTheme().dark);
  const [step,setStep]=useState(0);const [reqAmt,setReqAmt]=useState('');const [sent,setSent]=useState(false);const [copied,setCopied]=useState(false);
  const rd=t.receive;const voices=[t.voice.receiveStep1,t.voice.receiveStep2,t.voice.receiveStep3];
  return(<div style={{animation:'slideIn 0.28s ease'}}>
    <VoiceBanner text={voices[step]} lang={lang} t={t}/><WhyLearn why={rd.why} tip={rd.tip} t={t}/><StepProgress steps={rd.steps} current={step} t={t}/>
    {step===0&&<><div style={{display:'flex',flexDirection:'column',alignItems:'center',padding:'16px 20px 8px'}}><div style={{padding:12,background:th.bgCard,borderRadius:20,border:`1px solid rgba(139,92,246,0.25)`,boxShadow:'0 8px 32px rgba(139,92,246,0.1)'}}><Illus.QRFrame/></div><div style={{fontSize:13,color:th.text3,marginTop:10,textAlign:'center'}}>{rd.qrHint}</div></div><div style={{padding:'0 20px'}}><PrimaryBtn onClick={()=>setStep(1)}>{t.next} <Illus.ChevronRight/></PrimaryBtn></div></>}
    {step===1&&<><div style={{margin:'14px 20px 0',background:th.bgCard,border:`1px solid ${th.borderCard}`,borderRadius:16,padding:'16px 20px'}}><div style={{fontSize:11,fontWeight:700,color:th.text3,textTransform:'uppercase',letterSpacing:'0.4px',marginBottom:6}}>{rd.upiLabel}</div><div style={{fontSize:16,fontWeight:700,color:'#8B5CF6'}}>priya@okaxis</div></div><div style={{margin:'10px 20px 0'}}><button onClick={()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);}} style={{width:'100%',padding:'12px',background:'rgba(139,92,246,0.08)',border:'1px solid rgba(139,92,246,0.25)',borderRadius:12,color:'#8B5CF6',fontSize:13,fontWeight:600,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}>{copied?<><Illus.CheckSmIcon/>{rd.copied}</>:<><Illus.CopyIcon/>Copy UPI ID</>}</button></div><div style={{padding:'10px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn onClick={()=>setStep(2)}>{t.next} <Illus.ChevronRight/></PrimaryBtn><OutlineBtn onClick={()=>setStep(0)}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    {step===2&&<><FieldInput label={rd.reqTitle} icon={<Illus.RupeeIcon/>} placeholder="0" value={reqAmt} onChange={v=>{setReqAmt(v);setSent(false);}} type="number"/><div style={{padding:'10px 20px 0',display:'flex',flexDirection:'column',gap:8}}>{sent?<div style={{textAlign:'center',color:'#059669',fontWeight:700,fontSize:14,padding:'8px 0',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}><Illus.CheckSmIcon/>Request Sent!</div>:<PrimaryBtn disabled={!reqAmt} onClick={()=>setSent(true)}><Illus.SendSmIcon/>{rd.reqBtn}</PrimaryBtn>}<OutlineBtn onClick={()=>setStep(1)}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    <div style={{height:24}}/>
  </div>);
}

function ScanPay({t,lang,onBack}){
  const th=makeTheme(useTheme().dark);
  const [step,setStep]=useState(0);const [scanState,setScanState]=useState('scanning');const [amt,setAmt]=useState('');const [pin,setPin]=useState('');const [done,setDone]=useState(false);
  useEffect(()=>{if(step===0&&scanState==='scanning'){const tm=setTimeout(()=>setScanState('scanned'),3000);return()=>clearTimeout(tm);}},[step,scanState]);
  if(done)return<SuccessScreen t={t} lang={lang} voiceText={t.voice.sendSuccess} amount={amt} subtitle={`${t.scan.merchant}: Lakshmi General Store`} onHome={onBack} onAgain={()=>{setStep(0);setScanState('scanning');setAmt('');setPin('');setDone(false);}}/>;
  const voices=[t.voice.scanStep1,t.voice.scanStep2,t.voice.scanStep3];
  return(<div style={{animation:'slideIn 0.28s ease'}}>
    <VoiceBanner text={voices[Math.min(step,2)]} lang={lang} t={t}/><WhyLearn why={t.scan.why} tip={t.scan.tip} t={t}/><StepProgress steps={t.scan.steps} current={step} t={t}/>
    {step===0&&<><div style={{width:220,height:220,margin:'14px auto',position:'relative',borderRadius:20,overflow:'hidden',background:th.scanBg,border:`1px solid rgba(139,92,246,0.25)`}}>
      {scanState==='scanning'&&<><div style={{position:'absolute',left:12,right:12,height:2,background:'linear-gradient(90deg,transparent,#8B5CF6,transparent)',animation:'scanLine 2s ease-in-out infinite'}}/><div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center'}}><span style={{color:th.text4,fontSize:12,textAlign:'center',padding:'0 20px'}}>{t.scan.hint}</span></div></>}
      {scanState==='scanned'&&<div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',height:'100%',gap:10}}><div style={{width:60,height:60,borderRadius:'50%',background:'rgba(52,211,153,0.15)',border:'1px solid rgba(52,211,153,0.4)',display:'flex',alignItems:'center',justifyContent:'center'}}><Illus.CheckCircle/></div><div style={{color:th.text1,fontSize:13,fontWeight:700}}>{t.scan.scanned}</div></div>}
      {['tl','tr','bl','br'].map(c=><div key={c} style={{position:'absolute',width:24,height:24,borderColor:'#8B5CF6',borderStyle:'solid',borderWidth:0,...(c==='tl'?{top:0,left:0,borderTopWidth:2.5,borderLeftWidth:2.5,borderTopLeftRadius:6}:c==='tr'?{top:0,right:0,borderTopWidth:2.5,borderRightWidth:2.5,borderTopRightRadius:6}:c==='bl'?{bottom:0,left:0,borderBottomWidth:2.5,borderLeftWidth:2.5,borderBottomLeftRadius:6}:{bottom:0,right:0,borderBottomWidth:2.5,borderRightWidth:2.5,borderBottomRightRadius:6})}}/>)}
    </div>
    {scanState==='scanning'&&<div style={{textAlign:'center',fontSize:12,color:th.text4,padding:'0 0 8px'}}>{t.scan.scanning}</div>}
    {scanState==='scanned'&&<><div style={{margin:'8px 20px 0',background:'rgba(52,211,153,0.07)',border:'1px solid rgba(52,211,153,0.2)',borderRadius:14,padding:'12px 16px',display:'flex',alignItems:'center',gap:12}}><div style={{width:38,height:38,borderRadius:10,background:'rgba(52,211,153,0.15)',display:'flex',alignItems:'center',justifyContent:'center'}}><Illus.CheckSmIcon/></div><div><div style={{fontSize:15,fontWeight:700,color:th.text1}}>Lakshmi General Store</div><div style={{fontSize:12,color:th.text3}}>Verified · lakshmi@upi</div></div></div><div style={{padding:'10px 20px 0'}}><PrimaryBtn onClick={()=>setStep(1)}>{t.next} <Illus.ChevronRight/></PrimaryBtn></div></>}</>}
    {step===1&&<><FieldInput placeholder="0" value={amt} onChange={setAmt} type="number"/><div style={{padding:'10px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn disabled={!amt} onClick={()=>setStep(2)}>{t.next} <Illus.ChevronRight/></PrimaryBtn><OutlineBtn onClick={()=>setStep(0)}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    {step===2&&<><div style={{textAlign:'center',padding:'12px 20px 0',fontSize:12,fontWeight:600,color:th.text3,display:'flex',alignItems:'center',justifyContent:'center',gap:5}}><Illus.LockSmIcon/>Enter UPI PIN</div><PinPad pin={pin} onKey={k=>setPin(p=>p+k)} onDel={()=>setPin(p=>p.slice(0,-1))}/><div style={{padding:'0 20px',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn disabled={pin.length<4} onClick={()=>setDone(true)} gradient="linear-gradient(135deg,#059669,#34D399)"><Illus.CheckSmIcon/>{t.confirm}</PrimaryBtn><OutlineBtn onClick={()=>{setStep(1);setPin('');}}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    <div style={{height:24}}/>
  </div>);
}

function CheckBalance({t,lang,onBack}){
  const th=makeTheme(useTheme().dark);
  const [step,setStep]=useState(0);const [pin,setPin]=useState('');const bd=t.balance;
  return(<div style={{animation:'slideIn 0.28s ease'}}>
    <VoiceBanner text={step===0?t.voice.balanceStep1:t.voice.balanceStep2} lang={lang} t={t}/><WhyLearn why={bd.why} tip={bd.tip} t={t}/><StepProgress steps={bd.steps} current={step} t={t}/>
    {step===0&&<><div style={{textAlign:'center',padding:'18px 20px 4px'}}><div style={{width:64,height:64,borderRadius:20,background:th.bgVoice,border:`1px solid ${th.borderVoice}`,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 10px'}}><Illus.LockIllus/></div><div style={{fontSize:15,fontWeight:700,color:th.text1}}>{bd.btn}</div><div style={{fontSize:12,color:th.text4,marginTop:3}}>Enter 4–6 digit UPI PIN</div></div><PinPad pin={pin} onKey={k=>setPin(p=>p+k)} onDel={()=>setPin(p=>p.slice(0,-1))}/><div style={{padding:'0 20px'}}><PrimaryBtn disabled={pin.length<4} onClick={()=>setStep(1)}><Illus.EyeIcon th={th}/>{bd.btn}</PrimaryBtn></div></>}
    {step===1&&<><div style={{margin:'16px 20px 0',borderRadius:20,padding:'24px',background:th.dark?'linear-gradient(135deg,rgba(109,40,217,0.2),rgba(79,70,229,0.15))':'linear-gradient(135deg,rgba(109,40,217,0.08),rgba(79,70,229,0.05))',border:`1px solid rgba(139,92,246,0.25)`}}><div style={{fontSize:11,color:th.text4,fontWeight:600,textTransform:'uppercase',letterSpacing:'0.5px',marginBottom:8}}>{bd.label}</div><div style={{fontSize:44,fontWeight:800,color:th.text1,letterSpacing:-1}}>₹8,450<span style={{fontSize:22,opacity:0.6}}>.00</span></div><div style={{fontSize:12,color:th.text4,marginTop:6}}>{bd.updated}</div></div><div style={{padding:'12px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn onClick={()=>{setStep(0);setPin('');}} gradient="linear-gradient(135deg,#059669,#34D399)"><Illus.RepeatIcon/>{t.tryAgain}</PrimaryBtn><OutlineBtn onClick={onBack}><Illus.HomeIcon/>{t.goHome}</OutlineBtn></div></>}
    <div style={{height:24}}/>
  </div>);
}

const BILL_ICONS_MAP={electricity:<Illus.BalanceIcon/>,water:<Illus.ReceiveIcon/>,mobile:<Illus.RechargeIcon/>,internet:<Illus.ScanIcon/>};
function BillPayment({t,lang,onBack}){
  const th=makeTheme(useTheme().dark);
  const [step,setStep]=useState(0);const [bill,setBill]=useState(null);const [consNo,setConsNo]=useState('');const [amt,setAmt]=useState('');const [done,setDone]=useState(false);
  const bd=t.bill;const voices=[t.voice.billStep1,t.voice.billStep2,t.voice.billStep3,t.voice.billStep4];
  if(done)return<SuccessScreen t={t} lang={lang} voiceText={t.voice.sendSuccess} amount={amt} subtitle={`${bd[bill]} Bill Paid`} onHome={onBack} onAgain={()=>{setStep(0);setBill(null);setConsNo('');setAmt('');setDone(false);}}/>;
  return(<div style={{animation:'slideIn 0.28s ease'}}>
    <VoiceBanner text={voices[step]} lang={lang} t={t}/><WhyLearn why={bd.why} tip={bd.tip} t={t}/><StepProgress steps={bd.steps} current={step} t={t}/>
    {step===0&&<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,padding:'14px 20px 0'}}>
      {['electricity','water','mobile','internet'].map(k=>(
        <button key={k} onClick={()=>{setBill(k);setStep(1);}} style={{background:bill===k?'rgba(139,92,246,0.12)':th.bgCard,border:`1px solid ${bill===k?'#8B5CF6':th.borderCard}`,borderRadius:16,padding:'18px 12px',display:'flex',flexDirection:'column',alignItems:'center',gap:8,cursor:'pointer',fontFamily:'inherit',transition:'all 0.2s'}}>
          {BILL_ICONS_MAP[k]}<span style={{fontSize:13,fontWeight:600,color:th.text1}}>{bd[k]}</span>
        </button>
      ))}
    </div>}
    {step===1&&<><FieldInput label={bd.consumerLabel} placeholder="e.g. 123456789" value={consNo} onChange={setConsNo} icon={<Illus.InfoIcon/>}/><div style={{padding:'10px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn disabled={!consNo} onClick={()=>{setAmt('1240');setStep(2);}}>{t.next} <Illus.ChevronRight/></PrimaryBtn><OutlineBtn onClick={()=>setStep(0)}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    {step===2&&<><FieldInput label={bd.amtLabel} icon={<Illus.RupeeIcon/>} placeholder="0" value={amt} onChange={setAmt} type="number"/><div style={{padding:'10px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn disabled={!amt} onClick={()=>setStep(3)}>{t.next} <Illus.ChevronRight/></PrimaryBtn><OutlineBtn onClick={()=>setStep(1)}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    {step===3&&<><div style={{margin:'14px 20px 0',background:th.bgCard,border:`1px solid ${th.borderCard}`,borderRadius:16,overflow:'hidden'}}>
      {[['Bill Type',bd[bill]],['Consumer No.',consNo],['Amount',`₹${amt}`]].map(([k,v],i)=>(
        <div key={i} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'11px 16px',borderBottom:i<2?`1px solid ${th.borderConfirm}`:'none'}}>
          <span style={{fontSize:12,color:th.text3,fontWeight:600}}>{k}</span>
          <span style={{fontSize:14,fontWeight:600,color:k==='Amount'?'#8B5CF6':th.text1}}>{v}</span>
        </div>
      ))}
    </div>
    <div style={{padding:'12px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn onClick={()=>setDone(true)} gradient="linear-gradient(135deg,#059669,#34D399)">{bd.payBtn}</PrimaryBtn><OutlineBtn onClick={()=>setStep(2)}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    <div style={{height:24}}/>
  </div>);
}

const OPERATORS=['Jio','Airtel','Vi','BSNL'];
const PLANS=[{price:179,validity:'28 days',data:'2GB/day'},{price:299,validity:'28 days',data:'3GB/day'},{price:666,validity:'84 days',data:'2GB/day'}];
function Recharge({t,lang,onBack}){
  const th=makeTheme(useTheme().dark);
  const [step,setStep]=useState(0);const [num,setNum]=useState('');const [op,setOp]=useState(null);const [plan,setPlan]=useState(null);const [done,setDone]=useState(false);
  const rd=t.recharge;
  if(done)return<SuccessScreen t={t} lang={lang} voiceText={t.voice.sendSuccess} amount={plan!==null?PLANS[plan].price:''} subtitle={`${num} · ${op}`} onHome={onBack} onAgain={()=>{setStep(0);setNum('');setOp(null);setPlan(null);setDone(false);}}/>;
  return(<div style={{animation:'slideIn 0.28s ease'}}>
    <VoiceBanner text={[t.voice.rechargeStep1,t.voice.rechargeStep2,t.voice.rechargeStep3][step]} lang={lang} t={t}/><WhyLearn why={rd.why} tip={rd.tip} t={t}/><StepProgress steps={rd.steps} current={step} t={t}/>
    {step===0&&<><FieldInput label={rd.numLabel} placeholder="10-digit mobile number" value={num} onChange={setNum} type="tel" icon={<Illus.RechargeIcon/>}/><div style={{padding:'10px 20px 0'}}><PrimaryBtn disabled={num.length<10} onClick={()=>setStep(1)}>{t.next} <Illus.ChevronRight/></PrimaryBtn></div></>}
    {step===1&&<><div style={{padding:'14px 20px 0'}}><div style={{fontSize:12,fontWeight:600,color:th.text3,marginBottom:10}}>{rd.opLabel}</div><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{OPERATORS.map(o=><button key={o} onClick={()=>setOp(o)} style={{flex:1,minWidth:64,padding:'11px 8px',border:`1px solid ${op===o?'#8B5CF6':th.borderCard}`,borderRadius:11,background:op===o?'rgba(139,92,246,0.12)':th.bgCard,color:op===o?'#8B5CF6':th.text3,fontSize:13,fontWeight:700,cursor:'pointer',transition:'all 0.18s'}}>{o}</button>)}</div></div><div style={{padding:'10px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn disabled={!op} onClick={()=>setStep(2)}>{t.next} <Illus.ChevronRight/></PrimaryBtn><OutlineBtn onClick={()=>setStep(0)}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    {step===2&&<><div style={{padding:'14px 20px 0',display:'flex',flexDirection:'column',gap:8}}>{PLANS.map((p,i)=>(
      <button key={i} onClick={()=>setPlan(i)} style={{background:plan===i?'rgba(139,92,246,0.08)':th.bgCard,border:`1px solid ${plan===i?'#8B5CF6':th.borderCard}`,borderRadius:14,padding:'14px 16px',display:'flex',alignItems:'center',justifyContent:'space-between',cursor:'pointer',transition:'all 0.2s',fontFamily:'inherit'}}>
        <div style={{textAlign:'left'}}><div style={{fontSize:20,fontWeight:800,color:'#8B5CF6'}}>₹{p.price}</div><div style={{fontSize:11,color:th.text3,marginTop:2}}>{rd.validity}: {p.validity} · {rd.data}: {p.data}</div></div>
        <div style={{width:26,height:26,borderRadius:'50%',background:'#34D399',display:'flex',alignItems:'center',justifyContent:'center',opacity:plan===i?1:0,transition:'all 0.2s'}}><Illus.CheckSmIcon/></div>
      </button>
    ))}</div><div style={{padding:'10px 20px 0',display:'flex',flexDirection:'column',gap:8}}><PrimaryBtn disabled={plan===null} onClick={()=>setDone(true)} gradient="linear-gradient(135deg,#059669,#34D399)">{rd.btn}</PrimaryBtn><OutlineBtn onClick={()=>setStep(1)}><Illus.ChevronLeft/>{t.back}</OutlineBtn></div></>}
    <div style={{height:24}}/>
  </div>);
}

function Safety({t,lang,onBack}){
  const th=makeTheme(useTheme().dark);
  const [step,setStep]=useState(0);const sd=t.safety;const tip=sd.tips[step];
  const SAFE_COLORS=['#8B5CF6','#34D399','#FB923C','#F472B6','#FBBF24','#60A5FA'];
  return(<div style={{animation:'slideIn 0.28s ease'}}>
    <VoiceBanner text={tip?`${tip.title}. ${tip.desc}`:t.voice.safetyWelcome} lang={lang} t={t}/><WhyLearn why={sd.why} tip={sd.tip} t={t}/><StepProgress steps={sd.steps} current={step} t={t}/>
    {tip&&<div style={{margin:'14px 20px 0',background:th.bgCard,border:`1px solid ${SAFE_COLORS[step]}30`,borderRadius:20,padding:'24px 20px',animation:'fadeUp 0.3s ease'}}>
      <div style={{width:56,height:56,borderRadius:16,background:`${SAFE_COLORS[step]}18`,border:`1px solid ${SAFE_COLORS[step]}35`,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px'}}>
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke={SAFE_COLORS[step]} strokeWidth="2" strokeLinecap="round">
          {step===0?<><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>:step===1?<><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>:step===2?<><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>:step===3?<><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72"/><line x1="1" y1="1" x2="23" y2="23"/></>:step===4?<><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></>:<><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></>}
        </svg>
      </div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:700,color:th.text1,textAlign:'center',marginBottom:12}}>{tip.title}</div>
      <div style={{fontSize:14,color:th.text3,lineHeight:1.8,textAlign:'center'}}>{tip.desc}</div>
    </div>}
    <div style={{height:14}}/>
    <div style={{display:'flex',gap:10,padding:'0 20px'}}>
      {step>0&&<OutlineBtn onClick={()=>setStep(s=>s-1)} style={{flex:0,padding:'14px 18px'}}><Illus.ChevronLeft/></OutlineBtn>}
      {step<sd.tips.length-1
        ?<PrimaryBtn onClick={()=>setStep(s=>s+1)} gradient={`linear-gradient(135deg,${SAFE_COLORS[step]},${SAFE_COLORS[(step+1)%SAFE_COLORS.length]})`} style={{flex:1}}>{t.nextLesson} <Illus.ChevronRight/></PrimaryBtn>
        :<PrimaryBtn onClick={onBack} gradient="linear-gradient(135deg,#059669,#34D399)" style={{flex:1}}><Illus.CheckSmIcon/>All Done!</PrimaryBtn>
      }
    </div>
    <div style={{height:24}}/>
  </div>);
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
const MOD_KEYS=['send','receive','scan','balance','bill','recharge','safety'];
function Home({t,lang,onSelect,userName}){
  const th=makeTheme(useTheme().dark);
  return(<div style={{animation:'fadeUp 0.4s ease'}}>
    <VoiceBanner text={t.voice.welcome} lang={lang} t={t}/>
    <div style={{padding:'20px 20px 10px'}}>
      <div style={{fontSize:11,fontWeight:600,color:th.text4,textTransform:'uppercase',letterSpacing:'0.7px',marginBottom:3}}>{t.menuLabel}</div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:th.text1}}>{t.learnToday}</div>
    </div>
    <div style={{display:'flex',flexDirection:'column',gap:8,padding:'0 16px'}}>
      {MOD_KEYS.map(key=>{
        const m=t.modules[key];const mc=COMMON_MOD_COLORS[key];
        return(<button key={key} onClick={()=>{speak(t.voice[key],lang);setTimeout(()=>onSelect(key),500);}}
          style={{display:'flex',alignItems:'center',gap:14,padding:'16px 18px',background:th.bgCard,border:`1px solid ${th.border}`,borderRadius:16,cursor:'pointer',textAlign:'left',fontFamily:'inherit',transition:'all 0.22s'}}
          onMouseEnter={e=>{e.currentTarget.style.background=th.bgCardHov;e.currentTarget.style.borderColor='rgba(139,92,246,0.3)';e.currentTarget.style.transform='translateX(3px)';}}
          onMouseLeave={e=>{e.currentTarget.style.background=th.bgCard;e.currentTarget.style.borderColor=th.border;e.currentTarget.style.transform='translateX(0)';}}>
          <div style={{width:46,height:46,borderRadius:13,background:`${mc}14`,border:`1px solid ${mc}30`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>{MOD_ICONS[key]}</div>
          <div style={{flex:1}}><div style={{fontSize:14,fontWeight:700,color:th.text1,marginBottom:2}}>{m.name}</div><div style={{fontSize:11,color:th.text4,lineHeight:1.4}}>{m.desc}</div></div>
          <div style={{color:th.text4,flexShrink:0,display:'flex'}}><Illus.ChevronRight/></div>
        </button>);
      })}
    </div>
    <div style={{height:32}}/>
  </div>);
}

// ─── LANGUAGE SCREEN ─────────────────────────────────────────────────────────
const LANGS=[
  {code:'en',abbr:'EN',name:'English',   native:'English'},
  {code:'hi',abbr:'HI',name:'Hindi',     native:'हिंदी'},
  {code:'ta',abbr:'TA',name:'Tamil',     native:'தமிழ்'},
  {code:'te',abbr:'TE',name:'Telugu',    native:'తెలుగు'},
  {code:'kn',abbr:'KN',name:'Kannada',   native:'ಕನ್ನಡ'},
  {code:'ml',abbr:'ML',name:'Malayalam', native:'മലയാളം'},
];
function LanguageScreen({onSelect,dark,onToggleTheme}){
  const th=makeTheme(dark);
  return(<div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',background:th.bgLang,padding:'40px 28px 32px',minHeight:'100vh',position:'relative',overflow:'hidden'}}>
    <div style={{position:'absolute',top:40,right:-40,width:260,height:260,borderRadius:'50%',background:th.radial1,pointerEvents:'none'}}/>
    <div style={{position:'absolute',bottom:60,left:-40,width:200,height:200,borderRadius:'50%',background:th.radial2,pointerEvents:'none'}}/>
    <button onClick={onToggleTheme} style={{position:'absolute',top:20,right:20,background:th.bgCard,border:`1px solid ${th.border}`,borderRadius:10,padding:'7px 12px',color:th.text1,fontSize:12,fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',gap:6,fontFamily:'inherit'}}>
      {dark?<><Illus.SunIcon/>{th.dark?'Light':'Dark'}</>:<><Illus.MoonIcon/>{th.dark?'Light':'Dark'}</>}
    </button>
    <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',width:'100%',maxWidth:340,animation:'fadeUp 0.5s ease'}}>
      <div style={{marginBottom:16}}><Illus.WomanHero/></div>
      <div style={{fontFamily:"'Playfair Display',serif",fontSize:28,fontWeight:800,color:th.text1,marginBottom:4,textAlign:'center'}}>{T.en.appName}</div>
      <div style={{fontSize:13,color:th.text3,marginBottom:28,textAlign:'center',lineHeight:1.6,maxWidth:220}}>{T.en.tagline}</div>
      <div style={{width:'100%'}}>
        <div style={{fontSize:11,fontWeight:600,color:th.text4,textAlign:'center',marginBottom:12,textTransform:'uppercase',letterSpacing:'0.5px'}}>{T.en.chooseLanguage}</div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
          {LANGS.map(l=>(
            <button key={l.code} onClick={()=>onSelect(l.code)} style={{display:'flex',alignItems:'center',gap:10,padding:'13px 14px',background:th.bgCard,border:`1px solid ${th.border}`,borderRadius:14,cursor:'pointer',fontFamily:'inherit',transition:'all 0.2s',textAlign:'left'}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(139,92,246,0.4)';e.currentTarget.style.background=th.bgCardHov;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=th.border;e.currentTarget.style.background=th.bgCard;}}>
              <div style={{width:36,height:36,borderRadius:'50%',background:'rgba(139,92,246,0.12)',border:'1px solid rgba(139,92,246,0.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:10,fontWeight:800,color:'#8B5CF6',flexShrink:0,letterSpacing:'0.3px'}}>{l.abbr}</div>
              <div><div style={{fontSize:13,fontWeight:700,color:th.text1}}>{l.name}</div><div style={{fontSize:10,color:th.text4,marginTop:1}}>{l.native}</div></div>
            </button>
          ))}
        </div>
      </div>
      <div style={{marginTop:22,display:'flex',alignItems:'center',gap:6}}>
        {[0,1,2].map(i=><Illus.StarIcon key={i}/>)}
        <span style={{fontSize:11,color:th.text4,marginLeft:4}}>Empowering women through digital learning</span>
      </div>
    </div>
  </div>);
}

// ─── AUTH SCREEN ─────────────────────────────────────────────────────────────
function AuthScreen({lang,onAuth,dark,onToggleTheme}){
  const th=makeTheme(dark);const t=T[lang]||T.en;
  const [mode,setMode]=useState('signin');const [name,setName]=useState('');const [phone,setPhone]=useState('');const [pw,setPw]=useState('');const [cpw,setCpw]=useState('');const [showPw,setShowPw]=useState(false);const [loading,setLoading]=useState(false);const [err,setErr]=useState('');
  const handleSubmit=()=>{
    setErr('');
    if(mode==='signup'){if(!name.trim()){setErr('Please enter your name.');return;}if(phone.length<10){setErr('Enter a valid 10-digit phone number.');return;}if(pw.length<4){setErr('Password must be at least 4 characters.');return;}if(pw!==cpw){setErr('Passwords do not match.');return;}}
    else{if(!phone.trim()||!pw.trim()){setErr('Please fill in all fields.');return;}}
    setLoading(true);setTimeout(()=>{setLoading(false);onAuth({name:name||'Priya',phone,mode});},1200);
  };
  const iconFill=th.text3;
  const PhoneIco=<svg viewBox="0 0 20 20" width="18" height="18" fill={iconFill}><path d="M2 3a1 1 0 0 1 1-1h2.153a1 1 0 0 1 .986.836l.74 4.435a1 1 0 0 1-.54 1.06l-1.548.773a11.037 11.037 0 0 0 6.105 6.105l.774-1.548a1 1 0 0 1 1.059-.54l4.435.74a1 1 0 0 1 .836.986V17a1 1 0 0 1-1 1h-2C7.82 18 2 12.18 2 5V3z"/></svg>;
  const UserIco=<svg viewBox="0 0 20 20" width="18" height="18" fill={iconFill}><path d="M10 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4.42 0-8 1.79-8 4v1h16v-1c0-2.21-3.58-4-8-4z"/></svg>;
  const LockIco=<svg viewBox="0 0 20 20" width="18" height="18" fill={iconFill}><path fillRule="evenodd" d="M5 9V7a5 5 0 0 1 10 0v2a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2zm8-2v2H7V7a3 3 0 0 1 6 0z" clipRule="evenodd"/></svg>;
  return(
    <div style={{flex:1,display:'flex',flexDirection:'column',minHeight:'100vh',background:th.bgAuth,position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:-60,right:-60,width:280,height:280,borderRadius:'50%',background:th.radial1,pointerEvents:'none'}}/>
      <div style={{position:'absolute',bottom:-40,left:-40,width:220,height:220,borderRadius:'50%',background:th.radial2,pointerEvents:'none'}}/>
      <button onClick={onToggleTheme} style={{position:'absolute',top:16,right:16,zIndex:10,background:th.bgCard,border:`1px solid ${th.border}`,borderRadius:10,padding:'7px 12px',color:th.text1,fontSize:12,fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',gap:6,fontFamily:'inherit'}}>
        {dark?<><Illus.SunIcon/>Light</>:<><Illus.MoonIcon/>Dark</>}
      </button>
      <div style={{padding:'52px 28px 0',display:'flex',flexDirection:'column',alignItems:'center',position:'relative',zIndex:1}}>
        <div style={{marginBottom:12}}><Illus.SignInIllus/></div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:24,fontWeight:800,color:th.text1,textAlign:'center'}}>{mode==='signin'?t.signIn:t.signUp}</div>
        <div style={{fontSize:13,color:th.text3,marginTop:4,textAlign:'center'}}>{mode==='signin'?'Welcome back to Shakti Pay':'Start your learning journey'}</div>
      </div>
      <div style={{flex:1,padding:'24px 24px 24px',position:'relative',zIndex:1,overflowY:'auto'}}>
        {mode==='signup'&&<AuthInput label={t.nameLabel} value={name} onChange={setName} placeholder="Your name" icon={UserIco} th={th}/>}
        <AuthInput label={t.phoneLabel} value={phone} onChange={setPhone} placeholder="10-digit mobile number" type="tel" icon={PhoneIco} th={th}/>
        <AuthInput label={t.passwordLabel} value={pw} onChange={setPw} placeholder="••••••••" type={showPw?'text':'password'} icon={LockIco} th={th} right={<div onClick={()=>setShowPw(s=>!s)}><Illus.EyeIcon open={showPw} th={th}/></div>}/>
        {mode==='signup'&&<AuthInput label={t.confirmPwLabel} value={cpw} onChange={setCpw} placeholder="••••••••" type={showPw?'text':'password'} icon={LockIco} th={th}/>}
        {mode==='signin'&&<div style={{textAlign:'right',marginBottom:8}}><button onClick={()=>{}} style={{background:'none',border:'none',color:'#8B5CF6',fontSize:12,fontWeight:600,cursor:'pointer'}}>{t.forgotPw}</button></div>}
        {err&&<div style={{background:'rgba(239,68,68,0.08)',border:'1px solid rgba(239,68,68,0.2)',borderRadius:10,padding:'10px 14px',fontSize:13,color:'#EF4444',marginBottom:12}}>{err}</div>}
        <PrimaryBtn onClick={handleSubmit} style={{marginBottom:12}}>
          {loading?<svg width="20" height="20" viewBox="0 0 24 24" style={{animation:'spin 0.8s linear infinite'}}><circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" fill="none"/><path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round"/></svg>:mode==='signin'?t.signInBtn:t.signUpBtn}
        </PrimaryBtn>
        <div style={{display:'flex',alignItems:'center',gap:10,margin:'4px 0 14px'}}><div style={{flex:1,height:1,background:th.divider}}/><span style={{fontSize:12,color:th.orColor,whiteSpace:'nowrap'}}>{t.orWith}</span><div style={{flex:1,height:1,background:th.divider}}/></div>
        <button onClick={()=>onAuth({name:'Priya',phone:'',mode:'google'})} style={{width:'100%',padding:'13px',background:th.bgCard,border:`1px solid ${th.border}`,borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',gap:10,cursor:'pointer',color:th.text3,fontSize:14,fontWeight:600,fontFamily:'inherit',transition:'all 0.2s'}}
          onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(139,92,246,0.3)';}}
          onMouseLeave={e=>{e.currentTarget.style.borderColor=th.border;}}><Illus.GoogleIcon/>Google</button>
        <div style={{textAlign:'center',marginTop:18,fontSize:13,color:th.text3}}>
          {mode==='signin'?t.noAccount:t.haveAccount}{' '}
          <button onClick={()=>{setMode(m=>m==='signin'?'signup':'signin');setErr('');}} style={{background:'none',border:'none',color:'#8B5CF6',fontWeight:700,cursor:'pointer',fontSize:13}}>
            {mode==='signin'?t.signUp:t.signIn}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── PIN LOCK ─────────────────────────────────────────────────────────────────
function PinLock({t,userName,onUnlock,dark}){
  const th=makeTheme(dark);
  const [pin,setPin]=useState('');const [err,setErr]=useState(false);
  const handleKey=(k)=>{
    if(pin.length>=4)return;const np=pin+k;setPin(np);
    if(np.length===4){if(np==='1234'){setTimeout(()=>onUnlock(),300);}else{setErr(true);setTimeout(()=>{setPin('');setErr(false);},700);}}
  };
  return(
    <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:'100vh',background:th.bgPin,padding:'40px 24px',position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:-80,right:-80,width:300,height:300,borderRadius:'50%',background:th.radial1,pointerEvents:'none'}}/>
      <div style={{animation:'fadeUp 0.4s ease',display:'flex',flexDirection:'column',alignItems:'center',width:'100%',maxWidth:340}}>
        <div style={{marginBottom:18}}><Illus.LockIllus/></div>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:800,color:th.text1,marginBottom:6}}>{t.pinTitle}</div>
        <div style={{fontSize:13,color:th.text3,marginBottom:4,textAlign:'center'}}>{t.pinSubtitle}</div>
        <div style={{fontSize:12,color:th.text4,marginBottom:8}}>priya@shakti · {userName}</div>
        {err&&<div style={{background:'rgba(239,68,68,0.1)',border:'1px solid rgba(239,68,68,0.2)',borderRadius:10,padding:'7px 14px',fontSize:12,color:'#EF4444',marginBottom:8,animation:'fadeIn 0.2s ease'}}>Incorrect PIN. Try again.</div>}
        <div style={{display:'flex',justifyContent:'center',gap:14,padding:'14px 20px 6px'}}>
          {Array.from({length:4}).map((_,i)=>(
            <div key={i} style={{width:14,height:14,borderRadius:'50%',transition:'all 0.2s',background:i<pin.length?(err?'#EF4444':'#8B5CF6'):th.borderStep,transform:i<pin.length?'scale(1.2)':'scale(1)',boxShadow:i<pin.length&&!err?'0 0 8px rgba(139,92,246,0.5)':'none'}}/>
          ))}
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8,padding:'6px 24px 12px',width:'100%'}}>
          {['1','2','3','4','5','6','7','8','9','','0','del'].map((k,i)=>{
            if(k==='')return<div key={i}/>;
            if(k==='del')return<button key={i} onClick={()=>setPin(p=>p.slice(0,-1))} style={{height:56,background:th.bgKeypadDel,border:`1px solid ${th.borderKeypad}`,borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'}}><Illus.BackspaceIcon th={th}/></button>;
            return<button key={i} onClick={()=>handleKey(k)} style={{height:56,background:th.bgKeypad,border:`1px solid ${th.borderKeypad}`,borderRadius:12,fontSize:22,fontWeight:600,color:th.text1,cursor:'pointer'}}>{k}</button>;
          })}
        </div>
        <div style={{fontSize:11,color:th.text4,marginTop:4}}>(Demo PIN: 1234)</div>
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [flow, setFlow] = useState('lang');
  const [lang, setLang] = useState(null);
  const [user, setUser] = useState(null);
  const [screen, setScreen] = useState('home');
  const [dark, setDark] = useState(true);

  const t = lang ? (T[lang]||T.en) : T.en;
  const th = makeTheme(dark);
  const isHome = screen === 'home';

  const handleLang = (l) => { setLang(l); setFlow('auth'); };
  const handleAuth = ({name, phone, mode}) => {
    const u = {name: name||'Priya', phone};
    setUser(u);
    sessionStorage.setItem('shakti_user', JSON.stringify(u));
    setFlow(mode==='signup' ? 'home' : 'pinlock');
  };
  const handleUnlock = () => setFlow('home');
  const toggleTheme = () => setDark(d => !d);

  const SCREENS = {
    home:     <Home t={t} lang={lang} onSelect={setScreen} userName={user?.name}/>,
    send:     <SendMoney t={t} lang={lang} onBack={()=>setScreen('home')}/>,
    receive:  <ReceiveMoney t={t} lang={lang} onBack={()=>setScreen('home')}/>,
    scan:     <ScanPay t={t} lang={lang} onBack={()=>setScreen('home')}/>,
    balance:  <CheckBalance t={t} lang={lang} onBack={()=>setScreen('home')}/>,
    bill:     <BillPayment t={t} lang={lang} onBack={()=>setScreen('home')}/>,
    recharge: <Recharge t={t} lang={lang} onBack={()=>setScreen('home')}/>,
    safety:   <Safety t={t} lang={lang} onBack={()=>setScreen('home')}/>,
  };
  const modName = t.modules[screen]?.name || '';

  return (
    <ThemeCtx.Provider value={{dark}}>
      <style>{css}</style>
      <div style={{maxWidth:420,minHeight:'100vh',margin:'0 auto',background:th.bg,display:'flex',flexDirection:'column',overflow:'hidden',position:'relative'}}>

        {flow==='lang' && <LanguageScreen onSelect={handleLang} dark={dark} onToggleTheme={toggleTheme}/>}
        {flow==='auth' && <AuthScreen lang={lang} onAuth={handleAuth} dark={dark} onToggleTheme={toggleTheme}/>}
        {flow==='pinlock' && <PinLock t={t} userName={user?.name||'Priya'} onUnlock={handleUnlock} dark={dark}/>}

        {flow==='home' && <>
          {/* HEADER */}
          <div style={{background:th.bgHeader,borderBottom:`1px solid ${th.border}`,position:'sticky',top:0,zIndex:10}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'13px 18px'}}>
              {!isHome
                ? <button onClick={()=>setScreen('home')} style={{width:36,height:36,borderRadius:10,background:th.bgCard,border:`1px solid ${th.border}`,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:th.text1}}><Illus.ChevronLeft/></button>
                : <div style={{display:'flex',alignItems:'center',gap:8}}>
                    <div style={{width:34,height:34,borderRadius:10,background:'linear-gradient(135deg,#6D28D9,#8B5CF6)',display:'flex',alignItems:'center',justifyContent:'center'}}>
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none"><path d="M12 4C12 4 18 8 18 13 18 17 15 20 12 21 9 20 6 17 6 13 6 8 12 4Z" fill="white" opacity="0.9"/><path d="M10 13 L12 10 L14 13 L13 13 L13 18 L11 18 L11 13Z" fill="white"/></svg>
                    </div>
                    <div>
                      <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,fontWeight:700,color:th.text1,lineHeight:1}}>{t.appName}</div>
                      <div style={{fontSize:10,color:th.text4,marginTop:1}}>{t.greeting}, {user?.name||'Priya'}</div>
                    </div>
                  </div>
              }
              {!isHome && <div style={{fontFamily:"'Playfair Display',serif",fontSize:15,fontWeight:700,color:th.text1}}>{modName}</div>}
              <div style={{display:'flex',alignItems:'center',gap:6}}>
                <button onClick={toggleTheme} style={{width:34,height:34,borderRadius:9,background:th.bgCard,border:`1px solid ${th.border}`,cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',color:th.text1,transition:'all 0.2s'}}>
                  {dark?<Illus.SunIcon/>:<Illus.MoonIcon/>}
                </button>
                <button onClick={()=>setFlow('lang')} style={{background:'rgba(139,92,246,0.1)',border:'1px solid rgba(139,92,246,0.25)',borderRadius:8,padding:'5px 10px',color:'#8B5CF6',fontSize:11,fontWeight:700,cursor:'pointer',display:'flex',alignItems:'center',gap:4}}>
                  <Illus.GlobeIcon/>{t.switchLang}
                </button>
              </div>
            </div>
          </div>
          {/* SCROLL AREA */}
          <div style={{flex:1,overflowY:'auto',paddingBottom:24}}>
            {SCREENS[screen]||SCREENS.home}
          </div>
        </>}

      </div>
    </ThemeCtx.Provider>
  );
}