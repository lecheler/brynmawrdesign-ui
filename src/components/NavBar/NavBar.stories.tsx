// src/components/Layout/NavBar/NavBar.stories.tsx
import React from "react";
import type { CSSProperties } from "react";
import preview from "../../../.storybook/preview";
import { NavBar, type NavBarProps } from "./NavBar";
import { LayoutContainer } from "../LayoutContainer/LayoutContainer";
import { Button } from "../Button/Button";
import { Heading } from "../Heading/Heading";
import { Text } from "../Text/Text";
import { Grid } from "../Grid/Grid";
import { Card } from "../Card/Card";
import { Hero } from "../Hero";
import { Stack } from "../Stack/Stack";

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
    actions: <Button label="Contact" variant="outlined" shape="pill" />,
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
      <>
        <NavBar {...navProps} style={customVars} />
        <Stack gap={8}>
          <Hero
            title="About the Team"
            leadText="We are a team of experienced designers and digital creatives who love making youyr ideas come to life."
            backgroundImageURL="https://bryn-mawr-design--assets.s3.us-east-1.amazonaws.com/media/luke-ms.jpeg"
          />

          {/* Placeholder light analytics surface */}

          <LayoutContainer size="full">
            <Grid columns={3} gap={4}>
              {Array.from({ length: 30 }).map((_, idx) => (
                <Card variant="outlined" padding="sm">
                  <Card.Header
                    className="bmd-card__header--padded"
                    style={{
                      backgroundColor: "var(--tone-primary)",
                    }}
                  >
                    <Heading level={3} style={{ color: "#fff" }}>
                      Card {idx + 1}
                    </Heading>
                  </Card.Header>
                  <Card.Body>
                    <Text>This is the content for card {idx + 1}</Text>
                  </Card.Body>
                </Card>
              ))}
            </Grid>
          </LayoutContainer>
        </Stack>
      </>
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
      <LayoutContainer size="full">
        <div>Standard sticky surface navbar over light content.</div>
      </LayoutContainer>
    </div>
  ),
});
