import React, { createContext, useContext, useEffect, useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleDollarToSlot, faDiamond, faFaceGrinStars, faHandshake, faBookOpen } from '@fortawesome/free-solid-svg-icons';
import { Link } from "react-router-dom";
import "./Popup.css";

const PopupContext = createContext({ openPopup: () => {}, closePopup: () => {} });

export function usePopup() {
  return useContext(PopupContext);
}

/* Config for each popup type. `incoming` is the "exciting" celebration style. */
const POPUP_CONFIG = {
  donate: {
    badge: "Give the Gift of Growth",
    title: "Donate to a Course",
    text:
      "Your gift can sponsor a young African into a class — AI Fundamentals, Entrepreneurial Minds, Apt Mind, and more.",
    tone: "gold",
    actionLabel: "Donate Now",
    actionTo: "/donate",
  },
  partner: {
    badge: "Together We Grow",
    title: "Partner With Us",
    text:
      "We're looking for partners — especially in Ghana as we expand. Fund a program, sponsor a delegate, or co-create with us.",
    tone: "gold",
    actionLabel: "Apply to Partner",
    actionTo: "/partner",
  },
  opportunities: {
    badge: "Openings Right Now",
    title: "Current Opportunities",
    text:
      "Delegates, volunteers, and program cohorts are open right now across Cameroon, Kenya, and Ghana.",
    tone: "gold",
    actionLabel: "See Opportunities",
    actionTo: "/opportunities",
  },
  incoming: {
    badge: "Big News",
    title: "We're Coming to Ghana!",
    text:
      "Get Impeccable is expanding to Ghana — and we're looking for partners, delegates, and program champions to grow with us.",
    tone: "celebrate",
    actionLabel: "Join the Ghana Launch",
    actionTo: "/opportunities",
  },
  "book-launch": {
    badge: "Coming Soon",
    title: "Get Ready for Our Book Launch",
    text:
      "A new book from Get Impeccable is on the way. Contact our team to learn more about the launch.",
    tone: "celebrate",
    actionLabel: "Contact Our Team",
    actionTo: "/contact",
  },
};

function PopupCard({ type }) {
  const { closePopup } = usePopup();
  const cfg = POPUP_CONFIG[type] || POPUP_CONFIG.donate;
  const toneClass = cfg.tone === "celebrate" ? "popup--celebrate" : "popup--gold";

  return (
    <div className={`popup-card ${toneClass}`} role="dialog" aria-modal="true" aria-label={cfg.title}>
      <button type="button" className="popup-close" onClick={closePopup} aria-label="Close">
        ✕
      </button>

      <span className="popup-badge">{cfg.badge}</span>
      <h3 className="popup-title">{cfg.title}</h3>
      <p className="popup-text">{cfg.text}</p>

      <div className="popup-actions">
        <Link to={cfg.actionTo} className="popup-btn" onClick={closePopup}>
          {cfg.actionLabel} <span aria-hidden="true">→</span>
        </Link>
        <button type="button" className="popup-btn ghost" onClick={closePopup}>
          Maybe Later
        </button>
      </div>
    </div>
  );
}

export function PopupProvider({ children }) {
  const [popup, setPopup] = useState(null);

  const openPopup = (type) => setPopup(type);
  const closePopup = () => setPopup(null);

  useEffect(() => {
    if (!popup) return;
    const onKey = (e) => {
      if (e.key === "Escape") closePopup();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [popup]);

  return (
    <PopupContext.Provider value={{ openPopup, closePopup }}>
      {children}
      {popup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div onClick={(e) => e.stopPropagation()}>
            <PopupCard type={popup} />
          </div>
        </div>
      )}
    </PopupContext.Provider>
  );
}

/* Floating quick-action popup triggers shown across the site. */
export function QuickActions() {
  const { openPopup } = usePopup();
  const items = [
    { type: "incoming", label: "Ghana Launch", icon: faDiamond },
    { type: "book-launch", label: "Book Launch", icon: faBookOpen },
    { type: "opportunities", label: "Opportunities", icon: faFaceGrinStars},
    { type: "partner", label: "Partner With Us", icon: faHandshake},
    { type: "donate", label: "Donate to a Course", icon: faCircleDollarToSlot},
  ];
  return (
    <div className="quick-actions" aria-label="Quick actions">
      {items.map((i) => (
        <button key={i.type} type="button" className="qa-btn" onClick={() => openPopup(i.type)} aria-label={i.label}>
          <span aria-hidden="true"><FontAwesomeIcon icon={i.icon} /></span>
          <span className="qa-label">{i.label}</span>
        </button>
      ))}
    </div>
  );
}
