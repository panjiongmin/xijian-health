import type { Task } from "../types";

type IconProps = {
  className?: string;
  size?: number;
};

const base = (size = 22, className = "") => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  className: `color-icon ${className}`.trim(),
  "aria-hidden": true as const,
});

export function CapsuleIcon({ size = 22, className = "", topColor = "#E83858" }: IconProps & { topColor?: string }) {
  return (
    <svg {...base(size, className)}>
      <circle cx="12" cy="12" r="8.8" fill="#FFFFFF" stroke="#1B1E28" strokeWidth="1.8" />
      <path d="M3.3 12a8.7 8.7 0 0 1 17.4 0H3.3z" fill={topColor} stroke="#1B1E28" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.7" fill="#FDE047" stroke="#1B1E28" strokeWidth="1.7" />
    </svg>
  );
}

export function CheckBadgeIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <circle cx="12" cy="12" r="9" fill="#DCFCE7" stroke="#15803D" strokeWidth="1.8" />
      <path d="M8 12.3l2.7 2.8 5.5-6" stroke="#15803D" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CameraColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <rect x="3" y="6.5" width="18" height="13" rx="3.5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
      <path d="M8 6.5l1.3-2h5.4l1.3 2" stroke="#D97706" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="12" cy="13" r="3.4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
      <circle cx="17.2" cy="10" r="1.1" fill="#E03455" />
    </svg>
  );
}

export function CalendarColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3.2" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
      <path d="M3.5 9.8h17" stroke="#2563EB" strokeWidth="1.8" />
      <path d="M3.5 8.2A3.2 3.2 0 0 1 6.7 5h10.6a3.2 3.2 0 0 1 3.2 3.2v1.6h-17V8.2z" fill="#BFDBFE" />
      <path d="M8 3.2v3.2M16 3.2v3.2" stroke="#1D4ED8" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="7.4" y="13" width="3.2" height="3.2" rx="0.9" fill="#10B981" />
      <rect x="13.2" y="13" width="3.2" height="3.2" rx="0.9" fill="#F59E0B" />
    </svg>
  );
}

export function TeamColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <circle cx="9.2" cy="8.6" r="3.4" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
      <path d="M3.5 19c.8-3.2 3-4.8 5.7-4.8s4.9 1.6 5.7 4.8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="16.5" cy="9.5" r="2.5" fill="#FDE68A" stroke="#D97706" strokeWidth="1.8" />
      <path d="M16.2 14.3c2 .3 3.6 1.5 4.3 4.2" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function BellColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M7 10a5 5 0 0 1 10 0c0 4 1.8 5.8 1.8 5.8H5.2S7 14 7 10z" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9.8 18.8a2.4 2.4 0 0 0 4.4 0" stroke="#CA8A04" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17.5" cy="6.5" r="2.3" fill="#E03455" />
    </svg>
  );
}

export function TrophyColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M7 4.5h10v4.8a5 5 0 0 1-10 0V4.5z" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.8" />
      <path d="M7 6.5H4.5a2.5 2.5 0 0 0 2.5 4.3M17 6.5h2.5a2.5 2.5 0 0 1-2.5 4.3" stroke="#CA8A04" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 14.3v4.2M8.5 19.5h7" stroke="#A16207" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SparkColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" fill="#FDE047" stroke="#E03455" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function BookColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <rect x="3.5" y="4" width="17" height="16" rx="3.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
      <path d="M12 4.5v15" stroke="#1D4ED8" strokeWidth="1.8" />
      <path d="M6.5 9h3M6.5 12.5h3M14.5 9h3M14.5 12.5h2.5" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="17.5" cy="16" r="2" fill="#F59E0B" />
    </svg>
  );
}

export function TargetColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <circle cx="12" cy="12" r="8.5" fill="#FFE4E8" stroke="#E03455" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.8" fill="#FFFFFF" stroke="#FB7185" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="2.2" fill="#E03455" />
    </svg>
  );
}

export function SettingsColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <circle cx="12" cy="12" r="8.5" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.2" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.8" />
      <path d="M12 5.5v2M12 16.5v2M5.5 12h2M16.5 12h2" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function UserColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <circle cx="12" cy="12" r="9" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
      <circle cx="12" cy="9.5" r="3" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.7" />
      <path d="M6.8 18.2c1-2.5 2.9-3.7 5.2-3.7s4.2 1.2 5.2 3.7" stroke="#B45309" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function KeyColorIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <circle cx="8.5" cy="12" r="4" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
      <path d="M12.5 12H21M17.5 12v3M20 12v2.4" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SunColorIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <circle cx="12" cy="12" r="4.6" fill="#FDE047" stroke="#EA580C" strokeWidth="1.8" />
      <path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function MoonColorIcon({ size = 20, className = "" }: IconProps) {
  return (
    <svg {...base(size, className)}>
      <path d="M18.6 14.8A7.6 7.6 0 0 1 9.2 5.4a7.8 7.8 0 1 0 9.4 9.4z" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M16.5 5.5v3M15 7h3" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export const CAPSULE_COLORS = ["#E03455", "#2563EB", "#F59E0B", "#7C3AED", "#0D9488", "#EC4899"];

export function TaskGlyph({ task, index = 0 }: { task: Task; index?: number }) {
  if (task.checkinId) {
    return <CapsuleIcon size={24} topColor={CAPSULE_COLORS[index % CAPSULE_COLORS.length]} />;
  }
  if (task.imagePolicy === "required") {
    return <CameraColorIcon size={24} />;
  }
  const mod = index % 3;
  if (mod === 0) return <BookColorIcon size={24} />;
  if (mod === 1) return <TargetColorIcon size={24} />;
  return <SparkColorIcon size={24} />;
}
