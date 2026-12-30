import React from "react";
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  Chart,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  Exclamation,
  Filter,
  Map,
  Pen,
  Plus,
  Search,
  Star,
  Table,
  Trash,
  X,
} from "./index";

import "./Icon.css";

export type IconName =
  | "arrowUp"
  | "arrowDown"
  | "calendar"
  | "chart"
  | "check"
  | "chevronRight"
  | "chevronLeft"
  | "chevronsRight"
  | "chevronsLeft"
  | "download"
  | "filter"
  | "map"
  | "pen"
  | "plus"
  | "search"
  | "star"
  | "warning"
  | "table"
  | "trash"
  | "x";

export const ICONS: Record<IconName, string> = {
  arrowUp: ArrowUp,
  arrowDown: ArrowDown,
  calendar: Calendar,
  chart: Chart,
  chevronRight: ChevronRight,
  chevronLeft: ChevronLeft,
  chevronsRight: ChevronsRight,
  chevronsLeft: ChevronsLeft,
  check: Check,
  download: Download,
  filter: Filter,
  map: Map,
  pen: Pen,
  plus: Plus,
  search: Search,
  star: Star,
  table: Table,
  trash: Trash,
  warning: Exclamation,
  x: X,
};

// 1. FIX: Extend HTMLAttributes for a span element instead of SVGProps
export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: IconName;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({
  name,
  className,
  style,
  ...rest
}) => {
  const iconUrl = ICONS[name] as unknown as string;

  // Normalizes development asset tracks and text strings cleanly
  const getSafeMaskUrl = (input: string): string => {
    if (!input) return "";

    // If it's a raw SVG XML text string (emitted by your production tsup text loader)
    if (input.trim().startsWith("<svg")) {
      try {
        // Convert the XML text string directly to a quote-safe Base64 string at runtime
        const base64 = window.btoa(unescape(encodeURIComponent(input.trim())));
        return `data:image/svg+xml;base64,${base64}`;
      } catch (e) {
        console.error("Failed to compile SVG to Base64:", e);
      }
    }

    // Otherwise, it's a standard development server URL path string (used by Storybook)
    return input;
  };

  const cleanUrl = getSafeMaskUrl(iconUrl);

  const maskStyles: React.CSSProperties = {
    /* Wrapped in safe double quotes */
    maskImage: `url(\"${cleanUrl}\")`,
    WebkitMaskImage: `url(\"${cleanUrl}\")`,
    ...style,
  };

  return (
    <span
      {...rest}
      className={["bmd-icon", className].filter(Boolean).join(" ")}
      aria-hidden={rest["aria-label"] ? undefined : true}
      style={maskStyles}
    />
  );
};
