import gsap from "gsap";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { apiRequest } from "./api";
import { useAuth } from "./auth-context";
import { CAPSULE_COLORS } from "./components/ColorIcons";
import type { TodayData } from "./types";
import { dateInBeijing } from "./use-resource";

export type TodaySummary = {
  date: string;
  done: number;
  total: number;
  reminderTime: string | null;
  reminderProvider: "pushplus" | "webhook";
  loaded: boolean;
};

type GachaContextValue = {
  summary: TodaySummary;
  dropNonce: number;
  syncFromToday: (data: TodayData) => void;
  refreshTodaySummary: () => void;
  celebrateCheckin: (originEl?: HTMLElement | null) => void;
};

const defaultSummary: TodaySummary = {
  date: dateInBeijing(),
  done: 0,
  total: 0,
  reminderTime: null,
  reminderProvider: "pushplus",
  loaded: false,
};

const GachaContext = createContext<GachaContextValue>({
  summary: defaultSummary,
  dropNonce: 0,
  syncFromToday: () => {},
  refreshTodaySummary: () => {},
  celebrateCheckin: () => {},
});

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function GachaProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [summary, setSummary] = useState<TodaySummary>(defaultSummary);
  const [dropNonce, setDropNonce] = useState(0);

  const syncFromToday = useCallback((data: TodayData) => {
    const done = data.tasks.filter(t => Boolean(t.checkinId)).length;
    setSummary({
      date: data.date,
      done,
      total: data.tasks.length,
      reminderTime: data.reminderTime,
      reminderProvider: data.reminderProvider,
      loaded: true,
    });
  }, []);

  const refreshTodaySummary = useCallback(() => {
    if (!user) return;
    const today = dateInBeijing();
    apiRequest<TodayData>(`/api/today?date=${today}`)
      .then(data => syncFromToday(data))
      .catch(() => {});
  }, [user, syncFromToday]);

  // Hydrate capsule tray when user opens /records, /admin, or /me directly
  useEffect(() => {
    if (!user) {
      setSummary({ ...defaultSummary, date: dateInBeijing() });
      return;
    }
    if (summary.loaded) return;
    refreshTodaySummary();
  }, [user, summary.loaded, refreshTodaySummary]);

  const celebrateCheckin = useCallback((originEl?: HTMLElement | null) => {
    setDropNonce(n => n + 1);
    if (prefersReducedMotion()) return;

    const rect = originEl?.getBoundingClientRect();
    const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const cy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    for (let i = 0; i < 12; i++) {
      const dot = document.createElement("span");
      dot.className = "gacha-particle";
      dot.style.left = `${cx - 4}px`;
      dot.style.top = `${cy - 4}px`;
      dot.style.background = CAPSULE_COLORS[i % CAPSULE_COLORS.length];
      document.body.appendChild(dot);

      const angle = (Math.PI * 2 * i) / 12 + (Math.random() * 0.35 - 0.17);
      const dist = 34 + Math.random() * 40;
      gsap.to(dot, {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        scale: 0.15,
        opacity: 0,
        duration: 0.56,
        ease: "power3.out",
        onComplete: () => dot.remove(),
      });
    }

    const toast = document.createElement("div");
    toast.className = "gacha-toast";
    toast.textContent = "扭蛋掉落 +1";
    toast.style.left = `${Math.max(16, Math.min(window.innerWidth - 130, cx - 50))}px`;
    toast.style.top = `${Math.max(16, cy - 28)}px`;
    document.body.appendChild(toast);

    gsap.fromTo(
      toast,
      { y: 6, scale: 0.85, opacity: 0 },
      {
        y: -30,
        scale: 1,
        opacity: 1,
        duration: 0.3,
        ease: "back.out(1.8)",
        onComplete: () => {
          gsap.to(toast, {
            y: -46,
            opacity: 0,
            duration: 0.32,
            delay: 0.25,
            onComplete: () => toast.remove(),
          });
        },
      },
    );
  }, []);

  return (
    <GachaContext.Provider value={{ summary, dropNonce, syncFromToday, refreshTodaySummary, celebrateCheckin }}>
      {children}
    </GachaContext.Provider>
  );
}

export function useGacha() {
  return useContext(GachaContext);
}
