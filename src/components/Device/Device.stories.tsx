import React from "react";
import preview from "../../../.storybook/preview";

import { Device, type DeviceVariant, type DeviceSize } from "./Device";
import { Stack } from "../Stack/Stack";
import { Grid } from "../..";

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

/* See Link.tree example of mock device */
export const Default = meta.story({
  args: {
    variant: "phone",
    size: "md",
    children: (
      <>
        <Stack>
          <Grid gap={1}>
            {Array(99)
              .fill(null)
              .map((_, index) => (
                <div
                  key={index}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    borderRadius: "4px",
                    padding: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {index + 1}
                </div>
              ))}
          </Grid>
        </Stack>
      </>
    ),
  },
});
