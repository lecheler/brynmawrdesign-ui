// src/components/Layout/NavBar/NavBar.stories.tsx
import React from "react";
import type { CSSProperties } from "react";
import preview from "../../../.storybook/preview";
import { NavBar, type NavBarProps } from "./NavBar";

interface NavBarPlaygroundArgs extends NavBarProps {
  heroBlurPx: number;
  heroTopOpacity: number;
  heroMaskStopPct: number;
}

const sampleItems = [
  { label: "Overview", href: "#overview", active: true },
  { label: "Shows", href: "#shows" },
  { label: "Analytics", href: "#analytics" },
  { label: "Music", href: "#music" },
];

const meta = preview.meta({
  title: "Navigation/NavBar",
  component: NavBar,
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["scroll-morph", "hero", "surface"],
    },
    morphDistance: {
      control: { type: "range", min: 120, max: 700, step: 20 },
    },
    heroBlurPx: {
      name: "Hero Blur (px)",
      control: { type: "range", min: 0, max: 32, step: 2 },
    },
    heroTopOpacity: {
      name: "Hero Top Opacity",
      control: { type: "range", min: 0, max: 1, step: 0.05 },
    },
    heroMaskStopPct: {
      name: "Feather Solid Stop (%)",
      control: { type: "range", min: 0, max: 100, step: 5 },
    },
  },
  args: {
    variant: "scroll-morph",
    morphDistance: 360,
    heroBlurPx: 14,
    heroTopOpacity: 0.72,
    heroMaskStopPct: 55,
    brand: <span>brynmawr.design</span>,
    items: sampleItems,
    actions: (
      <button
        type="button"
        style={{
          padding: "0.375rem 0.875rem",
          borderRadius: "9999px",
          border: "1px solid currentColor",
          background: "transparent",
          color: "inherit",
          fontSize: "0.875rem",
          fontWeight: 500,
          cursor: "pointer",
        }}
      >
        Contact
      </button>
    ),
  },
});

export const ScrollMorphPlayground = meta.story({
  render: (args) => {
    const { heroBlurPx, heroTopOpacity, heroMaskStopPct, style, ...navProps } =
      args as NavBarPlaygroundArgs;

    const customVars = {
      ...style,
      "--hero-blur": `${heroBlurPx}px`,
      "--hero-bg-top": `rgb(10 10 12 / ${heroTopOpacity})`,
      "--hero-mask-stop": `${heroMaskStopPct}%`,
    } as CSSProperties;

    return (
      <div>
        <NavBar {...navProps} style={customVars} />

        {/* Placeholder dark hero canvas */}
        <section
          style={{
            height: "440px",
            paddingTop: "4rem",
            background:
              "radial-gradient(circle at 20% 25%, #1e293b 0%, #090d16 70%)",
            display: "grid",
            placeItems: "center",
            color: "#cbd5e1",
            textAlign: "center",
          }}
        >
          <div>
            <p style={{ fontSize: "1.25rem", fontWeight: 600, margin: 0 }}>
              Dark Hero Region
            </p>
            <p
              style={{
                fontSize: "0.875rem",
                opacity: 0.75,
                marginTop: "0.5rem",
              }}
            >
              Scroll down to watch the navbar morph into the light surface bar
            </p>
          </div>
        </section>

        {/* Placeholder light analytics surface */}
        <section
          style={{
            minHeight: "140vh",
            background: "#f8fafc",
            padding: "2rem 1.5rem",
          }}
        >
          <div
            style={{
              maxWidth: "80rem",
              marginInline: "auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1rem",
            }}
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  height: "180px",
                  borderRadius: "10px",
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  padding: "1rem",
                  color: "#64748b",
                  fontSize: "0.875rem",
                }}
              >
                Metric Card {idx + 1}
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  },
});

export const SurfaceOnly = meta.story({
  args: {
    variant: "surface",
  },
  render: (args) => (
    <div
      style={{ minHeight: "120vh", background: "#f8fafc", paddingTop: "5rem" }}
    >
      <NavBar {...args} />
      <div
        style={{
          maxWidth: "80rem",
          marginInline: "auto",
          paddingInline: "1.5rem",
        }}
      >
        Standard sticky surface navbar over light content.
      </div>
    </div>
  ),
});
