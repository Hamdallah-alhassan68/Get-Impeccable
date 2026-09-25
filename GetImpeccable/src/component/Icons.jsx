/* =====================================================================
   GET IMPECCABLE — Icon set (inline SVG, no emojis)
   All icons inherit the current text color via fill="currentColor" and
   size through the wrapping CSS. viewBox is 0 0 24 24.
   ===================================================================== */

const L = 24;

function Svg({ children, title }) {
  return (
    <svg
      viewBox={`0 0 ${L} ${L}`}
      width="20"
      height="20"
      fill="currentColor"
      role="img"
      aria-hidden="true"
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/* ---- Partnerships & people ---- */

export const IconHandshake = () => (
  <Svg title="Partnership">
    <circle cx="9" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="15" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
  </Svg>
);

export const IconUsers = () => (
  <Svg title="People">
    <circle cx="8" cy="9" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="16" cy="9" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M8 13c-1 7 3 4 3 3zM16 13c1 7-3 4-3 3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

export const IconHeart = () => (
  <Svg title="Passion">
    <circle cx="8.5" cy="9" r="4.2" fill="currentColor" />
    <circle cx="15.5" cy="9" r="4.2" fill="currentColor" />
    <path d="M8.5 13h7v6h-7z" fill="currentColor" />
  </Svg>
);

/* ---- Institutions & resources ---- */

export const IconBuilding = () => (
  <Svg title="Institution">
    <rect x="5" y="5" width="14" height="13" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M8 8h8v2h-8v2h8M9 14h6" fill="none" stroke="currentColor" strokeWidth="2" />
  </Svg>
);

export const IconSeedling = () => (
  <Svg title="Resources / growth">
    <path d="M12 21v-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M11 14c0 2 1 4-1 4 1 1z" fill="none" stroke="currentColor" strokeWidth="1.6" transform="rotate(-35 11 14)" />
    <path d="M13 14c0 2-1 4 1 4-1 1z" fill="none" stroke="currentColor" strokeWidth="1.6" transform="rotate(35 13 14)" />
  </Svg>
);

export const IconSpeech = () => (
  <Svg title="Media & advocacy">
    <circle cx="13" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M13 17l-3 3l-3 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

export const IconMic = () => (
  <Svg title="Facilitation">
    <rect x="10.5" y="14" width="3" height="6" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="9" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M8.5 8a3.5 2 0 1 0 7 0z" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </Svg>
);

export const IconCap = () => (
  <Svg title="Education / graduation">
    <rect x="6" y="6" width="12" height="2.5" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M9 8.5v5M15 8.5v1.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

export const IconBook = () => (
  <Svg title="Learning">
    <rect x="5" y="6" width="14" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 6v12M7 12h10" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </Svg>
);

/* ---- Money, time & commerce ---- */

export const IconClock = () => (
  <Svg title="Time">
    <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 12v-6.5M12 12l5 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

export const IconCart = () => (
  <Svg title="Order">
    <path d="M6 8h12v2h-12v8h12" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M7 8c0 2 3 3 1 3-2 1z" fill="currentColor" />
  </Svg>
);

export const IconDownload = () => (
  <Svg title="Download">
    <rect x="7" y="6" width="10" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 6v-3M12 10l0 2-4 2M9 15l6 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

/* ---- Tech & innovation ---- */

export const IconChip = () => (
  <Svg title="Technology / AI">
    <rect x="6" y="6" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M9 9h6v6h-6v6" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </Svg>
);

export const IconBrain = () => (
  <Svg title="Mind / Apt Mind">
    <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M8 12c0 3 3 2 5 0 2-4z" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M16 12c0 3-3 2-5 0-2-4z" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </Svg>
);

export const IconRocket = () => (
  <Svg title="Launch">
    <path d="M10 6l2-4l2 4z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <rect x="9.5" y="6" width="5" height="11" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M10 17l2 3l2-3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

export const IconDrop = () => (
  <Svg title="Health / water">
    <path d="M12 4c3 2 5 5 2 10z" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 13v6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

/* ---- Global & location ---- */

export const IconGlobe = () => (
  <Svg title="Pan-African">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 3v18M3 12h18" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </Svg>
);

export const IconPin = () => (
  <Svg title="Location">
    <circle cx="12" cy="7" r="4.5" fill="currentColor" />
    <path d="M12 11l0 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </Svg>
);

/* ---- Communication & celebration ---- */

export const IconMail = () => (
  <Svg title="Email">
    <path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z" />
  </Svg>
);

export const IconBell = () => (
  <Svg title="Notification">
    <path d="M8 4a4 7 0 1 0 8 7z" fill="none" stroke="currentColor" strokeWidth="2" />
    <rect x="10.5" y="17" width="3" height="2.5" rx="1" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 19.5v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);

export const IconDiamond = () => (
  <Svg title="Highlight">
    <path d="M12 3l6 9 6 9-12 0z" fill="currentColor" />
    <path d="M12 21l-6-9-6-9 12 0" fill="currentColor" />
  </Svg>
);

export const IconCheck = () => (
  <Svg title="Check">
    <path d="M6 19c0-2 1-3 2-4 1-3 0 0-1-1-2-2-1-3 0-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

export const IconGift = () => (
  <Svg title="Gift">
    <rect x="5" y="7" width="14" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 7v12M5 13h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);