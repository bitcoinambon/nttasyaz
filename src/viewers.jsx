import { useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./icons.jsx";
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
  const src = slides[slide];

  useEffect(() => {
    const timer = setTimeout(onNext, 5000);
    return () => clearTimeout(timer);
  }, [highlight, slide]);

  if (!src) return null;

  return (
    <div
      className="story-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`Highlight ${highlight} foto ${slide + 1} dari ${slides.length}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button type="button" className="viewer-close story-close" aria-label="Tutup" onClick={onClose}>
        <CloseIcon />
      </button>

      <div className="story-wrap">
        <button
          type="button"
          className="viewer-nav story-arrow story-prev"
          aria-label="Foto sebelumnya"
          onClick={onPrev}
        >
          <ChevronLeftIcon />
        </button>

        <div className="story-shell">
          <div className="story-shade" />

          <div className="story-progress">
            {slides.map((_, i) => (
              <span
                key={`${highlight}-${slide}-${i}`}
                className={i < slide ? "done" : i === slide ? "active" : ""}
              />
            ))}
          </div>

          <header className="story-head">
            <img src={`/assets/highlight-${highlight}.jpg`} alt="" />
            <div className="story-head-text">
              <span className="story-title">Highlight {highlight}</span>
              <span className="story-sub">{username}</span>
            </div>
          </header>

          <div className="story-media" key={`${highlight}-${slide}`}>
            <img src={src} alt={`Highlight ${highlight} foto ${slide + 1}`} />
          </div>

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
          className="viewer-nav story-arrow story-next"
          aria-label="Foto berikutnya"
          onClick={onNext}
        >
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
}
