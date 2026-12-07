import React, { useEffect, useState } from "react";
import {
  InstagramLogo,
  PostsIcon,
  ReelsIcon,
  TaggedIcon,
  LinkIcon,
  CarouselIcon,
  ChevronDownIcon,
} from "./icons.jsx";

const profile = {
  username: "nttasyaz",
  displayName: "☾︎",
  followers: "69.4K",
  following: "392",
  posts: 12,
  bioLines: [
    "for business inq :",
    "0819-1917-0467 (SA)",
    "@t.ey9s @t.recloth",
    "part of @sa_agency00",
  ],
  website: "linkrz.id/SBITbersamaKakTasya",
  websiteHref: "https://linkrz.id/SBITbersamaKakTasya",
};

const highlights = [
  { src: "/assets/highlight-1.jpg", label: "highlight 1" },
  { src: "/assets/highlight-2.jpg", label: "highlight 2" },
  { src: "/assets/highlight-3.jpg", label: "highlight 3" },
];

const posts = Array.from({ length: 12 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return {
    id: n,
    src: `/assets/post-${n}.jpg`,
    alt: `Photo by ${profile.displayName} (@${profile.username}) on Instagram`,
    carousel: i > 0,
  };
});

const footerLinks = [
  "Meta",
  "About",
  "Blog",
  "Jobs",
  "Help",
  "API",
  "Privacy",
  "Terms",
  "Locations",
  "Popular",
  "Instagram Lite",
  "Meta AI",
  "Muse",
  "Threads",
  "Contact Uploading & Non-Users",
  "Meta Verified",
  "Meta in Indonesia",
];

function TopNav({ onLogin, onSignup }) {
  return (
    <nav className="top-nav" aria-label="Primary navigation">
      <div className="top-nav-inner">
        <a className="logo" href="#" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
          <InstagramLogo />
        </a>
        <div className="nav-actions">
          <button type="button" className="login-btn" onClick={onLogin}>
            Log In
          </button>
          <button type="button" className="signup-link" onClick={onSignup}>
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
}

function ProfileHeader() {
  return (
    <header className="profile-header">
      <section className="profile-info">
        <div className="avatar-col">
          <img
            className="avatar"
            src="/assets/avatar.jpg"
            alt={`${profile.username}'s profile picture`}
            width="150"
            height="150"
          />
        </div>
        <div className="info-col">
          <h2 className="username">{profile.username}</h2>
          <ul className="stats">
            <li>
              <b>{profile.followers}</b> <span>followers</span>
            </li>
            <li>
              <b>{profile.following}</b> <span>following</span>
            </li>
          </ul>
          <div className="bio">
            <div className="bio-name">{profile.displayName}</div>
            <div className="bio-text">
              {profile.bioLines.map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < profile.bioLines.length - 1 && <br />}
                </React.Fragment>
              ))}
            </div>
            <a
              className="bio-link"
              href={profile.websiteHref}
              target="_blank"
              rel="noreferrer"
            >
              <LinkIcon />
              <span>{profile.website}</span>
            </a>
          </div>
        </div>
      </section>

      <section className="highlights" aria-label="Story highlights">
        {highlights.map((h) => (
          <div className="highlight" key={h.label}>
            <div className="highlight-ring">
              <img src={h.src} alt={`${profile.username}'s highlight story picture`} />
            </div>
            <div className="highlight-label">&lrm;</div>
          </div>
        ))}
      </section>
    </header>
  );
}

function Tabs({ active, onChange }) {
  const tabs = [
    { id: "posts", label: "Posts", Icon: PostsIcon },
    { id: "reels", label: "Reels", Icon: ReelsIcon },
    { id: "tagged", label: "Tagged", Icon: TaggedIcon },
  ];
  return (
    <div className="tabs" role="tablist" aria-label="Profile tabs">
      {tabs.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={active === id}
          aria-label={label}
          className={`tab${active === id ? " active" : ""}`}
          onClick={() => onChange(id)}
        >
          <Icon />
        </button>
      ))}
    </div>
  );
}

function PostGrid({ onShowMore }) {
  return (
    <div className="grid-wrap">
      <div className="grid">
        {posts.map((post) => (
          <a
            className="cell"
            key={post.id}
            href="#"
            aria-label={post.alt}
            onClick={(e) => e.preventDefault()}
          >
            <img src={post.src} alt={post.alt} loading="lazy" />
            {post.carousel && (
              <span className="carousel-badge">
                <CarouselIcon />
              </span>
            )}
          </a>
        ))}
      </div>
      <div className="cta-wrap">
        <button type="button" className="cta" onClick={onShowMore}>
          Show more posts from {profile.username}
        </button>
      </div>
    </div>
  );
}

function Suggestions() {
  const [following, setFollowing] = useState(false);
  return (
    <section className="suggested">
      <div className="suggested-head">
        <h4>Accounts you might like</h4>
        <a href="#" onClick={(e) => e.preventDefault()}>
          See all
        </a>
      </div>
      <div className="card-row">
        <div className="card">
          <img
            className="card-avatar"
            src="/assets/suggested-avatar.jpg"
            alt="shafanajla's profile picture"
          />
          <div className="card-username">shafanajla</div>
          <button
            type="button"
            className="follow-btn"
            onClick={() => setFollowing((v) => !v)}
          >
            {following ? "Following" : "Follow"}
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        {footerLinks.map((link) => (
          <a key={link} href="#" onClick={(e) => e.preventDefault()}>
            {link}
          </a>
        ))}
      </div>
      <div className="footer-meta">
        <button type="button" className="lang-btn">
          English
          <ChevronDownIcon />
        </button>
        <span>© 2026 Instagram from Meta</span>
      </div>
    </footer>
  );
}

function LoginModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={`See photos, videos and more from ${profile.username}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"
              fill="currentColor"
            />
          </svg>
        </button>
        <img className="modal-avatar" src="/assets/avatar.jpg" alt="" />
        <h3>See photos, videos and more from {profile.username}</h3>
        <p className="modal-sub">Sign up and never miss a post from {profile.username}.</p>
        <p className="modal-legal">
          By continuing, you agree to Instagram's{" "}
          <a href="#" onClick={(e) => e.preventDefault()}>
            Terms of Use
          </a>{" "}
          and{" "}
          <a href="#" onClick={(e) => e.preventDefault()}>
            Privacy Policy
          </a>
          .
        </p>
        <button type="button" className="modal-signup">
          Sign up
        </button>
        <button type="button" className="modal-login">
          Log in
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("posts");
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <TopNav onLogin={() => setModalOpen(true)} onSignup={() => setModalOpen(true)} />
      <main className="main">
        <div className="container">
          <ProfileHeader />
          <Tabs active={tab} onChange={setTab} />
          {tab === "posts" ? (
            <PostGrid onShowMore={() => setModalOpen(true)} />
          ) : (
            <div className="empty-tab">
              {tab === "reels" ? "Reels" : "Photos of you"}
            </div>
          )}
          <Suggestions />
        </div>
        <Footer />
      </main>
      <LoginModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
