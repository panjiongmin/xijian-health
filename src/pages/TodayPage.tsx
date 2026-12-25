import { ArrowRight } from "@phosphor-icons/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth-context";
import { BellColorIcon, CapsuleIcon, TrophyColorIcon } from "../components/ColorIcons";
import { Feedback } from "../components/Feedback";
import { TaskCard } from "../components/TaskCard";
import { useGacha } from "../gacha-context";
import type { TodayData } from "../types";
import { dateInBeijing, useResource } from "../use-resource";

export function TodayPage() {
  const { user } = useAuth();
  const { syncFromToday } = useGacha();
  const [date, setDate] = useState(dateInBeijing);
  const { data, error, loading, reload } = useResource<TodayData>(`/api/today?date=${date}`);
  const listRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const refreshDate = () => setDate(dateInBeijing());
    const timer = setInterval(refreshDate, 30000);
    window.addEventListener("focus", refreshDate);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", refreshDate);
    };
  }, []);

  useEffect(() => {
    if (data) syncFromToday(data);
  }, [data, syncFromToday]);

  // Subtle first-load entrance animation for task cards
  useEffect(() => {
    if (!data?.tasks.length || hasAnimated.current || !listRef.current) return;
    hasAnimated.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rows = listRef.current.querySelectorAll(".task-row");
    if (rows.length) {
      gsap.fromTo(
        rows,
        { y: 10 },
        { y: 0, duration: 0.28, stagger: 0.04, ease: "power3.out", clearProps: "transform" },
      );
    }
  }, [data]);

  const tasks = [...(data?.tasks || [])].sort(
    (a, b) => Number(Boolean(a.checkinId)) - Number(Boolean(b.checkinId)),
  );
  const done = tasks.filter(task => task.checkinId).length;
  const allDone = tasks.length > 0 && done === tasks.length;
  const dateLabel = new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "long",
    timeZone: "Asia/Shanghai",
  }).format(new Date(`${data?.date || date}T12:00:00+08:00`));

  return (
    <div className="page-width today-page">
      <div className="page-heading">
        <div>
          <p className="date-label">{dateLabel}</p>
          <h1>今日扭蛋任务</h1>
          <p className="today-greeting">
            {user?.displayName}，每完成一项小事，就从扭蛋机里收集一颗今日扭蛋。
          </p>
        </div>
        <Link className="subtle-link" to="/records">
          翻看图鉴 <ArrowRight weight="bold" />
        </Link>
      </div>

      <Feedback error={error} loading={loading} retry={reload} />

      {data && (
        <>
          <section
            className={`daily-progress ${allDone ? "is-all-done" : ""}`}
            aria-label="今日出蛋进度"
          >
            <div>
              <strong>
                {allDone ? <TrophyColorIcon size={20} /> : <CapsuleIcon size={20} />}
                今日出蛋进度
              </strong>
              <span>
                {done} / {tasks.length} 颗已收集
              </span>
            </div>
            <progress max={tasks.length || 1} value={done} />
            {allDone && (
              <p className="completion-message">
                <TrophyColorIcon size={18} />
                今天的扭蛋已经全部集齐啦，明天继续！
              </p>
            )}
          </section>

          <section className="task-list" aria-label="今日任务列表" ref={listRef}>
            {tasks.map((task, index) => (
              <TaskCard
                key={`${data.date}-${task.id}`}
                task={task}
                index={index}
                date={data.date}
                onChange={reload}
              />
            ))}
          </section>

          {!tasks.length && (
            <div className="empty-state">
              <img
                src="/design-assets/gacha-machine.jpg"
                alt=""
                width="148"
                height="148"
              />
              <h2>今天还没有放入任务扭蛋</h2>
              <p>
                {user?.role === "admin"
                  ? "去管理后台创建一项任务，开启团队的每日扭蛋打卡。"
                  : "管理员安排任务后，就会出现在这里。"}
              </p>
              {user?.role === "admin" && (
                <Link className="primary-button" to="/admin">
                  创建任务
                </Link>
              )}
            </div>
          )}

          <div className="reminder-note">
            <BellColorIcon size={20} />
            <span>
              {data.reminderProvider === "webhook"
                ? data.reminderTime
                  ? `每日 ${data.reminderTime} 向管理员发送团队汇总`
                  : "团队汇总提醒暂未开启"
                : data.reminderTime
                  ? `每日 ${data.reminderTime} 提醒未完成成员`
                  : "微信提醒可在个人设置中绑定"}
            </span>
            <Link to={data.reminderProvider === "webhook" && user?.role === "admin" ? "/admin" : "/me"}>
              设置提醒 <ArrowRight />
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
