import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth-context";
import { useGacha } from "../gacha-context";
import { dateInBeijing } from "../use-resource";
import {
  CAPSULE_COLORS,
  CalendarColorIcon,
  CapsuleIcon,
  MoonColorIcon,
  SettingsColorIcon,
  SunColorIcon,
  UserColorIcon,
} from "./ColorIcons";

export function AppLayout() {
  const { user } = useAuth();
  const { summary, dropNonce } = useGacha();
  const [date, setDate] = useState(dateInBeijing);
  const machineRef = useRef<HTMLImageElement>(null);
  const trayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const refresh = () => setDate(dateInBeijing());
    const timer = window.setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
    };
  }, []);

  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("checkin-theme");
    return saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("checkin-theme", dark ? "dark" : "light");
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#10151b" : "#f1f6f5");
  }, [dark]);

  // Trigger GSAP machine shake + newly earned capsule drop on check-in
  useEffect(() => {
    if (!dropNonce) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (machineRef.current) {
      gsap.fromTo(
        machineRef.current,
        { rotation: -5 },
        { rotation: 5, duration: 0.06, repeat: 5, yoyo: true, clearProps: "rotation" },
      );
    }
    if (trayRef.current) {
      const caps = trayRef.current.querySelectorAll(".gacha-cap:not(.is-empty)");
      const newest = caps[caps.length - 1];
      if (newest) {
        gsap.fromTo(
          newest,
          { y: -26, scale: 0.55, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.54, ease: "bounce.out" },
        );
      }
    }
  }, [dropNonce, summary.done]);

  const day = new Date(`${date}T12:00:00+08:00`);
  const weekday = (day.getUTCDay() + 6) % 7;
  const weekdayLabel = new Intl.DateTimeFormat("zh-CN", {
    weekday: "long",
    timeZone: "Asia/Shanghai",
  }).format(day);

  const links = [
    { to: "/", label: "今日扭蛋", icon: () => <CapsuleIcon size={20} /> },
    { to: "/records", label: "扭蛋图鉴", icon: () => <CalendarColorIcon size={20} /> },
    ...(user?.role === "admin"
      ? [{ to: "/admin", label: "管理后台", icon: () => <SettingsColorIcon size={20} /> }]
      : []),
    { to: "/me", label: "个人设置", icon: () => <UserColorIcon size={20} /> },
  ];

  const slotCount = Math.min(Math.max(summary.total, 0), 8);

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/">
            <span className="brand-mark" aria-hidden="true">
              <CapsuleIcon size={24} />
            </span>
            <span>
              息间
              <span className="brand-note">把小事，扭成每天的惊喜</span>
            </span>
          </Link>
          <div className="header-actions">
            <button
              type="button"
              className="icon-button"
              aria-label={dark ? "切换浅色模式" : "切换深色模式"}
              onClick={() => setDark(!dark)}
            >
              {dark ? <SunColorIcon size={20} /> : <MoonColorIcon size={20} />}
            </button>
            {user && (
              <Link className="profile-link" to="/me">
                <span className="avatar">{user.displayName.slice(0, 1)}</span>
                <span className="profile-name">{user.displayName}</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="gacha-desk">
          {user && <aside className="gacha-side" aria-label="每日扭蛋机与日期">
            <section className="gacha-machine-card">
              <div className="gacha-date-bar">
                <h2 className="gacha-date-main tabular">
                  {Number(date.slice(5, 7))} 月 {Number(date.slice(8))} 日
                </h2>
                <span className="gacha-date-sub">{weekdayLabel}</span>
              </div>

              <div className="gacha-showcase">
                <div className="gacha-art-frame">
                  <img
                    ref={machineRef}
                    className="gacha-art-img"
                    src="/design-assets/gacha-machine.jpg"
                    alt=""
                    width="176"
                    height="176"
                  />
                </div>
                <div className="gacha-tray-wrap" style={{ width: "100%" }}>
                  <div className="gacha-tray-label">
                    <span>今日出蛋托盘</span>
                    <strong>
                      {summary.done} / {summary.total}
                    </strong>
                  </div>
                  <div className="gacha-tray" ref={trayRef} aria-label="今日扭蛋收集托盘">
                    {slotCount > 0 ? (
                      Array.from({ length: slotCount }, (_, i) =>
                        i < summary.done ? (
                          <span
                            key={i}
                            className="gacha-cap"
                            style={{ background: CAPSULE_COLORS[i % CAPSULE_COLORS.length] }}
                            title={`已完成第 ${i + 1} 颗扭蛋`}
                          >
                            ★
                          </span>
                        ) : (
                          <span key={i} className="gacha-cap is-empty">
                            {i + 1}
                          </span>
                        ),
                      )
                    ) : (
                      <span className="gacha-tray-empty-hint">
                        {summary.loaded ? "今日暂无安排任务" : "等待扭出第一颗蛋…"}
                      </span>
                    )}
                    {summary.total > slotCount && (
                      <span className="gacha-tray-empty-hint">+{summary.total - slotCount}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="gacha-week" aria-label="本周日期">
                {["一", "二", "三", "四", "五", "六", "日"].map((label, i) => {
                  const weekDay = new Date(day);
                  weekDay.setUTCDate(day.getUTCDate() - weekday + i);
                  return (
                    <span
                      key={label}
                      className={`gacha-week-day ${i === weekday ? "current" : ""}`}
                      aria-current={i === weekday ? "date" : undefined}
                    >
                      <span>{label}</span>
                      <b>{weekDay.getUTCDate()}</b>
                    </span>
                  );
                })}
              </div>
            </section>

            <nav className="gacha-nav" aria-label="主导航">
              {links.map(({ to, label, icon }) => (
                <NavLink key={to} to={to} end={to === "/"}>
                  {icon()}
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </aside>}

          <div className="gacha-stage">
            <Outlet />
          </div>
        </div>
      </main>

      <footer className="site-footer">
        息间 · 把每天的小事，认真完成。<span>北京时间 · Asia/Shanghai</span>
      </footer>

      {user && (
        <nav className="mobile-nav" aria-label="移动端导航">
          {links.map(({ to, label, icon }) => (
            <NavLink key={to} to={to} end={to === "/"}>
              {icon()}
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      )}
    </div>
  );
}
