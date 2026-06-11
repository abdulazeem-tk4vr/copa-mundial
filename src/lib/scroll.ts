export function scrollToTop(): void {
  const root = document.documentElement;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.scrollTop = 0;
    return;
  }
  root.scrollTo({ top: 0, behavior: "smooth" });
}
