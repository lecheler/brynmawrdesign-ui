import React from "react";
import preview from "../../../.storybook/preview";
import { Disclosure } from "./Disclosure";

const meta = preview.meta({
  title: "Components/Disclosure",
  component: Disclosure,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "radio",
      options: ["default", "section"],
    },
    defaultOpen: {
      control: "boolean",
    },
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "280px" }}>
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  args: {
    label: "BarChart",
    defaultOpen: false,
    children: (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.25rem",
          padding: "0.25rem 0",
        }}
      >
        <a
          href="#docs"
          style={{
            padding: "0.25rem 0.5rem",
            textDecoration: "none",
            color: "inherit",
          }}
        >
          Docs
        </a>
        <a
          href="#interactive"
          style={{
            padding: "0.25rem 0.5rem",
            textDecoration: "none",
            color: "inherit",
          }}
        >
          Interactive
        </a>
        <a
          href="#default"
          style={{
            padding: "0.25rem 0.5rem",
            textDecoration: "none",
            color: "inherit",
          }}
        >
          Default
        </a>
      </div>
    ),
  },
});

export const SectionVariant = meta.story({
  args: {
    label: "Analytics",
    variant: "section",
    defaultOpen: true,
    children: (
      <>
        <Disclosure label="BarChart" defaultOpen>
          <a
            href="#docs"
            style={{
              padding: "0.25rem 0.5rem",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            Docs
          </a>
          <a
            href="#default"
            style={{
              padding: "0.25rem 0.5rem",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            Default
          </a>
        </Disclosure>
        <Disclosure label="Map">
          <a
            href="#map-docs"
            style={{
              padding: "0.25rem 0.5rem",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            Docs
          </a>
        </Disclosure>
      </>
    ),
  },
});
