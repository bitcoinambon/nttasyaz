import React, { useState } from "react";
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

function TopNav() {
  return (
    <nav className="top-nav" aria-label="Primary navigation">
      <div className="top-nav-inner">
        <a className="logo" href="#" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
          <InstagramLogo />
        </a>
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

function PostGrid() {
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
        <button type="button" className="cta">
          Show more posts from {profile.username}
        </button>
      </div>
    </div>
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

export default function App() {
  const [tab, setTab] = useState("posts");

  return (
    <>
      <TopNav />
      <main className="main">
        <div className="container">
          <ProfileHeader />
          <Tabs active={tab} onChange={setTab} />
          {tab === "posts" ? (
            <PostGrid />
          ) : (
            <div className="empty-tab">
              {tab === "reels" ? "Reels" : "Photos of you"}
            </div>
          )}
        </div>
        <Footer />
      </main>
    </>
  );
}
