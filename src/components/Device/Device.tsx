import React from "react";
import { cx } from "../../utils/classNames";

import "./Device.css";

export type DeviceVariant = "phone" | "tablet" | "monitor";
export type DeviceSize = "sm" | "md" | "lg";

interface DeviceProps {
  children?: React.ReactNode; // Content inside the device
  className?: string; // Additional CSS classes
  variant?: DeviceVariant; // Determines the device style
  size?: DeviceSize; // Determines the device size
}

/** Primary UI component for user interaction */
export const Device = ({
  children,
  className = "",
  variant,
  size,
  ...props
}: DeviceProps) => {
  return (
    <div
      className={cx("bmd-device", className)}
      data-variant={variant}
      data-size={size}
      {...props}
    >
      <div className="bmd-device__frame">
        <div className="bmd-device__dynamic-island" />
        <div className="bmd-device__content-bg">
          <div className="bmd-device__content">{children}</div>
        </div>
      </div>
    </div>
  );
};
