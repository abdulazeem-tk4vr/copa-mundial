import { useEffect, useState } from "react";
import { scrollToTop } from "../lib/scroll";

const SHOW_AFTER_PX = 320;

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const show = window.scrollY > SHOW_AFTER_PX;
      setVisible((prev) => (prev === show ? prev : show));
      raf = 0;
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      type="button"
      className={`scroll-top-btn${visible ? " visible" : ""}`}
      aria-label="Scroll to top"
      title="Back to top"
      onClick={() => scrollToTop()}
    >
      <span className="scroll-top-arrow" aria-hidden="true">
        ↑
      </span>
    </button>
  );
}
