// src/components/Layout/NavBar/NavBar.tsx
import * as React from "react";
import type { CSSProperties, ReactNode } from "react";
import "./NavBar.css";
import { LayoutContainer } from "../LayoutContainer/LayoutContainer";
import { Inline } from "../Inline/Inline";

export type NavBarVariant = "dark" | "light" | "scroll-morph";

export interface NavBarItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavBarProps {
  /** Brand element or site title rendered on the left */
  brand?: ReactNode;
  /** Navigation links */
  items?: NavBarItem[];
  /** Right-side slot for buttons, theme toggles, or profile menus */
  actions?: ReactNode;
  /** Visual mode: static surface, static dark hero, or continuous scroll transition */
  variant?: NavBarVariant;
  /** Scroll distance in dvh percent over which `scroll-morph` completes */
  morphDistancePercent?: number;
  className?: string;
  "aria-label"?: string;
}

export function NavBar({
  brand,
  items = [],
  actions,
  variant = "light",
  morphDistancePercent = 0.6,
  className,
  "aria-label": ariaLabel = "Primary",
}: NavBarProps) {
  return (
    <nav
      aria-label={ariaLabel}
      data-variant={variant}
      className={["bmd-navbar", className].filter(Boolean).join(" ")}
      style={{ animationRange: `0px ${morphDistancePercent * 100}dvh` }}
    >
      <div className="bmd-navbar__inner">
        <LayoutContainer size="full">
          <Inline justify="space-between">
            {brand && <div className="bmd-navbar__brand">{brand}</div>}
            {items.length > 0 && (
              <ul className="bmd-navbar__links">
                {items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="bmd-navbar__link"
                      aria-current={item.active ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}

            {actions && <div className="bmd-navbar__actions">{actions}</div>}
          </Inline>
        </LayoutContainer>
      </div>
    </nav>
  );
}
