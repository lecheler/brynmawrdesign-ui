import React, { useEffect, useState } from "react";
import { ColorItem } from "@storybook/addon-docs/blocks";

const DEFAULT_SCALE = [
  "50",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
] as const;

export function resolveColorToHex(cssVar: string): string {
  const probe = document.createElement("div");
  probe.style.color = `var(${cssVar})`;
  probe.style.display = "none";
  document.body.appendChild(probe);

  const computed = getComputedStyle(probe).color;
  document.body.removeChild(probe);

  if (!computed) return `var(${cssVar})`;

  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = computed;
    if (ctx.fillStyle.startsWith("#")) {
      return ctx.fillStyle;
    }

    ctx.fillRect(0, 0, 1, 1);
    const data = ctx.getImageData(0, 0, 1, 1).data;
    return `#${[data[0], data[1], data[2]].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
  }

  return computed;
}

export interface DynamicColorItemProps {
  title: string;
  prefix: string;
  subtitle?: string;
  scale?: readonly string[];
}

export function DynamicColorItem({
  title,
  prefix,
  subtitle,
  scale = DEFAULT_SCALE,
}: DynamicColorItemProps) {
  const [colors, setColors] = useState<Record<string, string>>({});

  useEffect(() => {
    const resolved: Record<string, string> = {};
    scale.forEach((step) => {
      const varName = `--color-${prefix}-${step}`;
      resolved[step] = resolveColorToHex(varName);
    });
    setColors(resolved);
  }, [prefix, scale]);

  return (
    <ColorItem
      title={title}
      subtitle={subtitle ?? `--color-${prefix}-* (500 = *-base)`}
      colors={colors}
    />
  );
}

export const surfaces: Record<string, string> = {
  default: "#ffffff",
  subtle: resolveColorToHex("--color-surface-subtle"),
  strong: resolveColorToHex("--color-surface-strong"),
};

export const borders: Record<string, string> = {
  subtle: resolveColorToHex("--color-border-subtle"),
  default: resolveColorToHex("--color-border"),
  strong: resolveColorToHex("--color-border-strong"),
};

export const tones: Record<string, string> = {
  neutral: resolveColorToHex("--color-neutral"),
  primary: resolveColorToHex("--color-primary"),
  success: resolveColorToHex("--color-positive"),
  warning: resolveColorToHex("--color-caution"),
  danger: resolveColorToHex("--color-destructive"),
};

export const neutrals: Record<string, string> = {
  base: resolveColorToHex("--color-neutral"),
  emphasis: resolveColorToHex("--color-neutral-emphasis"),
  subtle: resolveColorToHex("--color-neutral-subtle"),
  subtle_emphasis: resolveColorToHex("--color-neutral-subtle-emphasis"),
  strong: resolveColorToHex("--color-neutral-strong"),
  contrast: resolveColorToHex("--color-neutral-contrast"),
};

export const primaries: Record<string, string> = {
  base: resolveColorToHex("--color-primary"),
  emphasis: resolveColorToHex("--color-primary-emphasis"),
  subtle: resolveColorToHex("--color-primary-subtle"),
  subtle_emphasis: resolveColorToHex("--color-primary-subtle-emphasis"),
  strong: resolveColorToHex("--color-primary-strong"),
  contrast: resolveColorToHex("--color-primary-contrast"),
};

export const successes: Record<string, string> = {
  base: resolveColorToHex("--color-positive"),
  emphasis: resolveColorToHex("--color-positive-emphasis"),
  subtle: resolveColorToHex("--color-positive-subtle"),
  subtle_emphasis: resolveColorToHex("--color-positive-subtle-emphasis"),
  strong: resolveColorToHex("--color-positive-strong"),
  contrast: resolveColorToHex("--color-positive-contrast"),
};

export const warnings: Record<string, string> = {
  base: resolveColorToHex("--color-caution"),
  emphasis: resolveColorToHex("--color-caution-emphasis"),
  subtle: resolveColorToHex("--color-caution-subtle"),
  subtle_emphasis: resolveColorToHex("--color-caution-subtle-emphasis"),
  strong: resolveColorToHex("--color-caution-strong"),
  contrast: resolveColorToHex("--color-caution-contrast"),
};

export const destructives: Record<string, string> = {
  base: resolveColorToHex("--color-destructive"),
  emphasis: resolveColorToHex("--color-destructive-emphasis"),
  subtle: resolveColorToHex("--color-destructive-subtle"),
  subtle_emphasis: resolveColorToHex("--color-destructive-subtle-emphasis"),
  strong: resolveColorToHex("--color-destructive-strong"),
  contrast: resolveColorToHex("--color-destructive-contrast"),
};
