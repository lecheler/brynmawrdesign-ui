import React, { useEffect } from "react";
import "./Sidebar.css";

export interface SidebarProps {
  /** Controls visibility on both mobile (drawer) and desktop (collapsible column) */
  isOpen: boolean;
  /** Callback fired when backdrop, close button, or Escape is triggered */
  onClose: () => void;
  /** Offset from top of viewport when sticky on desktop (e.g., '64px') */
  topOffset?: string;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  topOffset = "0px",
  header,
  footer,
  children,
  className = "",
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const isMobile = window.innerWidth < 768;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Only close on Escape automatically on mobile so desktop users don't accidentally dismiss filters
      if (e.key === "Escape" && isMobile) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;

    if (isMobile) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Mobile Backdrop */}
      <div
        className={`bmd-sidebar__backdrop ${isOpen ? "is-open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`bmd-sidebar ${isOpen ? "is-open" : ""} ${className}`.trim()}
        style={{ "--sidebar-top": topOffset } as React.CSSProperties}
        aria-label="Sidebar navigation"
        aria-hidden={!isOpen}
      >
        <div className="bmd-sidebar__inner">
          {header && (
            <div className="bmd-sidebar__header">
              <div className="bmd-sidebar__header-content">{header}</div>
              <button
                type="button"
                className="bmd-sidebar__close-btn"
                onClick={onClose}
                aria-label="Close sidebar"
              >
                ✕
              </button>
            </div>
          )}

          <nav className="bmd-sidebar__body">{children}</nav>

          {footer && <div className="bmd-sidebar__footer">{footer}</div>}
        </div>
      </aside>
    </>
  );
};
