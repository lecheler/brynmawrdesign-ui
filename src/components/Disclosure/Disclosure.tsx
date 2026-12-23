import React, { useId, useState } from "react";
import "./Disclosure.css";

export interface DisclosureProps {
  label: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  variant?: "default" | "section";
  className?: string;
}

export const Disclosure: React.FC<DisclosureProps> = ({
  label,
  icon,
  children,
  defaultOpen = false,
  open: controlledOpen,
  onOpenChange,
  variant = "default",
  className = "",
}) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const panelId = useId();
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const handleToggle = () => {
    const nextState = !isOpen;
    if (!isControlled) {
      setUncontrolledOpen(nextState);
    }
    onOpenChange?.(nextState);
  };

  return (
    <div
      className={`bmd-disclosure bmd-disclosure--${variant} ${className}`.trim()}
      data-open={isOpen}
    >
      <button
        type="button"
        className="bmd-disclosure__trigger"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleToggle}
      >
        <svg
          className="bmd-disclosure__chevron"
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4.5 2.5L8 6L4.5 9.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {icon && <span className="bmd-disclosure__icon">{icon}</span>}
        <span className="bmd-disclosure__label">{label}</span>
      </button>

      <div id={panelId} className="bmd-disclosure__panel">
        <div className="bmd-disclosure__content">{children}</div>
      </div>
    </div>
  );
};
