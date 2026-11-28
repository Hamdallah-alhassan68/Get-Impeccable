import React, { useState } from "react";
import "./Podcast.css";
import heroImage from "../assets/slide7.jpg"; // Consistent hero background image

// Sample podcast data with placeholder YouTube video IDs & Spotify links
const podcastEpisodes = [
  {
    id: "ep1",
    title: "Building Self-Awareness & Habits for Personal Growth",
    category: "Self Improvement",
    duration: "28 min",
    date: "May 12, 2024",
    description:
      "In this opening episode, we dive into actionable daily habits, overcoming self-doubt, and setting strong personal foundations for growth.",
    youtubeId: "WL61BMFdQLQ", // YouTube video ID or URL
    spotifyUrl: "https://open.spotify.com/show/606XhHX7Rd48ivcpTUDMBj?si=W99wfKptT4yc4-HeAgXiTQ&utm_source=copy-link",
    youtubeUrl: "https://www.youtube.com/watch?v=WL61BMFdQLQ",
  },
  {
    id: "ep2",
    title: "Navigating Career Dynamics & Youth Mentorship",
    category: "Career Success",
    duration: "35 min",
    date: "Jun 04, 2024",
    description:
      "We discuss how young professionals can leverage mentorship, continuous learning, and adaptability to thrive in competitive environments.",
    youtubeId: "ffj3Hhq5GC0",
    spotifyUrl: "https://open.spotify.com/show/606XhHX7Rd48ivcpTUDMBj?si=W99wfKptT4yc4-HeAgXiTQ&utm_source=copy-link",
    youtubeUrl: "https://www.youtube.com/watch?v=ffj3Hhq5GC0",
  },
  {
    id: "ep3",
    title: "Smart Money Habits & Financial Literacy for Youth",
    category: "Financial Growth",
    duration: "42 min",
    date: "Jul 18, 2024",
    description:
      "Understanding money management, early saving strategies, and building long-term wealth foundations designed for young Pan-Africans.",
    youtubeId: "pV7A1kKo4oU",
    spotifyUrl: "https://open.spotify.com/show/606XhHX7Rd48ivcpTUDMBj?si=W99wfKptT4yc4-HeAgXiTQ&utm_source=copy-link",
    youtubeUrl: "https://www.youtube.com/watch?v=pV7A1kKo4oU",
  },
  {
    id: "ep4",
    title: "Mastering Communication & Meaningful Connections",
    category: "Relationship Enhancement",
    duration: "31 min",
    date: "Aug 22, 2024",
    description:
      "Exploring empathy, active listening, and building healthy, lasting relationships across family, work, and community circles.",
    youtubeId: "eoRyFALMn8M",
    spotifyUrl: "https://open.spotify.com/show/606XhHX7Rd48ivcpTUDMBj?si=W99wfKptT4yc4-HeAgXiTQ&utm_source=copy-link",
    youtubeUrl: "https://www.youtube.com/watch?v=eoRyFALMn8M",
  },
  {
    id: "ep5",
    title: "Youth Leadership & Driving Local Impact Across Africa",
    category: "Community & Impact",
    duration: "39 min",
    date: "Sep 15, 2024",
    description:
      "How youth-led initiatives can thinking globally while acting locally to solve pressing social challenges and inspire fellow youth.",
    youtubeId: "hbuBphz_zd4",
    spotifyUrl: "https://open.spotify.com/show/606XhHX7Rd48ivcpTUDMBj?si=W99wfKptT4yc4-HeAgXiTQ&utm_source=copy-link",
    youtubeUrl: "https://www.youtube.com/watch?v=hbuBphz_zd4",
  },
  {
    id: "ep6",
    title: "Unlocking Emotional Resilience & Mental Well-Being",
    category: "Self Improvement",
    duration: "33 min",
    date: "Oct 10, 2024",
    description:
      "Conversations around mental health, coping with pressure, and cultivating emotional resilience in a fast-changing world.",
    youtubeId: "WL61BMFdQLQ&t=2s",
    spotifyUrl: "https://open.spotify.com/show/606XhHX7Rd48ivcpTUDMBj?si=W99wfKptT4yc4-HeAgXiTQ&utm_source=copy-link",
    youtubeUrl: "https://www.youtube.com/watch?v=WL61BMFdQLQ&t=2s",
  },
];

const Podcast = () => {
  const [activeEpisode, setActiveEpisode] = useState(null);

  return (
    <>
      {/* ================= 1. HERO SECTION ================= */}
      <section className="podcast-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        {/* Dark linear gradient overlay matching About/Footer banner */}
        <div className="podcast-hero-overlay" aria-hidden="true" />

        <div className="podcast-hero-container">
          <span className="podcast-eyebrow">The Get Impeccable Podcast</span>
          <h1 className="podcast-hero-title">
            Conversations That <span className="podcast-hero-highlight">Empower & Transform</span>
          </h1>

          <p className="podcast-hero-description">
            Every conversation has the power to transform a life. Tune in to the Get Impeccable Podcast for actionable insights on career success, personal development, financial wisdom, and meaningful relationships.
            If you have expertise, a compelling story, or a project creating impact, we'd love to host you on our podcast.
          </p>

          <div className="podcast-hero-actions">
            <a
              href="https://open.spotify.com/show/606XhHX7Rd48ivcpTUDMBj?si=W99wfKptT4yc4-HeAgXiTQ&utm_source=copy-link"
              target="_blank"
              rel="noopener noreferrer"
              className="podcast-btn-spotify"
            >
              <svg className="podcast-platform-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141 C9.6 9.9 15 10.561 18.72 12.841c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.18-.1.2-1.02-.36-.18-.6.36-1.02 1.02-1.2 4.2-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.36z" />
              </svg>
              Listen on Spotify
            </a>

            <a
              href="https://www.youtube.com/results?search_query=get+impeccable"
              target="_blank"
              rel="noopener noreferrer"
              className="podcast-btn-youtube"
            >
              <svg className="podcast-platform-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Watch on YouTube
            </a>
          </div>
        </div>
      </section>

      {/* ================= 2. EPISODES GRID ================= */}
      <section className="podcast-episodes" id="episodes">
        <div className="podcast-section-header">
          <span className="podcast-section-eyebrow">Recent Episodes</span>
          <h2 className="podcast-section-title">Explore Our Podcast Library</h2>
          <span className="podcast-underline" aria-hidden="true"></span>
          <p className="podcast-section-text">
            Listen or watch our latest discussions designed to help you build habits, grow your career,
            and unlock your highest potential.
          </p>
        </div>

        <div className="podcast-grid">
          {podcastEpisodes.map((ep) => (
            <article className="podcast-card" key={ep.id}>
              {/* Card Media Preview */}
              <div className="podcast-card-media">
                <img
                  src={`https://img.youtube.com/vi/${ep.youtubeId}/hqdefault.jpg`}
                  alt={ep.title}
                  className="podcast-card-thumbnail"
                />
                <div className="podcast-card-overlay-play">
                  <button
                    className="podcast-play-btn"
                    onClick={() => setActiveEpisode(ep)}
                    aria-label={`Play episode ${ep.title}`}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
                <span className="podcast-duration-badge">{ep.duration}</span>
              </div>

              {/* Card Body */}
              <div className="podcast-card-content">
                <div className="podcast-card-meta">
                  <span className="podcast-category-badge">{ep.category}</span>
                  <span className="podcast-date">{ep.date}</span>
                </div>

                <h3 className="podcast-card-title">{ep.title}</h3>
                <p className="podcast-card-desc">{ep.description}</p>

                {/* Direct Platform Action Buttons */}
                <div className="podcast-card-actions">
                  <a
                    href={ep.spotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="podcast-card-btn spotify"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141 C9.6 9.9 15 10.561 18.72 12.841c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.18-.1.2-1.02-.36-.18-.6.36-1.02 1.02-1.2 4.2-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.36z" />
                    </svg>
                    Listen on Spotify
                  </a>

                  <a
                    href={ep.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="podcast-card-btn youtube"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                    Watch on YouTube
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= 3. IN-PAGE VIDEO PLAYER MODAL ================= */}
      {activeEpisode && (
        <div className="podcast-modal-backdrop" onClick={() => setActiveEpisode(null)}>
          <div className="podcast-modal-container" onClick={(e) => e.stopPropagation()}>
            <button
              className="podcast-modal-close"
              onClick={() => setActiveEpisode(null)}
              aria-label="Close modal"
            >
              ✕
            </button>
            <div className="podcast-modal-video-wrapper">
              <iframe
                src={`https://www.youtube.com/embed/${activeEpisode.youtubeId}?autoplay=1`}
                title={activeEpisode.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="podcast-modal-info">
              <h3>{activeEpisode.title}</h3>
              <p>{activeEpisode.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Podcast;