import { useEffect, useRef, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  CommentIcon,
  HeartIcon,
  InstagramLogo,
  MoreIcon,
  MusicIcon,
  MutedIcon,
  PauseIcon,
  PlayIcon,
  SaveIcon,
  ShareIcon,
  VolumeIcon,
} from "./icons.jsx";
import { highlightMedia } from "./highlightMedia.js";

function useViewerKeys(onClose, onPrev, onNext) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose, onPrev, onNext]);
}

function formatStoryTime(takenAt) {
  if (!takenAt) return "";
  const seconds = Math.max(0, Date.now() / 1000 - takenAt);
  const weeks = Math.floor(seconds / 604800);
  if (weeks >= 1) return `${weeks}w`;
  const days = Math.floor(seconds / 86400);
  if (days >= 1) return `${days}d`;
  const hours = Math.floor(seconds / 3600);
  return hours >= 1 ? `${hours}j` : "baru";
}

export function formatCount(value) {
  if (value == null) return "";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(".0", "")} jt`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1).replace(".0", "")} rb`;
  return String(value);
}

export function PostViewer({ index, total, post, username, onClose, onPrev, onNext }) {
  useViewerKeys(onClose, onPrev, onNext);

  return (
    <div
      className="post-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Post ${index + 1} dari ${total} oleh ${username}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button type="button" className="viewer-close" aria-label="Tutup" onClick={onClose}>
        <CloseIcon />
      </button>

      <button
        type="button"
        className="viewer-nav post-prev"
        aria-label="Post sebelumnya"
        disabled={index === 0}
        onClick={onPrev}
      >
        <ChevronLeftIcon />
      </button>

      <figure className="post-card">
        <header className="post-head">
          <img className="post-head-avatar" src="/assets/avatar.jpg" alt="" />
          <div className="post-head-text">
            <span className="post-head-user">{username}</span>
            <span className="post-head-date">{post.date}</span>
          </div>
          <span className="post-count">
            {index + 1}/{total}
          </span>
        </header>
        <div className="post-stage">
          <img src={post.src} alt={post.alt} />
        </div>
      </figure>

      <button
        type="button"
        className="viewer-nav post-next"
        aria-label="Post berikutnya"
        disabled={index === total - 1}
        onClick={onNext}
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
}

export function StoryViewer({ highlight, slide, username, onClose, onNext, onPrev }) {
  useViewerKeys(onClose, onPrev, onNext);
  const slides = highlightMedia[highlight] || [];
  const current = slides[slide];
  const src = current?.src;
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setPaused(false);
  }, [highlight, slide]);

  useEffect(() => {
    if (paused) return undefined;
    const timer = setTimeout(onNext, 5000);
    return () => clearTimeout(timer);
  }, [highlight, slide, paused]);

  if (!src) return null;

  const atStart = highlight === 1 && slide === 0;
  const atEnd = highlight === 3 && slide === slides.length - 1;

  return (
    <div
      className="story-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Highlight ${highlight} foto ${slide + 1} dari ${slides.length}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <a className="story-brand" href="#" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
        <InstagramLogo />
      </a>

      <button type="button" className="story-close" aria-label="Tutup" onClick={onClose}>
        <CloseIcon />
      </button>

      <div className="story-wrap">
        <button
          type="button"
          className="story-arrow story-prev"
          aria-label="Foto sebelumnya"
          disabled={atStart}
          onClick={onPrev}
        >
          <ChevronLeftIcon />
        </button>

        <div className="story-shell">
          <div className="story-media" key={`${highlight}-${slide}`}>
            <img src={src} alt={`Highlight ${highlight} foto ${slide + 1}`} />
          </div>

          <div className="story-shade-top" />
          <div className="story-shade-bottom" />

          <div className="story-progress">
            {slides.map((_, i) => (
              <span
                key={`${highlight}-${slide}-${i}`}
                className={i < slide ? "done" : i === slide ? "active" : ""}
              />
            ))}
          </div>

          <header className="story-head">
            <img className="story-avatar" src={`/assets/highlight-${highlight}.jpg`} alt="" />
            <span className="story-time">{formatStoryTime(current.takenAt)}</span>
            <div className="story-head-actions">
              <button
                type="button"
                className="story-icon story-pause"
                aria-label={paused ? "Putar" : "Jeda"}
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? <PlayIcon /> : <PauseIcon />}
              </button>
              <button type="button" className="story-icon story-options" aria-label="Opsi">
                <MoreIcon />
              </button>
            </div>
          </header>

          <button type="button" className="story-icon story-like" aria-label="Suka">
            <HeartIcon />
          </button>

          <button
            type="button"
            className="story-tap prev"
            aria-label="Foto sebelumnya"
            onClick={onPrev}
          />
          <button
            type="button"
            className="story-tap next"
            aria-label="Foto berikutnya"
            onClick={onNext}
          />
        </div>

        <button
          type="button"
          className="story-arrow story-next"
          aria-label="Foto berikutnya"
          disabled={atEnd}
          onClick={onNext}
        >
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
}

export function ReelsViewer({ index, reels, username, onClose, onPrev, onNext }) {
  useViewerKeys(onClose, onPrev, onNext);
  const reel = reels[index];
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setPaused(false);
    setProgress(0);
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    const attempt = video.play();
    if (attempt?.catch) {
      attempt.catch(() => {
        video.muted = true;
        setMuted(true);
        video.play().catch(() => {});
      });
    }
  }, [index]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
  }, [muted]);

  if (!reel) return null;

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  };

  const atStart = index === 0;
  const atEnd = index === reels.length - 1;

  return (
    <div
      className="reel-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Reel ${index + 1} dari ${reels.length} oleh ${username}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="reel-backdrop"
        style={{ backgroundImage: `url(${reel.cover})` }}
        aria-hidden="true"
      />
      <div className="reel-veil" aria-hidden="true" />

      <button type="button" className="story-close" aria-label="Tutup" onClick={onClose}>
        <CloseIcon />
      </button>

      <div className="reel-wrap">
        <button
          type="button"
          className="story-arrow reel-prev"
          aria-label="Reel sebelumnya"
          disabled={atStart}
          onClick={onPrev}
        >
          <ChevronLeftIcon />
        </button>

        <div className="reel-shell">
          <button
            type="button"
            className="reel-stage"
            aria-label={paused ? "Putar" : "Jeda"}
            onClick={togglePlay}
          >
            <video
              ref={videoRef}
              className="reel-video"
              src={reel.video}
              poster={reel.cover}
              loop
              playsInline
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (v.duration) setProgress((v.currentTime / v.duration) * 100);
              }}
              onPlay={() => setPaused(false)}
              onPause={() => setPaused(true)}
            />
            {paused && (
              <span className="reel-play-badge">
                <PlayIcon />
              </span>
            )}
          </button>

          <div className="reel-shade-top" />
          <div className="reel-shade-bottom" />

          <header className="reel-head">
            <span className="reel-title">Reels</span>
            <button
              type="button"
              className="reel-mute"
              aria-label={muted ? "Nyalakan suara" : "Bisukan suara"}
              onClick={() => setMuted((m) => !m)}
            >
              {muted ? <MutedIcon /> : <VolumeIcon />}
            </button>
          </header>

          <div className="reel-actions">
            <button type="button" className="reel-action" aria-label="Suka">
              <HeartIcon />
            </button>
            <button type="button" className="reel-action" aria-label="Komentar">
              <CommentIcon />
            </button>
            <button type="button" className="reel-action" aria-label="Bagikan">
              <ShareIcon />
            </button>
            <button type="button" className="reel-action" aria-label="Simpan">
              <SaveIcon />
            </button>
            <button type="button" className="reel-action" aria-label="Opsi lainnya">
              <MoreIcon />
            </button>
          </div>

          <div className="reel-meta">
            <div className="reel-user">
              <img className="reel-avatar" src="/assets/avatar.jpg" alt="" />
              <span className="reel-username">{username}</span>
              <button type="button" className="reel-follow">
                Follow
              </button>
            </div>
            {reel.caption && <p className="reel-caption">{reel.caption}</p>}
            <div className="reel-audio">
              <span className="reel-audio-icon">
                <MusicIcon />
              </span>
              <span className="reel-audio-text">Original audio · {username}</span>
            </div>
            <div className="reel-stats">
              <span className="reel-plays">
                <PlayIcon />
                {formatCount(reel.plays)} putar
              </span>
              <span>{reel.date}</span>
            </div>
          </div>

          <div className="reel-progress">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <button
          type="button"
          className="story-arrow reel-next"
          aria-label="Reel berikutnya"
          disabled={atEnd}
          onClick={onNext}
        >
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
}
