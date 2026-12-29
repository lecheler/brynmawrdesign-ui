// src/components/Layout/NavBar/NavBar.stories.tsx
import React from "react";
import preview from "../../../.storybook/preview";
import { NavBar } from "./NavBar";
import { LayoutContainer } from "../LayoutContainer/LayoutContainer";
import { Button } from "../Button/Button";
import { Heading } from "../Heading/Heading";
import { Text } from "../Text/Text";
import { Grid } from "../Grid/Grid";
import { Card } from "../Card/Card";
import { Hero } from "../Hero";
import { Stack } from "../Stack/Stack";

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
      options: ["light", "dark", "scroll-morph"],
    },
  },
  args: {
    variant: "scroll-morph",
    morphDistancePercent: 1.0,
    brand: <span>Luke Lecheler (.com)</span>,
    items: sampleItems,
    actions: <Button label="Contact" variant="solid" shape="pill" />,
  },
});

export const Light = meta.story({
  args: {
    variant: "light",
  },
  render: (args) => (
    <>
      <NavBar {...args} />
      <Stack gap={8}>
        <MockSite />
      </Stack>
    </>
  ),
});

export const Dark = meta.story({
  args: {
    variant: "dark",
  },
  render: (args) => (
    <>
      <NavBar {...args} />
      <Stack gap={8}>
        <MockHero />
        <MockSite />
      </Stack>
    </>
  ),
});

export const ScrollMorph = meta.story({
  render: (args) => {
    return (
      <>
        <NavBar {...args} />
        <Stack gap={8}>
          <MockHero />
          <MockSite />
        </Stack>
      </>
    );
  },
});

const MockSite = () => {
  return (
    <LayoutContainer size="full">
      <Grid columns={3} gap={4}>
        {Array.from({ length: 30 }).map((_, idx) => (
          <Card key={idx} variant="outlined" padding="sm">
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
  );
};

const MockHero = () => {
  return (
    <Hero
      viewHeightPercent={0.8}
      title="About the Team"
      leadText="We are a team of experienced designers and digital creatives who love making your ideas come to life."
      backgroundImageURL="https://bryn-mawr-design--assets.s3.us-east-1.amazonaws.com/media/luke-ms.jpeg"
    />
  );
};
