import React, { useEffect } from "react";
import "./Sidebar.css";

export interface SidebarProps {
  /** Controls drawer visibility on mobile screens */
  isOpen: boolean;
  /** Callback fired when backdrop, close button, or Escape is triggered */
  onClose: () => void;
  /** Optional header slot (logo, title, mobile close button) */
  header?: React.ReactNode;
  /** Optional footer slot */
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  header,
  footer,
  children,
  className = "",
}) => {
  // Close on Escape key & lock background scroll when open on mobile
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    if (window.innerWidth < 768) {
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
        aria-label="Sidebar navigation"
      >
        {header && (
          <div className="bmd-sidebar__header">
            <div className="bmd-sidebar__header-content">{header}</div>
            <button
              type="button"
              className="bmd-sidebar__close-btn"
              onClick={onClose}
              aria-label="Close navigation"
            >
              ✕
            </button>
          </div>
        )}

        <nav className="bmd-sidebar__body">{children}</nav>

        {footer && <div className="bmd-sidebar__footer">{footer}</div>}
      </aside>
    </>
  );
};
