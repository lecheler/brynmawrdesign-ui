import React from "react";
import preview from "../../../.storybook/preview";

import { Device, type DeviceVariant, type DeviceSize } from "./Device";

const SIZES = ["sm", "md", "lg"];
const VARIANTS = ["phone", "tablet", "monitor"];

const meta = preview.meta({
  title: "Custom/Device",
  component: Device,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    variant: "phone",
    size: "md",
  },
  argTypes: {
    size: { control: { type: "radio" }, options: SIZES },
    variant: { control: { type: "radio" }, options: VARIANTS },
  },
});

export const Default = meta.story({
  args: {
    variant: "phone",
    size: "md",
    children: (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div>Device Content</div>
        <div
          style={{
            height: "1200px",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            justifyContent: "center",
          }}
        >
          {Array(100)
            .fill(null)
            .map((_, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "4px",
                  width: 40,
                  height: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {index + 1}
              </div>
            ))}
        </div>
      </div>
    ),
  },
});
