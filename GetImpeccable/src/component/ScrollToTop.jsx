import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/* Standard React Router helper — jumps to the top of the page whenever the
   route changes, so every new page opens on its hero/header instead of
   keeping the previous page's scroll position (which made it look like the
   navbar was showing the footer). */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // For in-page hash links (e.g. #stories, #apply) let the browser scroll
    // to the target element instead of forcing the top of the page.
    if (hash) return;

    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname, hash]);

  return null;
}

export default ScrollToTop;