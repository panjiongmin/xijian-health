import { Image, UploadSimple, X } from "@phosphor-icons/react";
import { useRef, useState, type ChangeEvent } from "react";
import { apiRequest } from "../api";
import { useGacha } from "../gacha-context";
import { prepareImage } from "../image";
import type { Task, TaskImage } from "../types";
import { message } from "../use-resource";
import { TaskGlyph } from "./ColorIcons";

function completedTime(value: string | null) {
  if (!value) return "";
  const date = new Date(`${value.replace(" ", "T")}Z`);
  return Number.isNaN(date.getTime())
    ? ""
    : new Intl.DateTimeFormat("zh-CN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Shanghai",
      }).format(date);
}

export function TaskCard({
  task,
  index = 0,
  date,
  onChange,
  readOnly = false,
}: {
  task: Task;
  index?: number;
  date?: string;
  onChange?: () => void;
  readOnly?: boolean;
}) {
  const { celebrateCheckin } = useGacha();
  const [images, setImages] = useState<TaskImage[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const actionBtnRef = useRef<HTMLButtonElement>(null);

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;
    setError("");
    if (images.length + files.length > 3) {
      setError("每次打卡最多 3 张图片。");
      return;
    }
    if (files.some(file => !file.type.startsWith("image/"))) {
      setError("请选择图片文件。");
      return;
    }
    setBusy(true);
    try {
      for (const original of files) {
        const file = await prepareImage(original);
        const form = new FormData();
        form.append("file", file);
        const result = await apiRequest<{ asset: TaskImage }>("/api/assets/upload", {
          method: "POST",
          body: form,
        });
        setImages(current => [...current, result.asset]);
      }
    } catch (cause) {
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  };

  const submit = async () => {
    const isUndo = Boolean(task.checkinId);
    if (isUndo && !window.confirm(`撤销今天“${task.title}”的打卡？`)) return;
    setBusy(true);
    setError("");
    try {
      await apiRequest(`/api/tasks/${task.id}/checkin`, {
        method: isUndo ? "DELETE" : "POST",
        body: JSON.stringify({ date, imageIds: images.map(image => image.id) }),
      });
      setImages([]);
      if (!isUndo) celebrateCheckin(actionBtnRef.current);
      onChange?.();
    } catch (cause) {
      setError(message(cause));
    } finally {
      setBusy(false);
    }
  };

  const shownImages = task.checkinId ? task.images : images;
  const tagClass = task.checkinId
    ? "success"
    : task.imagePolicy === "required"
      ? "required"
      : task.imagePolicy === "optional"
        ? "optional"
        : "";

  return (
    <article className={`task-row ${task.checkinId ? "is-complete" : ""}`}>
      <span className="task-indicator" aria-hidden="true">
        <TaskGlyph task={task} index={index} />
      </span>
      <div className="task-body">
        <div className="task-title">
          <h2>{task.title}</h2>
          <span className={`status-tag ${tagClass}`}>
            {task.checkinId
              ? `已出蛋${completedTime(task.completedAt) ? ` · ${completedTime(task.completedAt)}` : ""}`
              : task.imagePolicy === "required"
                ? "需上传图片"
                : task.imagePolicy === "optional"
                  ? "图片选填"
                  : "一键打卡"}
          </span>
        </div>
        {task.description && !task.checkinId && <p>{task.description}</p>}
        {shownImages.length > 0 && (
          <div className="image-strip">
            {shownImages.map(image => (
              <div className="image-thumb" key={image.id}>
                <a href={image.url} target="_blank" rel="noreferrer">
                  <img src={image.url} alt={`${task.title}的打卡图片`} loading="lazy" />
                </a>
                {!task.checkinId && !readOnly && (
                  <button
                    type="button"
                    disabled={busy}
                    aria-label="移除图片"
                    className="image-remove"
                    onClick={() => setImages(current => current.filter(item => item.id !== image.id))}
                  >
                    <X />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        {!readOnly && !task.checkinId && task.imagePolicy !== "none" && (
          <div className="upload-control">
            <input
              type="file"
              ref={input}
              accept="image/*"
              multiple
              hidden
              onChange={event => void upload(event)}
            />
            <button
              type="button"
              className="secondary-button small"
              disabled={busy || images.length >= 3}
              onClick={() => input.current?.click()}
            >
              <UploadSimple />
              {busy ? "处理中…" : "上传图片"}
            </button>
            <span>
              <Image /> {images.length}/3 · 大图会自动压缩
            </span>
          </div>
        )}
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </div>
      {!readOnly && (
        <button
          ref={actionBtnRef}
          type="button"
          className={task.checkinId ? "text-button undo-button" : "primary-button checkin-button"}
          aria-label={task.checkinId ? `撤销“${task.title}”的打卡` : undefined}
          disabled={busy || (!task.checkinId && task.imagePolicy === "required" && !images.length)}
          onClick={() => void submit()}
        >
          {busy ? "处理中…" : task.checkinId ? "撤销" : "扭蛋打卡"}
        </button>
      )}
    </article>
  );
}
