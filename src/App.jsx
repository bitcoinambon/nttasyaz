import React, { useState } from "react";
import {
  InstagramLogo,
  PlayIcon,
  PostsIcon,
  ReelsIcon,
  TaggedIcon,
  LinkIcon,
  CarouselIcon,
  ChevronDownIcon,
} from "./icons.jsx";
import { PostViewer, ReelsViewer, StoryViewer, formatCount } from "./viewers.jsx";
import { highlightMedia } from "./highlightMedia.js";
import { reels } from "./reels.js";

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

const postDates = [
  "November 6, 2026",
  "October 10, 2026",
  "September 19, 2026",
  "September 7, 2026",
  "August 24, 2026",
  "July 31, 2026",
  "July 23, 2026",
  "July 13, 2026",
  "June 26, 2026",
  "May 15, 2026",
  "May 10, 2026",
  "April 19, 2026",
];

const posts = Array.from({ length: 12 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return {
    id: n,
    src: `/assets/post-${n}.jpg`,
    alt: `Photo by ${profile.displayName} (@${profile.username}) on Instagram`,
    date: postDates[i],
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

function ProfileHeader({ onHighlight }) {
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
        {highlights.map((h, i) => (
          <button
            type="button"
            className="highlight"
            key={h.label}
            aria-label={`Buka highlight ${i + 1} (${highlightMedia[i + 1].length} foto)`}
            onClick={() => onHighlight(i + 1)}
          >
            <span className="highlight-ring">
              <img src={h.src} alt={`${profile.username}'s highlight story picture`} />
            </span>
            <span className="highlight-label">&lrm;</span>
          </button>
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

function PostGrid({ onOpen }) {
  return (
    <div className="grid-wrap">
      <div className="grid">
        {posts.map((post, i) => (
          <a
            className="cell"
            key={post.id}
            href="#"
            aria-label={`Buka ${post.alt}`}
            onClick={(e) => {
              e.preventDefault();
              onOpen(i);
            }}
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

function ReelsGrid({ onOpen }) {
  return (
    <div className="reels-grid-wrap">
      <div className="reels-grid">
        {reels.map((reel, i) => (
          <button
            type="button"
            className="reel-cell"
            key={reel.code}
            aria-label={`Putar reel: ${reel.caption || reel.date}`}
            onClick={() => onOpen(i)}
          >
            <img src={reel.cover} alt="" loading="lazy" />
            <span className="reel-cell-plays">
              <PlayIcon />
              {formatCount(reel.plays)}
            </span>
          </button>
        ))}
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
  const [postIndex, setPostIndex] = useState(null);
  const [reelIndex, setReelIndex] = useState(null);
  const [story, setStory] = useState(null);

  const closePost = () => setPostIndex(null);
  const prevPost = () => setPostIndex((i) => (i > 0 ? i - 1 : i));
  const nextPost = () => setPostIndex((i) => (i < posts.length - 1 ? i + 1 : i));

  const closeReel = () => setReelIndex(null);
  const prevReel = () => setReelIndex((i) => (i > 0 ? i - 1 : i));
  const nextReel = () => setReelIndex((i) => (i < reels.length - 1 ? i + 1 : i));

  const closeStory = () => setStory(null);
  const nextStory = () => {
    setStory((s) => {
      if (!s) return s;
      if (s.slide < highlightMedia[s.highlight].length - 1) {
        return { ...s, slide: s.slide + 1 };
      }
      return s.highlight < 3 ? { highlight: s.highlight + 1, slide: 0 } : null;
    });
  };
  const prevStory = () => {
    setStory((s) => {
      if (!s) return s;
      if (s.slide > 0) return { ...s, slide: s.slide - 1 };
      return s.highlight > 1
        ? { highlight: s.highlight - 1, slide: highlightMedia[s.highlight - 1].length - 1 }
        : s;
    });
  };

  return (
    <>
      <TopNav />
      <main className="main">
        <div className="container">
          <ProfileHeader onHighlight={(highlight) => setStory({ highlight, slide: 0 })} />
          <Tabs active={tab} onChange={setTab} />
          {tab === "posts" && <PostGrid onOpen={setPostIndex} />}
          {tab === "reels" && <ReelsGrid onOpen={setReelIndex} />}
          {tab === "tagged" && <div className="empty-tab">Photos of you</div>}
        </div>
        <Footer />
      </main>

      {postIndex !== null && (
        <PostViewer
          index={postIndex}
          total={posts.length}
          post={posts[postIndex]}
          username={profile.username}
          onClose={closePost}
          onPrev={prevPost}
          onNext={nextPost}
        />
      )}

      {reelIndex !== null && (
        <ReelsViewer
          index={reelIndex}
          reels={reels}
          username={profile.username}
          onClose={closeReel}
          onPrev={prevReel}
          onNext={nextReel}
        />
      )}

      {story && (
        <StoryViewer
          highlight={story.highlight}
          slide={story.slide}
          username={profile.username}
          onClose={closeStory}
          onNext={nextStory}
          onPrev={prevStory}
        />
      )}
    </>
  );
}
