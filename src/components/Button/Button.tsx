import React from "react";
import { Icon, type IconProps } from "../Icon/Icon";
import { cx } from "../../utils/classNames";

import "./Button.css";

export type ButtonVariant = "solid" | "outlined" | "soft" | "ghost";
export type ButtonTone =
  | "primary"
  | "danger"
  | "success"
  | "warning"
  | "neutral";

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonShape = "square" | "rounded" | "pill";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string; // Optional text label
  children?: React.ReactNode; // Optional children for more complex content
  icon?: IconProps; // Optional icon
  iconPosition?: "left" | "right"; // Determines icon placement
  variant?: ButtonVariant;
  tone?: ButtonTone;
  size?: ButtonSize;
  shape?: ButtonShape;
  onClick?: () => void;
  disabled?: boolean;
}

/** Primary UI component for user interaction */
export const Button = ({
  label,
  children,
  icon,
  iconPosition = "left",
  variant = "solid",
  tone = "primary",
  size = "sm",
  shape = "rounded",
  disabled = false,
  className = "",
  ...props
}: ButtonProps) => {
  // Basic validation: ensure at least an icon or label is provided
  if (!label && !icon && !children) {
    console.error(
      "Warning: Button must contain either a label, icon, or children.",
    );
    // Render nothing, or a default accessible element
    return null;
  }
  const iconOnly = icon && !(label || children);
  return (
    <button
      type="button"
      className={cx("bmd-button", className, iconOnly && "icon-only")}
      disabled={disabled}
      data-variant={variant}
      data-tone={tone}
      data-size={size}
      data-shape={shape}
      {...props}
    >
      {icon ? (
        <>
          {iconPosition === "left" && <Icon {...icon} />}

          {(children || label) && <span>{children || label}</span>}

          {iconPosition === "right" && <Icon {...icon} />}
        </>
      ) : (
        <>{children || label}</>
      )}
    </button>
  );
};
