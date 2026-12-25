import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { apiRequest } from "../api";
import { useAuth } from "../auth-context";
import { CapsuleIcon } from "../components/ColorIcons";
import { message } from "../use-resource";

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const { user, login, register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [inviteCode, setInviteCode] = useState(
    () => new URLSearchParams(window.location.search).get("invite") || "",
  );
  const [inviteRequired, setInviteRequired] = useState(false);
  const isRegister = mode === "register";

  useEffect(() => {
    if (isRegister) {
      apiRequest<{ inviteRequired: boolean }>("/api/auth/options")
        .then(result => setInviteRequired(result.inviteRequired))
        .catch(() => setInviteRequired(false));
    }
  }, [isRegister]);

  if (user) return <Navigate to="/" replace />;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (isRegister) await register(email, password, displayName, inviteCode);
      else await login(email, password);
    } catch (cause) {
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="page-width auth-page">
      <div className="auth-intro">
        <img
          className="auth-gacha-hero"
          src="/design-assets/gacha-machine.jpg"
          alt="息间每日扭蛋机插画"
          width="170"
          height="170"
        />
        <h1>
          把小事，
          <br />
          扭成每天的惊喜。
        </h1>
        <p>
          和团队一起设定每日目标、收集彩色打卡扭蛋。
          <br />
          从今天的第一颗扭蛋开始。
        </p>
        <div className="auth-note">
          <CapsuleIcon size={16} /> 任务打卡 · 图片记录 · 微信提醒
        </div>
      </div>

      <form className="auth-form" onSubmit={event => void submit(event)}>
        <h2>{isRegister ? "创建成员账号" : "登录息间"}</h2>
        <p className="muted">
          {isRegister ? "加入团队，开始每日扭蛋打卡。" : "继续收集今天的打卡扭蛋。"}
        </p>
        {isRegister && (inviteRequired || inviteCode) && (
          <label>
            邀请码
            <input
              value={inviteCode}
              onChange={event => setInviteCode(event.target.value.toUpperCase())}
              maxLength={8}
              autoComplete="off"
              autoCapitalize="characters"
              required
            />
            <small>向团队管理员索取。</small>
          </label>
        )}
        {isRegister && (
          <label>
            昵称
            <input
              value={displayName}
              onChange={event => setDisplayName(event.target.value)}
              minLength={2}
              maxLength={20}
              autoComplete="nickname"
              required
            />
          </label>
        )}
        <label>
          邮箱
          <input
            type="email"
            value={email}
            onChange={event => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label>
          密码
          <input
            type="password"
            value={password}
            onChange={event => setPassword(event.target.value)}
            autoComplete={isRegister ? "new-password" : "current-password"}
            minLength={isRegister ? 8 : undefined}
            maxLength={72}
            required
          />
          {isRegister && <small>至少 8 位。打卡记录及图片可由团队管理员查看。</small>}
        </label>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="primary-button full" disabled={busy}>
          {busy ? "正在提交…" : isRegister ? "创建账号" : "登录"}
        </button>
        <p className="auth-switch">
          {isRegister ? "已有账号？" : "还没有账号？"}
          <Link to={isRegister ? "/login" : "/register"}>
            {isRegister ? "去登录" : "注册成员账号"}
          </Link>
        </p>
      </form>
    </div>
  );
}
