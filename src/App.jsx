import { useState, useEffect, useRef, useCallback } from "react";
import foodsData from "./foods.json";

// ─── SVG Icon Components ──────────────────────────────────────────────────────
const Ic = {
  // ナビ：フォーク＆ナイフ
  Today: ({ size=24, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/>
      <path d="M7 2v20"/>
      <path d="M21 15V2a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/>
    </svg>
  ),
  // ナビ：体重計シルエット
  Body: ({ size=24, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="18" rx="4"/>
      <path d="M8 12l3 3 5-5"/>
      <path d="M7 19h10"/>
    </svg>
  ),
  // ナビ：棒グラフ
  History: ({ size=24, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="12" width="4" height="10" rx="1"/>
      <rect x="10" y="6" width="4" height="16" rx="1"/>
      <rect x="17" y="2" width="4" height="20" rx="1"/>
    </svg>
  ),
  // ナビ：虫眼鏡
  Search: ({ size=24, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7"/>
      <line x1="21" y1="21" x2="16.65" y2="16.65"/>
    </svg>
  ),
  // プロフィール：ユーザー
  User: ({ size=18, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  // 設定：スライダー
  Settings: ({ size=18, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="6" x2="20" y2="6"/>
      <line x1="4" y1="12" x2="20" y2="12"/>
      <line x1="4" y1="18" x2="20" y2="18"/>
      <circle cx="8" cy="6" r="2" fill="currentColor" stroke="none"/>
      <circle cx="16" cy="12" r="2" fill="currentColor" stroke="none"/>
      <circle cx="10" cy="18" r="2" fill="currentColor" stroke="none"/>
    </svg>
  ),
  // 炎：消費カロリー
  Flame: ({ size=18, color="#E31837" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
      <path d="M12 2C9 7 6 9.5 6 14a6 6 0 0012 0c0-2.5-1-5-3-7-0.5 2-1.5 3-3 3.5C13 9 12 5.5 12 2z"/>
      <path d="M12 18a2 2 0 01-2-2c0-1.5 1-2.5 2-3 1 .5 2 1.5 2 3a2 2 0 01-2 2z" fill="white" opacity="0.6"/>
    </svg>
  ),
  // 靴：歩数
  Shoe: ({ size=18, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 18h16a2 2 0 002-2l-1-9a2 2 0 00-2-2H9L6 9H4a2 2 0 00-2 2v5a2 2 0 002 2z"/>
      <path d="M9 5v4m3-3v3"/>
    </svg>
  ),
  // 上昇トレンド
  TrendUp: ({ size=22, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
      <polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
  // 下降トレンド
  TrendDown: ({ size=22, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
      <polyline points="17 18 23 18 23 12"/>
    </svg>
  ),
  // 体重計（ボディトレンド用）
  Scale: ({ size=22, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3a9 9 0 110 18A9 9 0 0112 3z"/>
      <path d="M12 8v5l3 3"/>
      <path d="M3 12h1M20 12h1M12 3v1M12 20v1"/>
    </svg>
  ),
  // チャット吹き出し
  Chat: ({ size=16, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
    </svg>
  ),
  // 警告トライアングル
  Warn: ({ size=16, color="#E31837" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="12" cy="17" r="1" fill="white"/>
    </svg>
  ),
  // ターゲット
  Target: ({ size=16, color="#7c3aed" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="6"/>
      <circle cx="12" cy="12" r="2" fill={color} stroke="none"/>
    </svg>
  ),
  // チェックマーク
  Check: ({ size=16, color="#c49a00" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5"/>
    </svg>
  ),
  // カメラ
  Camera: ({ size=16, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
      <circle cx="12" cy="13" r="4"/>
    </svg>
  ),
  // データベース
  DB: ({ size=16, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  ),
  // 鉛筆
  Edit: ({ size=16, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
    </svg>
  ),
  // カート
  Cart: ({ size=16, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"/>
      <circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/>
    </svg>
  ),
  // スマホ
  Phone: ({ size=16, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2"/>
      <circle cx="12" cy="18" r="1" fill="currentColor"/>
    </svg>
  ),
  // 統計チャート（BMR用）
  Stats: ({ size=16, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
      <line x1="2" y1="20" x2="22" y2="20"/>
    </svg>
  ),
  // 筋肉（ワークアウト）
  Workout: ({ size=18, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 4v6a6 6 0 0012 0V4"/>
      <line x1="6" y1="4" x2="2" y2="4"/>
      <line x1="22" y1="4" x2="18" y2="4"/>
      <line x1="6" y1="10" x2="2" y2="10"/>
      <line x1="22" y1="10" x2="18" y2="10"/>
      <line x1="12" y1="16" x2="12" y2="21"/>
      <line x1="9" y1="21" x2="15" y2="21"/>
    </svg>
  ),
  // プラスボタン
  Plus: ({ size=18, color="currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19"/>
      <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  ),
};

import {
  PieChart, Pie, Cell,
  BarChart, Bar,
  LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid,
} from "recharts";

// ─── Food DB (外部JSONから読み込み)
const FOOD_DB = foodsData.foods;

const MEALS = ["朝食", "昼食", "夕食", "間食"];
const TODAY = new Date().toISOString().split("T")[0];

// ── Gold's Gym カラーパレット ──────────────────────────────────────────────────
const C = {
  protein: "#0ea5e9", fat: "#f97316",   carbs: "#16a34a", weight: "#111111",
  bg: "#F5C400",      card: "#FFFFFF",  border: "#e0c000",
  text: "#111111",    muted: "#6b5a00", orange: "#ea580c", red: "#cc0000",
  accent: "#111111",  yellow: "#F5C400",
};

const toKcal = (p, f, c) => +(p * 4 + f * 9 + c * 4).toFixed(0);

const calcBMR = ({ weight, height, age, sex }) => {
  if (!weight || !height || !age) return 0;
  const base = 10 * +weight + 6.25 * +height - 5 * +age;
  return Math.round(sex === "female" ? base - 161 : base + 5);
};

const ACTIVITY_OPTIONS = [
  { label: "ほぼ座り仕事", value: 1.2 },
  { label: "軽い運動(週1-3)", value: 1.375 },
  { label: "中程度の運動(週3-5)", value: 1.55 },
  { label: "ハードな運動(週6-7)", value: 1.725 },
  { label: "超ハード/肉体労働", value: 1.9 },
];

const stepsToKcal = (steps, weight = 65) => Math.round(steps * 0.04 * (weight / 65));

// ─── Body trend calculation ───────────────────────────────────────────────────
// 7700 kcal ≈ 1kg of body fat
function calcBodyTrend(balance) {
  // balance = intake - totalBurn (kcal/day)
  const kgPerWeek = (balance * 7) / 7700;
  const kgPerMonth = (balance * 30) / 7700;

  if (balance > 300) {
    return {
      level: "gain",
      label: "体重増加傾向",
      icon: "trend-up",
      color: C.red,
      bg: "#fff0f0",
      border: C.red,
      kgPerWeek,
      kgPerMonth,
      message: `このペースが続くと週+${kgPerWeek.toFixed(2)}kg、月+${kgPerMonth.toFixed(1)}kg増加します`,
    };
  } else if (balance < -300) {
    return {
      level: "loss",
      label: "体重減少傾向",
      icon: "trend-down",
      color: C.accent,
      bg: "#eff6ff",
      border: "#1d4ed8",
      kgPerWeek,
      kgPerMonth,
      message: `このペースが続くと週${kgPerWeek.toFixed(2)}kg、月${kgPerMonth.toFixed(1)}kg減少します`,
    };
  } else if (balance > 100) {
    return {
      level: "slight-gain",
      label: "やや増加傾向",
      icon: "slight-up",
      color: C.yellow,
      bg: "#fff8e0",
      border: "#e0c000",
      kgPerWeek,
      kgPerMonth,
      message: `わずかなカロリー余剰（+${balance}kcal/日）。意識して運動しましょう`,
    };
  } else if (balance < -100) {
    return {
      level: "slight-loss",
      label: "やや減少傾向",
      icon: "slight-down",
      color: "#F5C400",
      bg: "#eff6ff",
      border: "#1d4ed8",
      kgPerWeek,
      kgPerMonth,
      message: `良いペースで減量中（${balance}kcal/日）。筋肉量維持のためタンパク質を意識して`,
    };
  } else {
    return {
      level: "maintain",
      label: "体重維持",
      icon: "maintain",
      color: "#c49a00",
      bg: "#fff8e0",
      border: "#e0c000",
      kgPerWeek: 0,
      kgPerMonth: 0,
      message: `摂取と消費のバランスが取れています（差分${balance > 0 ? "+" : ""}${balance}kcal/日）`,
    };
  }
}

// ─── Storage ──────────────────────────────────────────────────────────────────
const load = async (key) => {
  try { const r = await window.storage.get(key); return r ? JSON.parse(r.value) : null; } catch { return null; }
};
const save = async (key, val) => {
  try { await window.storage.set(key, JSON.stringify(val)); } catch {}
};

// ─── Advice generator ─────────────────────────────────────────────────────────
function generateAdvice({ intake, bmr, activityFactor, stepsKcal, workoutKcal, weightGoal, currentWeight, weightGoalDate }) {
  const tdee = Math.round(bmr * activityFactor);
  const totalBurn = tdee + stepsKcal + workoutKcal;
  const balance = intake - totalBurn;
  const tips = [], warnings = [];
  let goalContext = "";

  if (weightGoal && currentWeight && weightGoalDate) {
    const days = Math.max(1, Math.round((new Date(weightGoalDate) - new Date()) / 86400000));
    const diff = weightGoal - currentWeight;
    const dailyKcalChange = Math.round((diff * 7700) / days);
    const targetIntake = totalBurn + dailyKcalChange;
    if (diff < 0) {
      goalContext = `目標達成には1日約${Math.max(0, targetIntake)}kcalの摂取が理想（${Math.abs(dailyKcalChange)}kcal赤字/日）`;
    } else if (diff > 0) {
      goalContext = `目標達成には1日約${targetIntake}kcalの摂取が理想（${dailyKcalChange}kcal余剰/日）`;
    } else {
      goalContext = "体重目標を達成中！現状維持を心がけましょう。";
    }
  }

  if (intake === 0) {
    warnings.push("コッコ！食事を記録してくれないとアドバイスできないぞ！");
  } else if (balance < -500) {
    warnings.push(`消費が摂取を${Math.abs(balance)}kcalも上回ってるぞ！筋肉が落ちる前にプロテインを摂れ！コッコ！`);
  } else if (balance < -200) {
    tips.push(`${Math.abs(balance)}kcal不足気味だ。間食か就寝前プロテインで補うんだ！コッコ！`);
  } else if (balance > 500) {
    warnings.push(`摂取が消費を${balance}kcalもオーバーしてるぞ！運動を増やすか食事量を見直せ！コッコッコ！`);
  } else if (balance > 200) {
    tips.push(`${balance}kcalプラスだ。ウォーキング約${Math.round(balance / 4)}分で消費できるぞ！コッ！`);
  } else if (intake > 0) {
    tips.push(`摂取と消費のバランスが最高だ！このペースを維持しろよ！コッコ！`);
  }

  if (workoutKcal === 0 && balance > 300 && intake > 0) {
    tips.push("30分のジョギング（約250kcal）や筋トレ（約200kcal）を追加してみろ！ピーコッコも応援してるぞ！");
  }

  return { totalBurn, balance, tips, warnings, goalContext };
}

// ─── UI Components ────────────────────────────────────────────────────────────
const MacroBar = ({ label, value, goal, color }) => {
  const pct = Math.min((value / Math.max(goal, 1)) * 100, 100);
  const over = value > goal;
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13 }}>
        <span style={{ color, fontWeight: 700, letterSpacing: 1 }}>{label}</span>
        <span style={{ color: over ? C.red : C.text }}>{value.toFixed(1)}g <span style={{ color: C.muted }}>/ {goal}g</span></span>
      </div>
      <div style={{ background: C.border, borderRadius: 6, height: 8, overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: 6, background: over ? C.red : color, width: `${pct}%`, transition: "width 0.5s ease", boxShadow: `0 0 10px ${over ? C.red : color}55` }} />
      </div>



    </div>
  );
};

const Pill = ({ children, active, onClick }) => (
  <button onClick={onClick} style={{
    padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 13, fontFamily: "inherit",
    background: active ? C.accent : C.border, color: active ? "#0a0a0a" : C.muted,
    fontWeight: active ? 700 : 400, transition: "all 0.2s", whiteSpace: "nowrap",
  }}>{children}</button>
);

const MiniStat = ({ label, value, unit, color, sub }) => (
  <div style={{ background: "#fff8e0", borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
    <div style={{ fontSize: 10, color: C.muted, marginBottom: 3, letterSpacing: .3 }}>{label}</div>
    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: color || C.text, lineHeight: 1 }}>
      {value}<span style={{ fontSize: 10, fontFamily: "inherit", color: C.muted }}> {unit}</span>
    </div>
    {sub && <div style={{ fontSize: 10, color: C.muted, marginTop: 3 }}>{sub}</div>}
  </div>
);

// ─── Body Trend Alert Component ───────────────────────────────────────────────
const BodyTrendAlert = ({ balance, bmrReady }) => {
  if (!bmrReady || balance === null) return null;
  const trend = calcBodyTrend(balance);

  return (
    <div style={{
      borderRadius: 16, border: `1.5px solid ${trend.border}`,
      background: trend.bg, padding: "16px 18px", marginBottom: 14,
      position: "relative", overflow: "hidden",
    }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", top: -20, right: -20, width: 100, height: 100,
        borderRadius: "50%", background: trend.color, opacity: 0.06, filter: "blur(20px)",
      }} />
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
        {trend.icon === "trend-up" ? <Ic.TrendUp size={26} color={trend.color} /> :
    trend.icon === "trend-down" ? <Ic.TrendDown size={26} color="#1d4ed8" /> :
    trend.icon === "slight-up" ? <Ic.TrendUp size={26} color="#c49a00" /> :
    trend.icon === "slight-down" ? <Ic.TrendDown size={26} color="#1d4ed8" /> :
    <Ic.Scale size={26} color="#c49a00" />}
        <div>
          <div style={{ fontWeight: 900, fontSize: 16, color: trend.color, letterSpacing: .5 }}>{trend.label}</div>
          <div style={{ fontSize: 12, color: C.muted }}>カロリー収支 {balance > 0 ? "+" : ""}{balance} kcal/日</div>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right" }}>
          <div style={{ fontSize: 11, color: C.muted }}>推定変化</div>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: trend.color }}>
            {trend.kgPerWeek > 0 ? "+" : ""}{trend.kgPerWeek.toFixed(2)}
            <span style={{ fontSize: 11, fontFamily: "inherit", color: C.muted }}>kg/週</span>
          </div>
        </div>
      </div>
      {/* Meter bar */}
      <div style={{ position: "relative", height: 6, background: C.border, borderRadius: 3, marginBottom: 10, overflow: "hidden" }}>
        {/* Center line at 50% */}
        <div style={{ position: "absolute", left: "50%", top: 0, width: 2, height: "100%", background: C.muted, opacity: 0.5 }} />
        {/* Fill from center */}
        {balance !== 0 && (
          <div style={{
            position: "absolute",
            top: 0,
            left: balance > 0 ? "50%" : `${Math.max(0, 50 - Math.min(Math.abs(balance) / 20, 50))}%`,
            width: `${Math.min(Math.abs(balance) / 20, 50)}%`,
            height: "100%",
            background: trend.color,
            borderRadius: 3,
            transition: "all 0.6s ease",
            boxShadow: `0 0 8px ${trend.color}88`,
          }} />
        )}
      </div>
      <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.5 }}>{trend.message}</div>



    </div>
  );
};

// ─── Pedometer Hook (Accelerometer) ──────────────────────────────────────────
function usePedometer() {
  const [status, setStatus] = useState("idle"); // idle | requesting | active | denied | unsupported
  const [steps, setSteps] = useState(0);
  const [error, setError] = useState("");
  const stepsRef = useRef(0);
  const lastStepTimeRef = useRef(0);
  const lastMagRef = useRef(0);
  const aboveThresholdRef = useRef(false);
  const listenerRef = useRef(null);

  // Step detection: peak detection on acceleration magnitude
  const THRESHOLD = 1.8;     // net acceleration threshold (m/s², gravity removed)
  const MIN_STEP_MS = 350;   // min milliseconds between steps (max ~170 steps/min)

  const handleMotion = useCallback((event) => {
    const acc = event.accelerationIncludingGravity || event.acceleration;
    if (!acc) return;
    const { x, y, z } = acc;
    if (x == null) return;

    const mag = Math.sqrt(x * x + y * y + z * z);
    // Remove gravity (approx 9.81), look for delta from typical resting magnitude
    const netMag = Math.abs(mag - 9.81);

    const now = Date.now();

    // Rising edge detection with debounce
    if (netMag > THRESHOLD && !aboveThresholdRef.current) {
      aboveThresholdRef.current = true;
      if (now - lastStepTimeRef.current > MIN_STEP_MS) {
        lastStepTimeRef.current = now;
        stepsRef.current += 1;
        setSteps(stepsRef.current);
      }
    } else if (netMag < THRESHOLD * 0.6) {
      aboveThresholdRef.current = false;
    }

    lastMagRef.current = mag;
  }, []);

  const requestPermissionAndStart = useCallback(async () => {
    setStatus("requesting");
    setError("");

    // iOS 13+ requires explicit permission for DeviceMotionEvent
    if (typeof DeviceMotionEvent !== "undefined" && typeof DeviceMotionEvent.requestPermission === "function") {
      try {
        const perm = await DeviceMotionEvent.requestPermission();
        if (perm !== "granted") {
          setStatus("denied");
          setError("モーションセンサーへのアクセスが拒否されました。iPhoneの設定 > Safari > モーションと向きのアクセスを確認してください。");
          return;
        }
      } catch (e) {
        setStatus("denied");
        setError("権限リクエストに失敗しました。ブラウザのアドレスバーから直接サイトを開いてください。");
        return;
      }
    } else if (typeof DeviceMotionEvent === "undefined") {
      setStatus("unsupported");
      setError("このブラウザ/端末はモーションセンサーに対応していません。");
      return;
    }

    // Start listening
    stepsRef.current = steps; // preserve existing count
    listenerRef.current = handleMotion;
    window.addEventListener("devicemotion", handleMotion, { passive: true });
    setStatus("active");
  }, [steps, handleMotion]);

  const stop = useCallback(() => {
    if (listenerRef.current) {
      window.removeEventListener("devicemotion", listenerRef.current);
      listenerRef.current = null;
    }
    setStatus("idle");
  }, []);

  const reset = useCallback(() => {
    stepsRef.current = 0;
    setSteps(0);
  }, []);

  useEffect(() => () => {
    if (listenerRef.current) window.removeEventListener("devicemotion", listenerRef.current);
  }, []);

  return { status, steps, error, requestPermissionAndStart, stop, reset };
}

// ─── Mascot Character (PFC-kun) ───────────────────────────────────────────────
// ─── ピーコッコ (P + コッコ = Protein Chicken Mascot) ────────────────────────────────────────
const MASCOT_MOODS = {
  happy:  { brow: 0,   eye: "normal", mouth: "smirk",  comb: "#ef4444", wattle: "#dc2626", feather: "#fbbf24", body: "#f59e0b", fire: false, vein: false },
  warn:   { brow: -14, eye: "angry",  mouth: "grr",    comb: "#dc2626", wattle: "#b91c1c", feather: "#f97316", body: "#ea580c", fire: true,  vein: true  },
  great:  { brow: 6,   eye: "star",   mouth: "laugh",  comb: "#ef4444", wattle: "#dc2626", feather: "#a3e635", body: "#84cc16", fire: false, vein: false },
  cool:   { brow: -6,  eye: "squint", mouth: "smirk",  comb: "#ef4444", wattle: "#dc2626", feather: "#38bdf8", body: "#0ea5e9", fire: false, vein: false },
  cheer:  { brow: 8,   eye: "normal", mouth: "laugh",  comb: "#ef4444", wattle: "#dc2626", feather: "#e879f9", body: "#d946ef", fire: false, vein: false },
};

const MascotSVG = ({ mood = "happy", size = 88 }) => {
  const m = MASCOT_MOODS[mood];
  const SKIN = "#f5e6c8"; // beak / leg color

  return (
    <svg width={size} height={size} viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg">

      {/* ── SHADOW ── */}
      <ellipse cx="44" cy="85" rx="24" ry="4" fill="#000" opacity="0.12"/>

      {/* ── TAIL FEATHERS (behind body) ── */}
      <ellipse cx="70" cy="58" rx="11" ry="6"  fill={m.feather} opacity="0.9" transform="rotate(-40 70 58)"/>
      <ellipse cx="74" cy="52" rx="10" ry="5"  fill={m.body}    opacity="0.8" transform="rotate(-55 74 52)"/>
      <ellipse cx="76" cy="44" rx="9"  ry="4"  fill={m.feather} opacity="0.7" transform="rotate(-70 76 44)"/>

      {/* ── LEGS (muscular) ── */}
      {/* Left leg */}
      <rect x="29" y="72" width="9" height="14" rx="4" fill={SKIN}/>
      {/* Left foot */}
      <path d="M25 84 L29 82 L38 82 L42 84" stroke={SKIN} strokeWidth="3" strokeLinecap="round" fill="none"/>
      {/* Right leg */}
      <rect x="50" y="72" width="9" height="14" rx="4" fill={SKIN}/>
      {/* Right foot */}
      <path d="M46 84 L50 82 L59 82 L63 84" stroke={SKIN} strokeWidth="3" strokeLinecap="round" fill="none"/>
      {/* Leg muscles */}
      <ellipse cx="33" cy="74" rx="5" ry="6" fill="#e5c9a0" opacity="0.5"/>
      <ellipse cx="54" cy="74" rx="5" ry="6" fill="#e5c9a0" opacity="0.5"/>

      {/* ── BODY (round, macho) ── */}
      <ellipse cx="44" cy="62" rx="26" ry="20" fill={m.body}/>
      {/* Chest highlight */}
      <ellipse cx="36" cy="57" rx="11" ry="9" fill={m.feather} opacity="0.35"/>
      <ellipse cx="52" cy="57" rx="11" ry="9" fill={m.feather} opacity="0.35"/>
      {/* Belly / feather texture */}
      <ellipse cx="44" cy="66" rx="14" ry="10" fill={m.feather} opacity="0.2"/>
      {/* Center chest line */}
      <path d="M44 52 Q42 62 44 72" stroke={m.body} strokeWidth="2" opacity="0.4" fill="none"/>

      {/* ── WINGS (muscular, folded) ── */}
      {/* Left wing */}
      <ellipse cx="17" cy="60" rx="12" ry="9" fill={m.feather} transform="rotate(-20 17 60)"/>
      <ellipse cx="11" cy="65" rx="9"  ry="6" fill={m.body}    transform="rotate(-10 11 65)"/>
      {/* Left wing tip feathers */}
      <path d="M8 68 Q5 74 10 76" stroke={m.feather} strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M12 70 Q10 76 15 77" stroke={m.feather} strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      {/* Right wing */}
      <ellipse cx="71" cy="60" rx="12" ry="9" fill={m.feather} transform="rotate(20 71 60)"/>
      <ellipse cx="77" cy="65" rx="9"  ry="6" fill={m.body}    transform="rotate(10 77 65)"/>
      {/* Right wing tip feathers */}
      <path d="M80 68 Q83 74 78 76" stroke={m.feather} strokeWidth="3" strokeLinecap="round" fill="none"/>
      <path d="M76 70 Q78 76 73 77" stroke={m.feather} strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      {/* Bicep bumps on wings */}
      <ellipse cx="13" cy="57" rx="6" ry="5" fill={m.feather} opacity="0.6"/>
      <ellipse cx="75" cy="57" rx="6" ry="5" fill={m.feather} opacity="0.6"/>

      {/* ── NECK ── */}
      <rect x="37" y="40" width="14" height="12" rx="6" fill={m.body}/>
      {/* Neck feathers */}
      <ellipse cx="44" cy="42" rx="9" ry="4" fill={m.feather} opacity="0.4"/>

      {/* ── HEAD ── */}
      <circle cx="44" cy="30" r="22" fill={m.body}/>
      {/* Face patch (lighter) */}
      <ellipse cx="44" cy="33" rx="16" ry="14" fill={m.feather} opacity="0.25"/>

      {/* ── COMB (トサカ) ── */}
      {/* Three bumps */}
      <ellipse cx="36" cy="11" rx="6" ry="8"  fill={m.comb}/>
      <ellipse cx="44" cy="8"  rx="7" ry="10" fill={m.comb}/>
      <ellipse cx="52" cy="11" rx="6" ry="8"  fill={m.comb}/>
      {/* Comb base */}
      <rect x="30" y="14" width="28" height="6" rx="3" fill={m.comb}/>
      {/* Comb sheen */}
      <ellipse cx="44" cy="9" rx="4" ry="3" fill="white" opacity="0.15"/>

      {/* ── WATTLE (肉垂) ── */}
      <ellipse cx="40" cy="48" rx="5" ry="7" fill={m.wattle}/>
      <ellipse cx="48" cy="48" rx="5" ry="7" fill={m.wattle}/>
      <ellipse cx="44" cy="46" rx="3" ry="4" fill={m.wattle} opacity="0.6"/>

      {/* ── EYEBROWS (thick, expressive) ── */}
      <path
        d={`M24 ${22 + m.brow} Q33 ${18 + m.brow} 38 ${22 - m.brow * 0.5}`}
        stroke="#3d2000" strokeWidth="4.5" strokeLinecap="round" fill="none"
      />
      <path
        d={`M50 ${22 - m.brow * 0.5} Q55 ${18 + m.brow} 64 ${22 + m.brow}`}
        stroke="#3d2000" strokeWidth="4.5" strokeLinecap="round" fill="none"
      />
      {/* Forehead crease when angry */}
      {m.brow < 0 && (
        <path d="M39 24 Q44 28 49 24" stroke="#3d2000" strokeWidth="2" fill="none" opacity="0.4"/>
      )}

      {/* ── EYES ── */}
      {m.eye === "star" ? (
        <>
          <text x="30" y="35" fontSize="13" textAnchor="middle" fill="#fbbf24">★</text>
          <text x="58" y="35" fontSize="13" textAnchor="middle" fill="#fbbf24">★</text>
        </>
      ) : m.eye === "squint" ? (
        <>
          <line x1="22" y1="32" x2="38" y2="32" stroke="#3d2000" strokeWidth="4" strokeLinecap="round"/>
          <line x1="50" y1="32" x2="66" y2="32" stroke="#3d2000" strokeWidth="4" strokeLinecap="round"/>
          <path d="M22 35 Q30 37 38 35" stroke="#3d2000" strokeWidth="2" fill="none" opacity="0.4"/>
          <path d="M50 35 Q58 37 66 35" stroke="#3d2000" strokeWidth="2" fill="none" opacity="0.4"/>
        </>
      ) : (
        <>
          {/* Whites */}
          <ellipse cx="30" cy="32" rx="8" ry="7" fill="white"/>
          <ellipse cx="58" cy="32" rx="8" ry="7" fill="white"/>
          {/* Pupils */}
          <circle cx={m.eye === "angry" ? 28 : 30} cy="33" r="5" fill="#1a0a00"/>
          <circle cx={m.eye === "angry" ? 56 : 58} cy="33" r="5" fill="#1a0a00"/>
          {/* Iris ring */}
          <circle cx={m.eye === "angry" ? 28 : 30} cy="33" r="3" fill="#3d1a00"/>
          <circle cx={m.eye === "angry" ? 56 : 58} cy="33" r="3" fill="#3d1a00"/>
          {/* Glare */}
          <circle cx={m.eye === "angry" ? 27 : 29} cy="31" r="1.5" fill="white"/>
          <circle cx={m.eye === "angry" ? 55 : 57} cy="31" r="1.5" fill="white"/>
          {/* Lower lid */}
          <path d="M22 36 Q30 38 38 36" stroke={m.body} strokeWidth="2" fill="none"/>
          <path d="M50 36 Q58 38 66 36" stroke={m.body} strokeWidth="2" fill="none"/>
        </>
      )}

      {/* ── BEAK (くちばし) ── */}
      {/* Upper beak */}
      <path d="M38 40 Q44 36 50 40 L48 46 Q44 50 40 46 Z" fill={SKIN}/>
      {/* Lower beak (opening based on mood) */}
      {(m.mouth === "laugh" || m.mouth === "grr") ? (
        <path d="M40 46 Q44 52 48 46 L48 50 Q44 56 40 50 Z" fill={SKIN}/>
      ) : (
        <path d="M40 46 Q44 49 48 46 L47 48 Q44 50 41 48 Z" fill={SKIN}/>
      )}
      {/* Beak ridge */}
      <path d="M38 40 Q44 37 50 40" stroke="#d4a54a" strokeWidth="1" fill="none"/>
      {/* Nostril */}
      <ellipse cx="41" cy="41" rx="1.5" ry="1" fill="#d4a54a" opacity="0.5"/>
      <ellipse cx="47" cy="41" rx="1.5" ry="1" fill="#d4a54a" opacity="0.5"/>

      {/* ── MOUTH EXPRESSION ── */}
      {m.mouth === "grr" && (
        /* Gritted look inside beak */
        <>
          <path d="M40 47 Q44 50 48 47 L48 50 Q44 54 40 50 Z" fill="#f5e6c8"/>
          <line x1="42" y1="47" x2="42" y2="50" stroke="#d4a54a" strokeWidth="1"/>
          <line x1="44" y1="47" x2="44" y2="50" stroke="#d4a54a" strokeWidth="1"/>
          <line x1="46" y1="47" x2="46" y2="50" stroke="#d4a54a" strokeWidth="1"/>
        </>
      )}
      {m.mouth === "laugh" && (
        <ellipse cx="44" cy="51" rx="4" ry="3" fill="#3d1a00" opacity="0.3"/>
      )}

      {/* ── CHEEK BLUSH ── */}
      <ellipse cx="22" cy="37" rx="6" ry="4" fill="#f87171" opacity="0.2"/>
      <ellipse cx="66" cy="37" rx="6" ry="4" fill="#f87171" opacity="0.2"/>

      {/* ── VEIN (anger) ── */}
      {m.vein && (
        <path d="M14 20 L17 24 L14 28" stroke="#f87171" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
      )}

      {/* ── FIRE (anger) ── */}
      {m.fire && (
        <>
          <text x="64" y="18" fontSize="14">🔥</text>
          <text x="5"  y="18" fontSize="10">🔥</text>
        </>
      )}

      {/* ── SWEAT (cheer/effort) ── */}
      {mood === "cheer" && (
        <>
          <ellipse cx="70" cy="26" rx="2.5" ry="3.5" fill="#38bdf8" opacity="0.7" transform="rotate(20 70 26)"/>
          <ellipse cx="73" cy="34" rx="2" ry="3" fill="#38bdf8" opacity="0.5" transform="rotate(15 73 34)"/>
        </>
      )}

    </svg>
  );
};

// Pick mascot mood based on state
function pickMood(balance, bmrReady, hasFood) {
  if (!bmrReady || !hasFood) return "cool";
  if (Math.abs(balance) < 100) return "great";
  if (balance > 300) return "warn";
  if (balance < -300) return "cheer";
  if (balance > 0) return "happy";
  return "happy";
}

// Speech bubble wrapper
const SpeechBubble = ({ children, color = C.border, bg = C.card, isWarning = false }) => (
  <div style={{
    background: bg, border: `1.5px solid ${color}`, borderRadius: "16px 16px 16px 4px",
    padding: "11px 14px", fontSize: 13, lineHeight: 1.6, color: C.text,
    position: "relative",
  }}>
    {children}
  </div>
);

// Full mascot advice panel
const MascotAdvicePanel = ({ advice, bmr, dayTotals }) => {
  const hasFood = dayTotals.calories > 0;
  const mood = pickMood(advice.balance, bmr > 0, hasFood);
  const allMessages = [
    ...(bmr === 0 ? [{ type: "warn", text: "プロフィールを入力してくれ！そうじゃないと正確なアドバイスができないぞ！コッコ！" }] : []),
    ...advice.warnings.map(w => ({ type: "warn", text: w })),
    ...advice.tips.map(t => ({ type: "tip", text: t })),
    ...(advice.goalContext ? [{ type: "goal", text: advice.goalContext }] : []),
  ];

  const [shown, setShown] = useState(0);
  useEffect(() => { setShown(0); }, [allMessages.length]);

  const msg = allMessages[shown] || { type: "tip", text: "今日も頑張ってるぞ！記録を続けろ💪コッコッ！" };

  return (
    <div className="card" style={{ marginBottom: 14, padding: "16px", background: "#FFFFFF", border: "2px solid #e0c000" }}>
      {/* Header */}
      <div style={{ fontSize: 11, color: C.muted, letterSpacing: 1, marginBottom: 10, fontWeight: 700 }}>
        <span style={{display:"flex",alignItems:"center",gap:6}}><Ic.Chat size={15} color="#c49a00" /> ピーコッコのアドバイス</span>
      </div>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-end" }}>
        {/* Character */}
        <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <MascotSVG mood={mood} size={76} />
          <div style={{
            fontSize: 9, fontWeight: 700, letterSpacing: 1, color: C.muted,
            background: C.bg, borderRadius: 6, padding: "2px 6px",
          }}>ピーコッコ</div>
        </div>
        {/* Bubble stack */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <SpeechBubble
            color={msg.type === "warn" ? C.red : msg.type === "goal" ? "#7c3aed" : "#c49a00"}
            bg={msg.type === "warn" ? "#fff0f0" : msg.type === "goal" ? "#f5f0ff" : "#fff8e0"}
          >
            <span style={{ color: msg.type === "warn" ? C.red : msg.type === "goal" ? "#c4b5fd" : "#c49a00", fontWeight: 700, marginRight: 6 }}>
              {msg.type === "warn" ? <Ic.Warn size={15} /> : msg.type === "goal" ? <Ic.Target size={15} /> : <Ic.Check size={15} />}
            </span>
            {msg.text}
          </SpeechBubble>

          {/* Pagination dots */}
          {allMessages.length > 1 && (
            <div style={{ display: "flex", gap: 6, marginTop: 10, alignItems: "center" }}>
              {allMessages.map((_, i) => (
                <button key={i} onClick={() => setShown(i)} style={{
                  width: i === shown ? 18 : 8, height: 8, borderRadius: 4, border: "none", cursor: "pointer",
                  background: i === shown ? C.accent : C.border,
                  transition: "all 0.3s", padding: 0,
                }} />
              ))}
              <button onClick={() => setShown((shown + 1) % allMessages.length)} style={{
                marginLeft: "auto", background: C.border, border: "none", color: C.muted,
                borderRadius: 8, padding: "4px 10px", cursor: "pointer", fontSize: 11, fontFamily: "inherit",
              }}>次へ →</button>
            </div>
          )}
        </div>
      </div>



    </div>
  );
};

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("today");
  const [logs, setLogs] = useState({});
  const [goals, setGoals] = useState({ protein: 150, fat: 60, carbs: 200, calories: 2000 });
  // 日本人平均値をデフォルトに（厚生労働省 令和4年国民健康・栄養調査より）
  // 男性: 体重68.0kg 身長171.5cm 年齢46歳 / 女性: 体重57.1kg 身長158.3cm 年齢47歳
  const [profile, setProfile] = useState({ weight: "68.0", height: "171.5", age: "46", sex: "male", activityFactor: 1.375 });
  const [weightGoal, setWeightGoal] = useState({ targetWeight: "", deadline: "" });
  const [weightLogs, setWeightLogs] = useState({});
  const [activityLogs, setActivityLogs] = useState({});
  const [selectedDate, setSelectedDate] = useState(TODAY);
  const [search, setSearch] = useState("");
  const [selectedFood, setSelectedFood] = useState(null);
  const [qty, setQty] = useState(1);
  const [meal, setMeal] = useState("朝食");
  const [customFood, setCustomFood] = useState({ name: "", protein: "", fat: "", carbs: "", calories: "" });
  const [addMode, setAddMode] = useState("db");
  const [cart, setCart] = useState([]); // [{ food, qty }] for multi-add
  const [scanResult, setScanResult] = useState(null);  // AI食材スキャン結果
  const [scanLoading, setScanLoading] = useState(false);
  const scanFileRef = useRef(null);

  const handleFoodScan = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setScanLoading(true);
    setScanResult(null);
    try {
      const base64 = await new Promise((res, rej) => {
        const reader = new FileReader();
        reader.onload = () => res(reader.result.split(",")[1]);
        reader.onerror = rej;
        reader.readAsDataURL(file);
      });
      const mediaType = file.type || "image/jpeg";
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: mediaType, data: base64 } },
              { type: "text", text: `この食事・食材の写真を見て、含まれる食品をJSON形式で回答してください。
必ず以下のJSON形式のみで回答し、前置き・説明は一切不要です:
{
  "items": [
    {"name": "食品名（日本語）", "protein": 数値, "fat": 数値, "carbs": 数値, "calories": 数値, "amount": "量の説明"},
    ...
  ],
  "total": {"protein": 合計, "fat": 合計, "carbs": 合計, "calories": 合計},
  "description": "料理の説明（1文）"
}
数値はすべて数字のみ（単位なし）。量が不明な場合は一般的な1人分として推定してください。` }
            ]
          }]
        })
      });
      const data = await response.json();
      const text = data.content?.map(b => b.text || "").join("") || "";
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        setScanResult(parsed);
      } else {
        setScanResult({ error: "認識できませんでした。別の写真をお試しください。" });
      }
    } catch (err) {
      setScanResult({ error: "エラーが発生しました: " + err.message });
    } finally {
      setScanLoading(false);
      if (scanFileRef.current) scanFileRef.current.value = "";
    }
  };
  const [showAdd, setShowAdd] = useState(false);
  const [showGoals, setShowGoals] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [localProfile, setLocalProfile] = useState(null); // edit buffer to fix input bug
  const [showPedometerModal, setShowPedometerModal] = useState(false);
  const [showWorkout, setShowWorkout] = useState(false);
  const [workoutInput, setWorkoutInput] = useState({ name: "", kcal: "" });
  const [loaded, setLoaded] = useState(false);

  const pedometer = usePedometer();

  // Sync pedometer steps to today's activity log (every time steps change while active)
  useEffect(() => {
    if (pedometer.status === "active" && selectedDate === TODAY) {
      const w = currentW || 65;
      setActivityLogs(p => {
        const d = p[TODAY] || { steps: 0, stepsKcal: 0, workouts: [] };
        return { ...p, [TODAY]: { ...d, steps: pedometer.steps, stepsKcal: stepsToKcal(pedometer.steps, +w) } };
      });
    }
  }, [pedometer.steps, pedometer.status]);

  useEffect(() => {
    (async () => {
      const g = await load("pfc_goals2");
      const l = await load("pfc_logs2");
      const p = await load("pfc_profile2");
      const wg = await load("pfc_wgoal2");
      const wl = await load("pfc_wlogs2");
      const al = await load("pfc_alogs2");
      if (g) setGoals(g);
      if (l) setLogs(l);
      if (p) setProfile(p);
      if (wg) setWeightGoal(wg);
      if (wl) setWeightLogs(wl);
      if (al) setActivityLogs(al);
      setLoaded(true);
    })();
  }, []);

  useEffect(() => { if (loaded) save("pfc_goals2", goals); }, [goals, loaded]);
  useEffect(() => { if (loaded) save("pfc_logs2", logs); }, [logs, loaded]);
  useEffect(() => { if (loaded) save("pfc_profile2", profile); }, [profile, loaded]);
  useEffect(() => { if (loaded) save("pfc_wgoal2", weightGoal); }, [weightGoal, loaded]);
  useEffect(() => { if (loaded) save("pfc_wlogs2", weightLogs); }, [weightLogs, loaded]);
  useEffect(() => { if (loaded) save("pfc_alogs2", activityLogs); }, [activityLogs, loaded]);

  const dayLogs = logs[selectedDate] || [];
  const dayActivity = activityLogs[selectedDate] || { steps: 0, stepsKcal: 0, workouts: [] };
  const todayWeight = weightLogs[selectedDate] || "";
  const currentW = todayWeight ? +todayWeight : (profile.weight ? +profile.weight : null);

  const dayTotals = dayLogs.reduce((a, e) => ({
    protein: a.protein + e.protein, fat: a.fat + e.fat,
    carbs: a.carbs + e.carbs, calories: a.calories + e.calories,
  }), { protein: 0, fat: 0, carbs: 0, calories: 0 });

  const bmr = calcBMR({ ...profile, weight: currentW || profile.weight });
  const workoutKcal = (dayActivity.workouts || []).reduce((a, w) => a + (w.kcal || 0), 0);
  const stepsKcal = dayActivity.stepsKcal || 0;

  const advice = generateAdvice({
    intake: dayTotals.calories, bmr, activityFactor: profile.activityFactor,
    stepsKcal, workoutKcal,
    weightGoal: weightGoal.targetWeight ? +weightGoal.targetWeight : null,
    currentWeight: currentW, weightGoalDate: weightGoal.deadline || null,
  });

  const bodyTrend = (bmr > 0 && dayTotals.calories > 0)
    ? calcBodyTrend(advice.balance)
    : null;

  // Food add - single or cart (multi)
  const addEntry = () => {
    const entries = [];
    if (addMode === "db") {
      // Add all items in cart
      if (cart.length === 0) return;
      for (const { food, qty } of cart) {
        entries.push({ id: Date.now() + Math.random(), meal, name: food.name,
          protein: +(food.protein * qty).toFixed(1), fat: +(food.fat * qty).toFixed(1),
          carbs: +(food.carbs * qty).toFixed(1), calories: +(food.calories * qty).toFixed(0) });
      }
    } else if (addMode === "custom" && customFood.name) {
      entries.push({ id: Date.now(), meal, name: customFood.name,
        protein: +parseFloat(customFood.protein || 0).toFixed(1),
        fat: +parseFloat(customFood.fat || 0).toFixed(1),
        carbs: +parseFloat(customFood.carbs || 0).toFixed(1),
        calories: +parseFloat(customFood.calories || toKcal(+customFood.protein||0,+customFood.fat||0,+customFood.carbs||0)).toFixed(0) });
    } else return;
    setLogs(p => ({ ...p, [selectedDate]: [...(p[selectedDate] || []), ...entries] }));
    setShowAdd(false); setSelectedFood(null); setSearch(""); setQty(1); setCart([]);
    setCustomFood({ name: "", protein: "", fat: "", carbs: "", calories: "" });
  };

  // Cart helpers
  const addToCart = (food, q = 1) => {
    setCart(c => {
      const idx = c.findIndex(i => i.food.name === food.name);
      if (idx >= 0) {
        const next = [...c]; next[idx] = { food, qty: next[idx].qty + q }; return next;
      }
      return [...c, { food, qty: q }];
    });
  };
  const removeFromCart = (name) => setCart(c => c.filter(i => i.food.name !== name));
  const updateCartQty = (name, qty) => setCart(c => c.map(i => i.food.name === name ? { ...i, qty } : i));

  const removeEntry = (id) => setLogs(p => ({ ...p, [selectedDate]: (p[selectedDate] || []).filter(e => e.id !== id) }));

  const addWorkout = () => {
    if (!workoutInput.kcal) return;
    const w = { id: Date.now(), name: workoutInput.name || "ワークアウト", kcal: +workoutInput.kcal };
    setActivityLogs(p => {
      const d = p[selectedDate] || { steps: 0, stepsKcal: 0, workouts: [] };
      return { ...p, [selectedDate]: { ...d, workouts: [...(d.workouts || []), w] } };
    });
    setWorkoutInput({ name: "", kcal: "" }); setShowWorkout(false);
  };

  const removeWorkout = (wid) => setActivityLogs(p => {
    const d = p[selectedDate] || { workouts: [] };
    return { ...p, [selectedDate]: { ...d, workouts: (d.workouts || []).filter(w => w.id !== wid) } };
  });

  // Manual steps override
  const setManualSteps = (steps) => {
    const s = +steps;
    const w = currentW || 65;
    setActivityLogs(p => {
      const d = p[selectedDate] || { workouts: [] };
      return { ...p, [selectedDate]: { ...d, steps: s, stepsKcal: stepsToKcal(s, w) } };
    });
  };

  const weekData = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    const k = d.toISOString().split("T")[0];
    const t = (logs[k] || []).reduce((a, e) => ({ p: a.p + e.protein, f: a.f + e.fat, c: a.c + e.carbs }), { p: 0, f: 0, c: 0 });
    return { date: `${d.getMonth() + 1}/${d.getDate()}`, P: +t.p.toFixed(0), F: +t.f.toFixed(0), C: +t.c.toFixed(0) };
  });

  const weightChartData = Array.from({ length: 30 }).map((_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (29 - i));
    const k = d.toISOString().split("T")[0];
    return { date: `${d.getMonth() + 1}/${d.getDate()}`, weight: weightLogs[k] ? +weightLogs[k] : null };
  }).filter(d => d.weight !== null);

  const targetW = weightGoal.targetWeight ? +weightGoal.targetWeight : null;
  const daysLeft = weightGoal.deadline ? Math.max(0, Math.round((new Date(weightGoal.deadline) - new Date()) / 86400000)) : null;
  const filteredFoods = FOOD_DB.filter(f => !search || f.name.includes(search));
  const pieData = [{ name: "P", value: +dayTotals.protein.toFixed(1) }, { name: "F", value: +dayTotals.fat.toFixed(1) }, { name: "C", value: +dayTotals.carbs.toFixed(1) }];
  const TABS = [["today", "今日"], ["body", "ボディ"], ["history", "週間"], ["foods", "食品DB"]];

  if (!loaded) return <div style={{ background: "#F5C400", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", color: "#5a4200", fontFamily: "sans-serif" }}>Loading...</div>;

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text, fontFamily: "'Noto Sans JP', sans-serif", paddingBottom: 90 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;900&family=Bebas+Neue&display=swap');
        * { box-sizing: border-box; }
        input, select { outline: none; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #aaa; border-radius: 4px; }
        .card { background: #FFFFFF; border: 1px solid #e0c000; box-shadow: 0 2px 12px rgba(0,0,0,0.10); border-radius: 16px; padding: 18px; }
        .card-gold { background: linear-gradient(135deg, #1a1500 0%, #0a0a0a 100%); border: 1px solid #F5C400; }
        .btn { background: #111111; color: #F5C400; border: none; border-radius: 10px; padding: 10px 20px; font-weight: 900; cursor: pointer; font-family: inherit; font-size: 14px; transition: opacity .2s; letter-spacing: .5px; }
        .btn:hover { opacity: .85; }
        .btn-orange { background: #ea580c !important; color: #000 !important; }
        .btn-red { background: #E31837 !important; color: #fff !important; }
        .btn-ghost { background: transparent; color: #333; border: 1px solid #c49a00; border-radius: 10px; padding: 8px 14px; cursor: pointer; font-family: inherit; font-size: 13px; transition: all .2s; }
        .btn-ghost:hover { border-color: #000; color: #000; }
        .btn-sm { padding: 6px 12px !important; font-size: 12px !important; border-radius: 8px !important; }
        input[type=text], input[type=number], input[type=date], select {
          background: #fff8e0; border: 1px solid #e0c000; color: #111;
          border-radius: 10px; padding: 10px 14px; font-family: inherit; font-size: 14px; width: 100%; transition: border-color .2s;
        }
        input:focus, select:focus { border-color: #111; box-shadow: 0 0 0 2px rgba(0,0,0,0.15); }
        select option { background: #FFFFFF; color: #111; }
        .modal-bg { position: fixed; inset: 0; background: rgba(0,0,0,.7); backdrop-filter: blur(6px); z-index: 100; display: flex; align-items: flex-end; justify-content: center; }
        .modal { background: #FFFFFF; border-radius: 24px 24px 0 0; border: 1px solid #e0c000; border-top: 3px solid #111111; padding: 24px; width: 100%; max-width: 500px; max-height: 90vh; overflow-y: auto; }
        .food-item { padding: 10px; border-radius: 10px; cursor: pointer; border: 1.5px solid transparent; transition: all .15s; }
        .food-item:hover { background: #fff8e0; }
        .food-item.sel { border-color: #111; background: #fff3b0; }
        .food-item.in-cart { border-color: #11111166; background: #fffde0; }
        .row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .lbl { display: block; font-size: 12px; color: #888; margin-bottom: 5px; font-weight: 600; letter-spacing: .5px; }
        .tip { background: #fff8e0; border: 1px solid #e0c000; border-radius: 12px; padding: 11px 14px; margin-bottom: 8px; font-size: 13px; display: flex; gap: 10px; align-items: flex-start; line-height: 1.5; }
        .tip-warn { border-color: #cc0000 !important; background: #fff0f0 !important; }
        .tip-goal { border-color: #7c3aed !important; background: #f5f0ff !important; }
        @keyframes pulse-ring { 0% { transform: scale(1); opacity: 1; } 100% { transform: scale(1.4); opacity: 0; } }
        .pulse { animation: pulse-ring 1.5s ease-out infinite; }
        .cat-badge { display: inline-block; font-size: 10px; padding: 2px 7px; border-radius: 6px; background: #e0c000; color: #333; margin-left: 6px; vertical-align: middle; }
        .btn-orange { background: #ea580c !important; color: #fff !important; }
        .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; background: #111111; border-top: 2px solid #F5C400; display: flex; z-index: 50; max-width: 500px; margin: 0 auto; }
        .nav-item { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 8px 4px; border: none; background: transparent; cursor: pointer; font-family: inherit; gap: 2px; transition: opacity .15s; }
        .nav-item:hover { opacity: .8; }
        .nav-icon { line-height: 1; display: flex; align-items: center; justify-content: center; height: 26px; }
        .nav-label { font-size: 10px; font-weight: 700; letter-spacing: .5px; }
      `}</style>

      {/* ─── Header ─── */}
      <div style={{ padding: "22px 20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30, letterSpacing: 2, color: "#111", lineHeight: 1, display:"flex", alignItems:"center", gap:8 }}><Ic.Flame size={28} color="#E31837" />PFC TRACKER</div>
            <div style={{ color: C.muted, fontSize: 12, marginTop: 2 }}>栄養 · 体重 · 活動管理</div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button className="btn-ghost btn-sm" style={{ display:"flex", alignItems:"center", gap:5 }} onClick={() => { setLocalProfile({...profile}); setShowProfile(true); }}><Ic.User size={16} color="#333" /> プロフィール</button>
            <button className="btn-ghost btn-sm" style={{ display:"flex", alignItems:"center", gap:4 }} onClick={() => setShowGoals(true)}><Ic.Settings size={16} color="#333" /></button>
          </div>
        </div>

        {/* Date picker */}
        <div style={{ display: "flex", gap: 6, marginTop: 12, overflowX: "auto", paddingBottom: 4 }}>
          {Array.from({ length: 7 }).map((_, i) => {
            const d = new Date(); d.setDate(d.getDate() - (6 - i));
            const k = d.toISOString().split("T")[0];
            const active = k === selectedDate;
            const isToday = k === TODAY;
            return (
              <button key={k} onClick={() => setSelectedDate(k)} style={{
                flexShrink: 0, padding: "8px 10px", borderRadius: 12, minWidth: 44,
                border: active ? "2px solid #111" : "2px solid transparent",
                background: active ? "#111" : "#FFFFFF",
                color: active ? "#F5C400" : "#111",
                cursor: "pointer", fontFamily: "inherit", fontSize: 12, fontWeight: active ? 900 : 500,
                position: "relative", boxShadow: active ? "0 2px 8px rgba(0,0,0,0.3)" : "0 1px 4px rgba(0,0,0,0.12)",
                transition: "all .15s",
              }}>
                <div style={{ fontSize: 10, opacity: 0.7 }}>{["日", "月", "火", "水", "木", "金", "土"][d.getDay()]}</div>
                <div style={{ fontWeight: 900, fontSize: 16 }}>{d.getDate()}</div>
                {isToday && <div style={{ fontSize: 8, color: active ? "#F5C400" : "#E31837", fontWeight: 700 }}>TODAY</div>}
                {weightLogs[k] && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#E31837", position: "absolute", top: 3, right: 3 }} />}
              </button>
            );
          })}
        </div>

      </div>

      {/* ═══════════════ TODAY ═══════════════ */}
      {tab === "today" && (
        <div style={{ padding: "14px 20px 0" }}>

          {/* ── BODY TREND ALERT ── */}
          {bodyTrend ? (
            <BodyTrendAlert balance={advice.balance} bmrReady={bmr > 0} />
          ) : bmr === 0 ? (
            <div style={{ background: "#FFFFFF", border: "1px solid #e0c000", borderRadius: 14, padding: "12px 16px", marginBottom: 14, display: "flex", gap: 10, alignItems: "center", fontSize: 13, color: C.muted }}>
              <span>💡</span>
              <span>プロフィールを入力すると体重トレンドのアラートが表示されます</span>
              <button className="btn btn-sm" style={{ marginLeft: "auto", whiteSpace: "nowrap" }} onClick={() => setShowProfile(true)}>入力する</button>
            </div>
          ) : (
            <div style={{ background: "#FFFFFF", border: "1px solid #e0c000", borderRadius: 14, padding: "12px 16px", marginBottom: 14, fontSize: 13, color: C.muted }}>
              ⏳ 食事を記録するとトレンドが表示されます
            </div>
          )}

          {/* ── Calorie + PFC ── */}
          <div className="card" style={{ marginBottom: 14, background: "linear-gradient(135deg,#FFFFFF 0%,#fff8e0 100%)", border: "1px solid #e0c000" }}>
            {/* Top row: calorie number + donut chart */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div>
                <div style={{ color: C.muted, fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>摂取カロリー</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, color: C.accent, lineHeight: 1 }}>{dayTotals.calories.toFixed(0)}</span>
                  <span style={{ color: C.muted, fontSize: 13 }}>/ {goals.calories} kcal</span>
                </div>
                <div style={{ fontSize: 12, color: dayTotals.calories > goals.calories ? C.red : "#c49a00", marginTop: 2 }}>
                  {dayTotals.calories >= goals.calories
                    ? `+${(dayTotals.calories - goals.calories).toFixed(0)} kcal オーバー`
                    : `あと ${(goals.calories - dayTotals.calories).toFixed(0)} kcal`}
                </div>
              </div>
              {/* PFC Donut */}
              <div style={{ position: "relative" }}>
                <PieChart width={90} height={90}>
                  <Pie
                    data={(dayTotals.protein + dayTotals.fat + dayTotals.carbs) > 0
                      ? pieData
                      : [{ name: "empty", value: 1 }]}
                    cx={41} cy={41} innerRadius={26} outerRadius={42} dataKey="value" strokeWidth={0}
                  >
                    {(dayTotals.protein + dayTotals.fat + dayTotals.carbs) > 0
                      ? pieData.map((_, i) => <Cell key={i} fill={[C.protein, C.fat, C.carbs][i]} />)
                      : [<Cell key="e" fill="#2a2a2a" />]}
                  </Pie>
                </PieChart>
                {/* Center label */}
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center", pointerEvents: "none" }}>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, color: C.muted, lineHeight: 1 }}>PFC</div>
                </div>
              </div>
            </div>

            {/* PFC bars + remaining */}
            {[
              { label: "P タンパク質", val: dayTotals.protein, goal: goals.protein, color: C.protein },
              { label: "F 脂質",       val: dayTotals.fat,     goal: goals.fat,     color: C.fat },
              { label: "C 炭水化物",  val: dayTotals.carbs,   goal: goals.carbs,   color: C.carbs },
            ].map(({ label, val, goal, color }) => {
              const pct = Math.min((val / Math.max(goal, 1)) * 100, 100);
              const over = val > goal;
              const remaining = goal - val;
              return (
                <div key={label} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                    <span style={{ color, fontWeight: 700, letterSpacing: .5 }}>{label}</span>
                    <div style={{ textAlign: "right" }}>
                      <span style={{ color: over ? C.red : C.text, fontWeight: 700 }}>{val.toFixed(1)}g</span>
                      <span style={{ color: C.muted }}> / {goal}g</span>
                      <span style={{
                        marginLeft: 6, fontSize: 11,
                        color: over ? C.red : "#888",
                      }}>
                        {over ? `+${Math.abs(remaining).toFixed(1)}g` : `あと${remaining.toFixed(1)}g`}
                      </span>
                    </div>
                  </div>
                  <div style={{ background: "#e0c000", borderRadius: 6, height: 7, overflow: "hidden" }}>
                    <div style={{ height: "100%", borderRadius: 6, background: over ? C.red : color, width: `${pct}%`, transition: "width 0.5s ease", boxShadow: `0 0 8px ${over ? C.red : color}66` }} />
                  </div>
                </div>
              );
            })}

            {/* PFC legend dots */}
            <div style={{ display: "flex", gap: 14, marginTop: 4 }}>
              {[["P", C.protein], ["F", C.fat], ["C", C.carbs]].map(([l, c]) => (
                <div key={l} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: C.muted }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
                  {l}
                </div>
              ))}
            </div>
          </div>

          {/* ── Activity card ── */}
          <div className="card" style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontWeight: 700, fontSize: 14, display:"flex", alignItems:"center", gap:6 }}><Ic.Flame size={18} /> 活動 & 消費カロリー</span>
              <button
                className={`btn btn-sm ${pedometer.status === "active" ? "btn-red" : "btn-orange"}`}
                onClick={() => setShowPedometerModal(true)}
                style={{ fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}
              >
                {pedometer.status === "active" && (
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#0a0a0a", display: "inline-block", animation: "pulse-ring 1s ease-out infinite" }} />
                )}
                {pedometer.status === "active" ? `計測中 ${pedometer.steps}歩` : <span style={{display:"flex",alignItems:"center",gap:5}}><Ic.Shoe size={16} color="#fff"/> 歩数計測</span>}
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: 12 }}>
              <MiniStat label="基礎代謝" value={bmr || "—"} unit="kcal" color={C.muted} />
              <MiniStat label="歩数消費" value={stepsKcal} unit="kcal" sub={dayActivity.steps ? `${(dayActivity.steps || 0).toLocaleString()}歩` : "未記録"} color={"#c49a00"} />
              <MiniStat label="運動消費" value={workoutKcal} unit="kcal" color="#fb923c" />
              <MiniStat label="合計消費" value={advice.totalBurn || "—"} unit="kcal" color={C.accent} />
            </div>
            {(dayActivity.workouts || []).map(w => (
              <div key={w.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, padding: "6px 0", borderTop: `1px solid ${C.border}` }}>
                <span>🏋️ {w.name}</span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "#fb923c" }}>-{w.kcal}kcal</span>
                  <button onClick={() => removeWorkout(w.id)} style={{ background: "none", border: "none", color: C.muted, cursor: "pointer", fontSize: 18 }}>×</button>
                </div>
              </div>
            ))}
            <button className="btn-ghost btn-sm" style={{ marginTop: 10, width: "100%" }} onClick={() => setShowWorkout(true)}>+ ワークアウトを追加</button>
          </div>

          {/* ── Mascot Advice ── */}
          <MascotAdvicePanel advice={advice} bmr={bmr} dayTotals={dayTotals} />

          {/* ── Meal logs ── */}
          {MEALS.map(m => {
            const entries = dayLogs.filter(e => e.meal === m);
            if (!entries.length && m !== "朝食") return null;
            return (
              <div key={m} className="card" style={{ marginBottom: 10 }}>
                <div style={{ fontWeight: 700, marginBottom: 8, display: "flex", justifyContent: "space-between" }}>
                  <span>{m}</span>
                  <span style={{ color: C.muted, fontSize: 12 }}>{entries.reduce((a, e) => a + e.calories, 0).toFixed(0)} kcal</span>
                </div>
                {!entries.length && <div style={{ color: C.muted, fontSize: 13 }}>未記録</div>}
                {entries.map(e => (
                  <div key={e.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderTop: `1px solid ${C.border}` }}>
                    <div>
                      <div style={{ fontSize: 13 }}>{e.name}</div>
                      <div style={{ fontSize: 12, display: "flex", gap: 8, marginTop: 2 }}>
                        <span style={{ color: C.protein }}>P {e.protein}g</span>
                        <span style={{ color: C.fat }}>F {e.fat}g</span>
                        <span style={{ color: C.carbs }}>C {e.carbs}g</span>
                      </div>
                    </div>
                    <button onClick={() => removeEntry(e.id)} style={{ background: "none", border: "none", color: C.muted, cursor: "pointer", fontSize: 18 }}>×</button>
                  </div>
                ))}
              </div>
            );
          })}
          <button className="btn" onClick={() => setShowAdd(true)} style={{ width: "100%", padding: 14, fontSize: 16, borderRadius: 14 }}>+ 食事を追加</button>
        </div>
      )}

      {/* ═══════════════ BODY ═══════════════ */}
      {tab === "body" && (
        <div style={{ padding: "14px 20px 0" }}>
          <div className="card" style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 700, marginBottom: 12, display:"flex", alignItems:"center", gap:6 }}><Ic.Scale size={18} color="#1d4ed8" /> 今日の体重</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
              <input type="number" placeholder="例: 68.5" step="0.1" value={todayWeight} onChange={e => setWeightLogs(p => ({ ...p, [selectedDate]: e.target.value }))} style={{ flex: 1 }} />
              <span style={{ color: C.muted, fontSize: 14, whiteSpace: "nowrap" }}>kg</span>
            </div>
            {todayWeight && profile.height && (
              <div style={{ display: "flex", gap: 16, fontSize: 13 }}>
                <span style={{ color: C.muted }}>BMI: <span style={{ color: C.text, fontWeight: 700 }}>{(+todayWeight / ((+profile.height / 100) ** 2)).toFixed(1)}</span></span>
                {profile.weight && <span style={{ color: C.muted }}>初期比: <span style={{ color: +todayWeight < +profile.weight ? "#c49a00" : C.red, fontWeight: 700 }}>{(+todayWeight - +profile.weight > 0 ? "+" : "")}{(+todayWeight - +profile.weight).toFixed(1)}kg</span></span>}
              </div>
            )}
          </div>

          <div className="card" style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontWeight: 700 }}>🧬 基礎代謝 (BMR)</span>
              <button className="btn-ghost btn-sm" onClick={() => setShowProfile(true)}>編集</button>
            </div>
            {bmr > 0 ? (
              <>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 6 }}>
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 44, color: C.accent }}>{bmr}</span>
                  <span style={{ color: C.muted }}>kcal/日</span>
                </div>
                <div style={{ fontSize: 12, color: C.muted, marginBottom: 10 }}>Mifflin-St Jeor式 · {profile.sex === "male" ? "男性" : "女性"} · {profile.age}歳 · {currentW || profile.weight}kg</div>
                <div style={{ background: "#fff8e0", borderRadius: 10, padding: "12px 14px" }}>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>活動量込みTDEE（維持カロリー）</div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 30 }}>
                    {Math.round(bmr * profile.activityFactor)}<span style={{ fontSize: 13, fontFamily: "inherit", color: C.muted }}> kcal/日</span>
                  </div>
                  <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>{ACTIVITY_OPTIONS.find(o => o.value === profile.activityFactor)?.label} (×{profile.activityFactor})</div>
                </div>
              </>
            ) : (
              <div>
                <div style={{ color: C.muted, fontSize: 13, marginBottom: 12 }}>プロフィールを入力すると基礎代謝が計算されます</div>
                <button className="btn btn-sm" onClick={() => setShowProfile(true)}>プロフィールを入力</button>
              </div>
            )}
          </div>

          <div className="card" style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 700, marginBottom: 12, display:"flex", alignItems:"center", gap:6 }}><Ic.Target size={18} color="#7c3aed" /> 体重目標</div>
            <div className="row2" style={{ marginBottom: 12 }}>
              <div>
                <label className="lbl">目標体重 (kg)</label>
                <input type="number" step="0.1" placeholder="65.0" value={weightGoal.targetWeight} onChange={e => setWeightGoal(p => ({ ...p, targetWeight: e.target.value }))} />
              </div>
              <div>
                <label className="lbl">達成期限</label>
                <input type="date" value={weightGoal.deadline} onChange={e => setWeightGoal(p => ({ ...p, deadline: e.target.value }))} />
              </div>
            </div>
            {currentW && targetW && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6 }}>
                  <span style={{ color: C.muted }}>現在 <strong style={{ color: C.text }}>{currentW}kg</strong></span>
                  <span style={{ color: C.muted }}>目標 <strong style={{ color: C.weight }}>{targetW}kg</strong></span>
                </div>
                <div style={{ background: "#e0c000", borderRadius: 8, height: 12, overflow: "hidden", marginBottom: 6 }}>
                  {(() => {
                    const start = +profile.weight || currentW;
                    const total = Math.abs(targetW - start);
                    const done = Math.abs(currentW - start);
                    const pct = total > 0 ? Math.min(100, (done / total) * 100) : 100;
                    return <div style={{ height: "100%", width: `${pct}%`, background: C.weight, borderRadius: 8, boxShadow: `0 0 10px ${C.weight}66`, transition: "width .5s ease" }} />;
                  })()}
                </div>
                <div style={{ fontSize: 12, color: C.muted, display: "flex", justifyContent: "space-between" }}>
                  <span>残り {Math.abs(currentW - targetW).toFixed(1)}kg</span>
                  {daysLeft !== null && <span>期限まで {daysLeft}日</span>}
                </div>
                {daysLeft !== null && daysLeft > 0 && (
                  <div style={{ marginTop: 10, background: C.bg, borderRadius: 10, padding: "10px 12px", fontSize: 12 }}>
                    <span style={{ color: C.muted }}>1日の目標変化: </span>
                    <span style={{ color: C.accent, fontWeight: 700 }}>{((targetW - currentW) / daysLeft).toFixed(2)}kg/日</span>
                    <span style={{ color: C.muted }}> = </span>
                    <span style={{ color: C.accent, fontWeight: 700 }}>{Math.round(((targetW - currentW) * 7700) / daysLeft)}kcal/日の調整</span>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="card" style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 700, marginBottom: 14, display:"flex", alignItems:"center", gap:6 }}><Ic.TrendUp size={18} color="#E31837" /> 体重推移（30日）</div>
            {weightChartData.length > 1 ? (
              <ResponsiveContainer width="100%" height={190}>
                <LineChart data={weightChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={C.border} />
                  <XAxis dataKey="date" tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} interval={Math.floor(weightChartData.length / 5)} />
                  <YAxis domain={["auto", "auto"]} tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} unit="kg" width={45} />
                  <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, color: C.text }} formatter={v => [`${v}kg`, "体重"]} />
                  {targetW && <Line type="monotone" dataKey={() => targetW} stroke={C.weight} strokeDasharray="6 4" dot={false} strokeWidth={1.5} />}
                  <Line type="monotone" dataKey="weight" stroke={C.weight} strokeWidth={2.5} dot={{ fill: C.weight, r: 3 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ textAlign: "center", padding: "40px 0", color: C.muted, fontSize: 13 }}>体重を記録すると推移グラフが表示されます</div>
            )}
          </div>
        </div>
      )}

      {/* ═══════════════ HISTORY ═══════════════ */}
      {tab === "history" && (
        <div style={{ padding: "14px 20px 0" }}>
          <div className="card" style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 700, marginBottom: 14 }}>過去7日間のPFC推移</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weekData} barGap={2} barCategoryGap="22%">
                <XAxis dataKey="date" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} unit="g" />
                <Tooltip contentStyle={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, color: C.text }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="P" name="タンパク質" fill={C.protein} radius={[4, 4, 0, 0]} />
                <Bar dataKey="F" name="脂質" fill={C.fat} radius={[4, 4, 0, 0]} />
                <Bar dataKey="C" name="炭水化物" fill={C.carbs} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {["protein", "fat", "carbs"].map((m, i) => {
            const label = ["タンパク質", "脂質", "炭水化物"][i];
            const color = [C.protein, C.fat, C.carbs][i];
            const key = ["P", "F", "C"][i];
            const avg = (weekData.reduce((a, d) => a + d[key], 0) / 7).toFixed(1);
            const target = [goals.protein, goals.fat, goals.carbs][i];
            return (
              <div key={m} className="card" style={{ marginBottom: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color, fontWeight: 700 }}>{label}</span>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 11, color: C.muted }}>7日平均 / 目標</div>
                  <div><span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22 }}>{avg}</span><span style={{ fontSize: 12, color: C.muted }}>g / {target}g</span></div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ═══════════════ FOOD DB ═══════════════ */}
      {tab === "foods" && (
        <div style={{ padding: "14px 20px 0" }}>
          <input type="text" placeholder="🔍 食品を検索..." value={search} onChange={e => setSearch(e.target.value)} style={{ marginBottom: 10 }} />
          <div style={{ color: C.muted, fontSize: 12, marginBottom: 8 }}>{filteredFoods.length}件</div>
          {filteredFoods.map(f => (
            <div key={f.name} className="card" style={{ marginBottom: 8, padding: "12px 16px" }}>
              <div style={{ fontWeight: 700, marginBottom: 5, fontSize: 14 }}>{f.name}</div>
              <div style={{ display: "flex", gap: 14, fontSize: 12 }}>
                <span style={{ color: C.protein }}>P {f.protein}g</span>
                <span style={{ color: C.fat }}>F {f.fat}g</span>
                <span style={{ color: C.carbs }}>C {f.carbs}g</span>
                <span style={{ color: C.muted, marginLeft: "auto" }}>{f.calories}kcal</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ═══════════════ PEDOMETER MODAL ═══════════════ */}
      {showPedometerModal && (
        <div className="modal-bg" onClick={() => setShowPedometerModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontWeight: 900, fontSize: 18, display:"flex", alignItems:"center", gap:8 }}><Ic.Shoe size={20} color="#111" /> 歩数カウンター</div>
              <button onClick={() => setShowPedometerModal(false)} style={{ background: "none", border: "none", color: C.muted, fontSize: 22, cursor: "pointer" }}>×</button>
            </div>

            {/* Live counter display */}
            <div style={{ textAlign: "center", padding: "20px 0", marginBottom: 16 }}>
              <div style={{ position: "relative", display: "inline-block" }}>
                {pedometer.status === "active" && (
                  <div style={{ position: "absolute", inset: -12, borderRadius: "50%", border: `2px solid ${"#c49a00"}`, opacity: 0.4 }} className="pulse" />
                )}
                <div style={{
                  width: 140, height: 140, borderRadius: "50%",
                  border: `3px solid ${pedometer.status === "active" ? "#c49a00" : C.border}`,
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  background: pedometer.status === "active" ? "#0a0f00" : C.bg,
                  transition: "all 0.3s",
                }}>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 48, color: pedometer.status === "active" ? "#c49a00" : C.muted, lineHeight: 1 }}>
                    {pedometer.steps.toLocaleString()}
                  </div>
                  <div style={{ fontSize: 12, color: C.muted }}>歩</div>
                </div>
              </div>
              {pedometer.steps > 0 && (
                <div style={{ marginTop: 14, fontSize: 13, color: C.muted }}>
                  消費カロリー目安: <span style={{ color: "#c49a00", fontWeight: 700 }}>{stepsToKcal(pedometer.steps, currentW || 65)} kcal</span>
                </div>
              )}
            </div>

            {/* Status indicator */}
            {pedometer.status === "active" && (
              <div style={{ background: "#0a0f00", border: `1px solid ${"#c49a00"}`, borderRadius: 12, padding: "10px 14px", marginBottom: 16, fontSize: 13, color: "#c49a00", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#c49a00", display: "inline-block", animation: "pulse-ring 1.2s ease-out infinite" }} />
                加速度センサーで歩数を計測中...スマートフォンを持って歩いてください
              </div>
            )}

            {pedometer.status === "denied" || pedometer.status === "unsupported" ? (
              <div style={{ background: "#2a1a1a", border: `1px solid ${C.red}`, borderRadius: 12, padding: "12px 14px", marginBottom: 16, fontSize: 13, color: C.red }}>
                ⚠️ {pedometer.error}
                {pedometer.status === "denied" && (
                  <div style={{ marginTop: 10 }}>
                    <div style={{ fontWeight: 700, marginBottom: 6, color: C.text }}>代わりに手動入力：</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <input type="number" placeholder="歩数を入力" defaultValue={dayActivity.steps || ""}
                        id="manual-steps-input" style={{ flex: 1 }} />
                      <button className="btn btn-sm" onClick={() => {
                        const v = document.getElementById("manual-steps-input").value;
                        if (v) setManualSteps(v);
                        setShowPedometerModal(false);
                      }}>保存</button>
                    </div>
                  </div>
                )}
              </div>
            ) : null}

            {/* iOS HealthKit note */}
            <div style={{ background: "#0c1f2e", border: `1px solid #F5C40033`, borderRadius: 12, padding: "12px 14px", marginBottom: 16, fontSize: 12, color: "#F5C400", lineHeight: 1.6 }}>
              <div style={{ fontWeight: 700, marginBottom: 4, display:"flex", alignItems:"center", gap:6 }}><Ic.Phone size={15} color="#c49a00" /> iPhoneヘルスケアとの連携について</div>
              <div style={{ color: C.muted }}>HealthKit APIはネイティブアプリ専用のため、Webアプリからは直接アクセスできません。このアプリでは代わりに<strong style={{ color: "#F5C400" }}>端末の加速度センサー</strong>を使って歩数を計測します。ヘルスケアの数値と若干異なる場合は手動で補正できます。</div>
            </div>

            {/* Manual override */}
            <div style={{ marginBottom: 16 }}>
              <label className="lbl">手動で歩数を設定（ヘルスケアアプリの値を入力）</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input type="number" placeholder="例: 8542" defaultValue={dayActivity.steps || ""}
                  id="manual-steps-main" style={{ flex: 1 }} />
                <button className="btn btn-sm" onClick={() => {
                  const v = document.getElementById("manual-steps-main").value;
                  if (v) { setManualSteps(v); setShowPedometerModal(false); }
                }}>設定</button>
              </div>
              {dayActivity.steps > 0 && <div style={{ fontSize: 12, color: C.muted, marginTop: 6 }}>現在の記録: {dayActivity.steps.toLocaleString()}歩</div>}
            </div>

            {/* Buttons */}
            <div style={{ display: "flex", gap: 10 }}>
              {pedometer.status !== "active" ? (
                <button className="btn btn-orange" style={{ flex: 1, padding: 13 }} onClick={pedometer.requestPermissionAndStart}>
                  🚶 センサー計測を開始
                </button>
              ) : (
                <>
                  <button className="btn-ghost" style={{ flex: 1, padding: 13 }} onClick={() => { pedometer.stop(); setShowPedometerModal(false); }}>計測を停止して保存</button>
                  <button className="btn-ghost btn-sm" onClick={pedometer.reset} style={{ padding: "12px 14px", color: C.red, borderColor: C.red }}>リセット</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════ ADD FOOD MODAL ═══════════════ */}
      {showAdd && (() => {
        const cats = ["すべて", ...Array.from(new Set(FOOD_DB.map(f => f.cat)))];
        const [selCat, setSelCat] = useState("すべて");
        const filtered = FOOD_DB.filter(f =>
          (selCat === "すべて" || f.cat === selCat) &&
          (!search || f.name.includes(search))
        );
        const cartTotals = cart.reduce((a, { food, qty }) => ({
          p: a.p + food.protein * qty,
          f: a.f + food.fat * qty,
          c: a.c + food.carbs * qty,
          kcal: a.kcal + food.calories * qty,
        }), { p: 0, f: 0, c: 0, kcal: 0 });

        return (
        <div className="modal-bg" onClick={() => { setShowAdd(false); setSearch(""); setCart([]); }}>
          <div className="modal" style={{ maxHeight: "92vh" }} onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ fontWeight: 900, fontSize: 18 }}>食事を追加</div>
              <button onClick={() => { setShowAdd(false); setSearch(""); setCart([]); }}
                style={{ background: "none", border: "none", color: C.muted, fontSize: 22, cursor: "pointer" }}>×</button>
            </div>

            {/* Meal selector */}
            <div style={{ display: "flex", gap: 6, marginBottom: 10, flexWrap: "wrap" }}>
              {MEALS.map(m => <Pill key={m} active={meal === m} onClick={() => setMeal(m)}>{m}</Pill>)}
            </div>

            {/* Mode tabs */}
            <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
              <Pill active={addMode === "db"} onClick={() => setAddMode("db")}><span style={{display:"flex",alignItems:"center",gap:4}}><Ic.DB size={14} color={addMode==="db"?"#F5C400":"#666"} /> DB</span></Pill>
              <Pill active={addMode === "custom"} onClick={() => setAddMode("custom")}><span style={{display:"flex",alignItems:"center",gap:4}}><Ic.Edit size={14} color={addMode==="custom"?"#F5C400":"#666"} /> 手入力</span></Pill>
              <Pill active={addMode === "scan"} onClick={() => setAddMode("scan")}><span style={{display:"flex",alignItems:"center",gap:4}}><Ic.Camera size={14} color={addMode==="scan"?"#F5C400":"#666"} /> 写真判定</span></Pill>
            </div>

            {/* Scan mode */}
            {addMode === "scan" && (
              <div style={{ marginBottom: 12 }}>
                <input ref={scanFileRef} type="file" accept="image/*" capture="environment" id="food-scan-input"
                  style={{ display: "none" }} onChange={handleFoodScan} />
                <button className="btn" style={{ width: "100%", marginBottom: 10, fontSize: 15, padding: 14 }}
                  onClick={() => document.getElementById("food-scan-input").click()}>
                  <span style={{display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}><Ic.Camera size={20} color="#F5C400" /> {scanLoading ? "AI解析中…" : "写真を撮る／選ぶ"}</span>
                </button>
                {scanLoading && (
                  <div style={{ textAlign: "center", color: C.muted, fontSize: 13, padding: "12px 0" }}>
                    ピーコッコが食材を識別中…🐔
                  </div>
                )}
                {scanResult && !scanResult.error && (
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8, color: C.text }}>
                      📋 {scanResult.description}
                    </div>
                    {scanResult.items?.map((item, idx) => (
                      <div key={idx} style={{
                        background: "#fff8e0", border: "1px solid #e0c000", borderRadius: 10,
                        padding: "10px 12px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center"
                      }}>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 13 }}>{item.name}</div>
                          <div style={{ fontSize: 11, color: C.muted }}>{item.amount}</div>
                          <div style={{ display: "flex", gap: 8, fontSize: 11, marginTop: 3 }}>
                            <span style={{ color: C.protein }}>P {item.protein}g</span>
                            <span style={{ color: C.fat }}>F {item.fat}g</span>
                            <span style={{ color: C.carbs }}>C {item.carbs}g</span>
                            <span style={{ color: C.muted }}>{item.calories}kcal</span>
                          </div>
                        </div>
                        <button onClick={() => addToCart({ ...item, cat: "スキャン" }, 1)}
                          style={{ width: 30, height: 30, borderRadius: "50%", border: "none",
                            background: "#111", color: "#F5C400", cursor: "pointer", fontSize: 18 }}>+</button>
                      </div>
                    ))}
                    {scanResult.total && (
                      <div style={{ background: "#111", borderRadius: 10, padding: "10px 14px", color: "#F5C400", fontSize: 12, display: "flex", gap: 12 }}>
                        <span>合計：</span>
                        <span>P {scanResult.total.protein}g</span>
                        <span>F {scanResult.total.fat}g</span>
                        <span>C {scanResult.total.carbs}g</span>
                        <span style={{ marginLeft: "auto", fontWeight: 900 }}>{scanResult.total.calories}kcal</span>
                      </div>
                    )}
                  </div>
                )}
                {scanResult?.error && (
                  <div style={{ background: "#fff0f0", border: "1px solid #E31837", borderRadius: 10, padding: "12px 14px", color: C.red, fontSize: 13 }}>
                    <span style={{display:"flex",alignItems:"center",gap:6}}><Ic.Warn size={15} /> {scanResult.error}</span>
                  </div>
                )}
              </div>
            )}

            {addMode === "db" && (
              <>
                {/* Search */}
                <input type="text" placeholder="🔍 食品を検索..." value={search}
                  onChange={e => setSearch(e.target.value)} style={{ marginBottom: 8 }} />

                {/* Category filter */}
                <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 6, marginBottom: 8 }}>
                  {cats.map(cat => (
                    <button key={cat} onClick={() => setSelCat(cat)} style={{
                      flexShrink: 0, padding: "4px 10px", borderRadius: 8, border: "none", cursor: "pointer",
                      background: selCat === cat ? "#111" : "#e0c000",
                      color: selCat === cat ? "#F5C400" : "#333",
                      fontSize: 11, fontWeight: selCat === cat ? 700 : 400, fontFamily: "inherit",
                    }}>{cat}</button>
                  ))}
                </div>

                {/* Food list */}
                <div style={{ maxHeight: 200, overflowY: "auto", marginBottom: 10 }}>
                  {filtered.map(f => {
                    const inCart = cart.find(i => i.food.name === f.name);
                    return (
                      <div key={f.name}
                        className={`food-item${inCart ? " in-cart" : ""}`}
                        onClick={() => addToCart(f, 1)}
                        style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                      >
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{f.name}
                            <span className="cat-badge">{f.cat}</span>
                          </div>
                          <div style={{ display: "flex", gap: 8, fontSize: 11, marginTop: 2 }}>
                            <span style={{ color: C.protein }}>P {f.protein}g</span>
                            <span style={{ color: C.fat }}>F {f.fat}g</span>
                            <span style={{ color: C.carbs }}>C {f.carbs}g</span>
                            <span style={{ color: C.muted }}>{f.calories}kcal</span>
                          </div>
                        </div>
                        <button onClick={e => { e.stopPropagation(); addToCart(f, 1); }} style={{
                          flexShrink: 0, width: 28, height: 28, borderRadius: "50%", border: "none",
                          background: inCart ? "#111" : "#e0c000", color: inCart ? "#F5C400" : "#333",
                          cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center",
                        }}>+</button>
                      </div>
                    );
                  })}
                </div>

                {/* Cart */}
                {cart.length > 0 && (
                  <div style={{ background: "#fff8e0", border: "1px solid #e0c000", borderRadius: 12, padding: "10px 12px", marginBottom: 10 }}>
                    <div style={{ fontSize: 11, color: C.accent, fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>
                      <span style={{display:"flex",alignItems:"center",gap:6}}><Ic.Cart size={14} color="#c49a00" /> カート ({cart.length}品)</span>
                    </div>
                    {cart.map(({ food, qty }) => (
                      <div key={food.name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                        <div style={{ flex: 1, fontSize: 12, color: C.text }}>{food.name}</div>
                        {/* Qty controls */}
                        <button onClick={() => updateCartQty(food.name, Math.max(0.5, qty - 0.5))}
                          style={{ width: 24, height: 24, borderRadius: 6, border: "none", background: "#e0c000", color: "#111", cursor: "pointer", fontSize: 14 }}>-</button>
                        <span style={{ fontSize: 12, color: C.accent, minWidth: 28, textAlign: "center", fontWeight: 700 }}>×{qty}</span>
                        <button onClick={() => updateCartQty(food.name, qty + 0.5)}
                          style={{ width: 24, height: 24, borderRadius: 6, border: "none", background: "#e0c000", color: "#111", cursor: "pointer", fontSize: 14 }}>+</button>
                        <span style={{ fontSize: 11, color: C.muted, minWidth: 42, textAlign: "right" }}>{(food.calories * qty).toFixed(0)}kcal</span>
                        <button onClick={() => removeFromCart(food.name)}
                          style={{ background: "none", border: "none", color: C.red, cursor: "pointer", fontSize: 16 }}>×</button>
                      </div>
                    ))}
                    {/* Cart totals */}
                    <div style={{ borderTop: "1px solid #2a2a2a", paddingTop: 8, marginTop: 4, display: "flex", gap: 10, fontSize: 11 }}>
                      <span style={{ color: C.protein }}>P {cartTotals.p.toFixed(1)}g</span>
                      <span style={{ color: C.fat }}>F {cartTotals.f.toFixed(1)}g</span>
                      <span style={{ color: C.carbs }}>C {cartTotals.c.toFixed(1)}g</span>
                      <span style={{ color: C.accent, marginLeft: "auto", fontWeight: 700 }}>{cartTotals.kcal.toFixed(0)} kcal</span>
                    </div>
                  </div>
                )}
              </>
            )}

            {addMode === "custom" && (
              <div style={{ display: "grid", gap: 10, marginBottom: 12 }}>
                <input type="text" placeholder="食品名" value={customFood.name}
                  onChange={e => setCustomFood({ ...customFood, name: e.target.value })} />
                <div className="row2">
                  <input type="number" placeholder="タンパク質 (g)" value={customFood.protein}
                    onChange={e => setCustomFood({ ...customFood, protein: e.target.value })} />
                  <input type="number" placeholder="脂質 (g)" value={customFood.fat}
                    onChange={e => setCustomFood({ ...customFood, fat: e.target.value })} />
                  <input type="number" placeholder="炭水化物 (g)" value={customFood.carbs}
                    onChange={e => setCustomFood({ ...customFood, carbs: e.target.value })} />
                  <input type="number" placeholder="カロリー (kcal)" value={customFood.calories}
                    onChange={e => setCustomFood({ ...customFood, calories: e.target.value })} />
                </div>
                <div style={{ fontSize: 12, color: C.muted }}>
                  自動計算: {toKcal(+customFood.protein || 0, +customFood.fat || 0, +customFood.carbs || 0)} kcal
                </div>
              </div>
            )}

            <button className="btn" onClick={addEntry}
              style={{ width: "100%", padding: 13, opacity: (addMode === "db" && cart.length === 0) || (addMode === "custom" && !customFood.name) || addMode === "scan" ? 0.4 : 1, display: addMode === "scan" ? "none" : "block" }}>
              {addMode === "db" ? `${cart.length}品を追加する` : "追加する"}
            </button>
          </div>
        </div>
        );
      })()}

      {/* ═══════════════ WORKOUT MODAL ═══════════════ */}
      {showWorkout && (
        <div className="modal-bg" onClick={() => setShowWorkout(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontWeight: 900, fontSize: 18 }}>ワークアウトを追加</div>
              <button onClick={() => setShowWorkout(false)} style={{ background: "none", border: "none", color: C.muted, fontSize: 22, cursor: "pointer" }}>×</button>
            </div>
            <label className="lbl" style={{ marginBottom: 8 }}>プリセット</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
              {[["ウォーキング30分", 120], ["ランニング30分", 250], ["筋トレ30分", 200], ["水泳30分", 300], ["サイクリング30分", 220], ["ヨガ30分", 100], ["HIIT20分", 280], ["ストレッチ15分", 50]].map(([n, k]) => (
                <button key={n} className="btn-ghost btn-sm" onClick={() => setWorkoutInput({ name: n, kcal: k })} style={{ fontSize: 11 }}>{n}</button>
              ))}
            </div>
            <div style={{ marginBottom: 12 }}>
              <label className="lbl">種目</label>
              <input type="text" placeholder="例: ジョギング" value={workoutInput.name} onChange={e => setWorkoutInput({ ...workoutInput, name: e.target.value })} />
            </div>
            <div style={{ marginBottom: 16 }}>
              <label className="lbl">消費カロリー (kcal)</label>
              <input type="number" placeholder="例: 250" value={workoutInput.kcal} onChange={e => setWorkoutInput({ ...workoutInput, kcal: e.target.value })} />
            </div>
            <button className="btn" onClick={addWorkout} style={{ width: "100%", padding: 13 }}>追加する</button>
          </div>
        </div>
      )}

      {/* ═══════════════ PROFILE MODAL ═══════════════ */}
      {showProfile && (() => {
        // localProfile is a local edit buffer opened fresh each time → fixes the reset bug
        const lp = localProfile || profile;
        const setLp = (v) => setLocalProfile(typeof v === "function" ? v(lp) : v);
        return (
        <div className="modal-bg" onClick={() => setShowProfile(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontWeight: 900, fontSize: 18 }}>プロフィール設定</div>
              <button onClick={() => setShowProfile(false)} style={{ background: "none", border: "none", color: C.muted, fontSize: 22, cursor: "pointer" }}>×</button>
            </div>
            <div style={{ background: "#fff3b0", border: "1px solid #e0c000", borderRadius: 10, padding: "9px 12px", marginBottom: 14, fontSize: 12, color: C.accent }}>
              <span style={{display:"flex",alignItems:"center",gap:6}}><Ic.Stats size={14} color="#c49a00" /> デフォルト値は厚生労働省</span>「令和4年国民健康・栄養調査」の日本人平均値です
            </div>
            <div style={{ display: "grid", gap: 12, marginBottom: 16 }}>
              <div className="row2">
                <div>
                  <label className="lbl">体重 (kg)</label>
                  <input type="number" step="0.1" placeholder="68.0" value={lp.weight}
                    onChange={e => setLp({ ...lp, weight: e.target.value })} />
                </div>
                <div>
                  <label className="lbl">身長 (cm)</label>
                  <input type="number" placeholder="171.5" value={lp.height}
                    onChange={e => setLp({ ...lp, height: e.target.value })} />
                </div>
              </div>
              <div className="row2">
                <div>
                  <label className="lbl">年齢</label>
                  <input type="number" placeholder="46" value={lp.age}
                    onChange={e => setLp({ ...lp, age: e.target.value })} />
                </div>
                <div>
                  <label className="lbl">性別</label>
                  <select value={lp.sex} onChange={e => {
                    const sex = e.target.value;
                    // 性別変更時は平均値を提案するが weight/height/age は独立して変更
                    setLp({ ...lp, sex });
                  }}>
                    <option value="male">男性</option>
                    <option value="female">女性</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="lbl">活動量（日常ベース）</label>
                <select value={lp.activityFactor}
                  onChange={e => setLp({ ...lp, activityFactor: +e.target.value })}>
                  {ACTIVITY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            </div>
            {lp.weight && lp.height && lp.age && (
              <div style={{ background: "#fff8e0", borderRadius: 12, padding: "12px 16px", marginBottom: 16, border: "1px solid #2a2a2a" }}>
                <div style={{ color: C.muted, fontSize: 11, marginBottom: 6 }}>計算プレビュー</div>
                <div style={{ fontSize: 14 }}>基礎代謝: <span style={{ color: C.accent, fontWeight: 700 }}>{calcBMR(lp)} kcal/日</span></div>
                <div style={{ fontSize: 14, marginTop: 4 }}>TDEE: <span style={{ color: "#c49a00", fontWeight: 700 }}>{Math.round(calcBMR(lp) * lp.activityFactor)} kcal/日</span></div>
              </div>
            )}
            <button className="btn" onClick={() => {
              setProfile(lp);
              setLocalProfile(null);
              setShowProfile(false);
            }} style={{ width: "100%", padding: 13 }}>保存する</button>
          </div>
        </div>
        );
      })()}

      {/* ═══════════════ GOALS MODAL ═══════════════ */}
      {showGoals && (
        <div className="modal-bg" onClick={() => setShowGoals(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div style={{ fontWeight: 900, fontSize: 18 }}>PFC目標設定</div>
              <button onClick={() => setShowGoals(false)} style={{ background: "none", border: "none", color: C.muted, fontSize: 22, cursor: "pointer" }}>×</button>
            </div>
            <div style={{ display: "grid", gap: 12, marginBottom: 14 }}>
              {[["カロリー目標 (kcal)", "calories", ""], ["タンパク質 (g)", "protein", C.protein], ["脂質 (g)", "fat", C.fat], ["炭水化物 (g)", "carbs", C.carbs]].map(([label, key, color]) => (
                <div key={key}>
                  <label className="lbl" style={{ color: color || C.muted }}>{label}</label>
                  <input type="number" value={goals[key]} onChange={e => setGoals({ ...goals, [key]: +e.target.value })} />
                </div>
              ))}
            </div>
            <div style={{ fontSize: 12, color: C.muted, marginBottom: 16 }}>PFC合計カロリー: {toKcal(goals.protein, goals.fat, goals.carbs)} kcal</div>
            <button className="btn" onClick={() => setShowGoals(false)} style={{ width: "100%", padding: 13 }}>保存</button>
          </div>
        </div>
      )}

      {/* ═══════════════ BOTTOM NAV ═══════════════ */}
      <nav className="bottom-nav">
        {[
          { key: "today",   icon: <Ic.Today size={24} color={tab==="today"?"#F5C400":"#666"} />,  label: "今日" },
          { key: "body",    icon: <Ic.Body size={24} color={tab==="body"?"#F5C400":"#666"} />,  label: "ボディ" },
          { key: "history", icon: <Ic.History size={24} color={tab==="history"?"#F5C400":"#666"} />,  label: "週間" },
          { key: "foods",   icon: <Ic.Search size={24} color={tab==="foods"?"#F5C400":"#666"} />,  label: "食品DB" },
        ].map(({ key, icon, label }) => (
          <button key={key} className="nav-item" onClick={() => setTab(key)} style={{
            color: tab === key ? "#F5C400" : "#888",
            borderTop: tab === key ? "2px solid #F5C400" : "2px solid transparent",
            marginTop: -2,
          }}>
            <div className="nav-icon">{icon}</div>
            <span className="nav-label">{label}</span>
          </button>
        ))}
      </nav>

    </div>
  );
}
