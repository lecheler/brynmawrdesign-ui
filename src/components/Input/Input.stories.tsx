import React from "react";
import preview from "../../../.storybook/preview";
import { Input, type InputSize } from "./Input";
import { Stack } from "../..";

const meta = preview.meta({
  title: "Primitives/Input",
  component: Input,
  tags: ["autodocs"],
  args: {},
  argTypes: {},
});

export const Default = meta.story({
  args: {
    placeholder: "hello",
  },
});

export const Date = meta.story({
  args: {
    type: "date",
    inputSize: "sm" as InputSize,
  },
});

export const Range = meta.story({
  args: {
    type: "range",
    inputSize: "sm" as InputSize,
  },
});

export const Sizes = meta.story({
  render: () => (
    <Stack gap={2}>
      <label htmlFor="input-sm">Small</label>
      <Input id="input-sm" placeholder="Small" inputSize="sm" />
      <label htmlFor="input-md">Medium</label>
      <Input id="input-md" placeholder="Medium" inputSize="md" />
      <label htmlFor="input-lg">Large</label>
      <Input id="input-lg" placeholder="Large" inputSize="lg" />
    </Stack>
  ),
});
