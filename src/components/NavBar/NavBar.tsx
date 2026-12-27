// src/components/Layout/NavBar/NavBar.tsx
import * as React from "react";
import type { CSSProperties, ReactNode } from "react";
import "./NavBar.css";
import { LayoutContainer } from "../LayoutContainer/LayoutContainer";
import { Inline } from "../Inline/Inline";

export type NavBarVariant = "surface" | "hero" | "scroll-morph";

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
  /** Scroll distance in px over which `scroll-morph` completes */
  morphDistance?: number;
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
}

export function NavBar({
  brand,
  items = [],
  actions,
  variant = "surface",
  morphDistance,
  className,
  style,
  "aria-label": ariaLabel = "Primary",
}: NavBarProps) {
  const mergedStyle = {
    ...style,
    ...(morphDistance !== undefined
      ? ({ "--morph-distance": `${morphDistance}px` } as CSSProperties)
      : {}),
  };

  return (
    //   <nav
    //     aria-label={ariaLabel}
    //     data-variant={variant}
    //     className={["bmd-navbar", className].filter(Boolean).join(" ")}
    //     style={mergedStyle}
    //   >
    //     <div className="bmd-navbar__inner">
    //       {brand && <div className="bmd-navbar__brand">{brand}</div>}

    //       {items.length > 0 && (
    //         <ul className="bmd-navbar__links">
    //           {items.map((item) => (
    //             <li key={item.href}>
    //               <a
    //                 href={item.href}
    //                 className="bmd-navbar__link"
    //                 aria-current={item.active ? "page" : undefined}
    //               >
    //                 {item.label}
    //               </a>
    //             </li>
    //           ))}
    //         </ul>
    //       )}

    //       {actions && <div className="bmd-navbar__actions">{actions}</div>}
    //     </div>
    //   </nav>
    // );
    <nav
      aria-label={ariaLabel}
      data-variant={variant}
      className={["bmd-navbar", className].filter(Boolean).join(" ")}
      style={mergedStyle}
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
