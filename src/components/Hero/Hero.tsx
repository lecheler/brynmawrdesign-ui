import React from "react";
import "./Hero.css";
import { LayoutContainer } from "../LayoutContainer/LayoutContainer";
import { Heading } from "../Heading/Heading";
import { Text } from "../Text/Text";

export interface HeroProps {
  title: string;
  leadText: string;
  backgroundImageURL?: React.ReactNode;
  viewHeightPercent?: number;
}

export const Hero: React.FC<HeroProps> = ({
  title,
  leadText,
  backgroundImageURL,
  viewHeightPercent = 0.7,
}) => {
  return (
    <div
      className="bmd-hero"
      style={{
        height: viewHeightPercent ? `${viewHeightPercent * 100}dvh` : "60dvh",

        backgroundImage: `radial-gradient(circle at 50% 20%, #00000000 0%, #000000 60%), url(${backgroundImageURL})`,
      }}
    >
      <LayoutContainer size="full">
        <Heading level={1} style={{ color: "var(--color-gold)" }}>
          {title}
        </Heading>
        {/* <Text variant="lead" style={{ color: "var(--color-text-inverse)" }}>
          {leadText}
        </Text> */}
      </LayoutContainer>
    </div>
  );
};
