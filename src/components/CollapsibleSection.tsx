import { useId, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface CollapsibleSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  storageKey: string;
  defaultOpen?: boolean;
  count?: number;
  badge?: string;
  scope?: string;
  className?: string;
  children: ReactNode;
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`section-chevron-icon${open ? " open" : ""}`}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CollapsibleSection({
  id,
  title,
  subtitle,
  storageKey,
  defaultOpen = true,
  count,
  badge,
  scope,
  className,
  children,
}: CollapsibleSectionProps) {
  const panelId = useId();
  const [open, setOpen] = useLocalStorage(storageKey, defaultOpen);

  const countText =
    count !== undefined ? `${count} ${count === 1 ? "match" : "matches"}` : null;
  const badgeText = badge ?? countText;

  return (
    <section
      id={id}
      className={`collapsible-section${open ? " open" : " closed"}${className ? ` ${className}` : ""}`}
    >
      <button
        type="button"
        className="section-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="section-toggle-main">
          <span className="section-title-row">
            <h2>
              {title}
              {scope ? <span className="section-scope"> {scope}</span> : null}
            </h2>
            {badgeText ? <span className="section-count">{badgeText}</span> : null}
          </span>
          {subtitle ? <p className="sub section-sub">{subtitle}</p> : null}
          <span className="section-hint">{open ? "Tap to hide" : "Tap to show"}</span>
        </span>

        <span className="section-action" aria-hidden="true">
          <span className="section-action-label">{open ? "Hide" : "Show"}</span>
          <ChevronIcon open={open} />
        </span>
      </button>

      <div
        id={panelId}
        className="section-body-wrap"
        aria-hidden={!open}
      >
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
