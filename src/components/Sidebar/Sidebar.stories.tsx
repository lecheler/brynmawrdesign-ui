import React, { useState } from "react";
import preview from "../../../.storybook/preview";
import { Sidebar, type SidebarProps } from "./Sidebar";
import { Disclosure } from "../Disclosure";

const SidebarDemo = (args: Partial<SidebarProps>) => {
  const [isOpen, setIsOpen] = useState(args.isOpen ?? false);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100dvh",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <Sidebar
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        header={<strong>brynmawrdesign-ui</strong>}
        footer={<small style={{ opacity: 0.7 }}>v1.0.0</small>}
      >
        <Disclosure label="Analytics" variant="section" defaultOpen>
          <Disclosure label="BarChart" defaultOpen>
            <a
              href="#docs"
              style={{
                padding: "0.35rem 0.5rem",
                borderRadius: "6px",
                background: "#0284c7",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              Docs
            </a>
            <a
              href="#interactive"
              style={{
                padding: "0.35rem 0.5rem",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              Interactive
            </a>
            <a
              href="#default"
              style={{
                padding: "0.35rem 0.5rem",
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
                padding: "0.35rem 0.5rem",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              Docs
            </a>
            <a
              href="#map-default"
              style={{
                padding: "0.35rem 0.5rem",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              Default
            </a>
          </Disclosure>
        </Disclosure>
      </Sidebar>

      <main style={{ flex: 1, padding: "1.5rem" }}>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          style={{
            padding: "0.5rem 0.875rem",
            borderRadius: "6px",
            border: "1px solid #cbd5e1",
            background: "#fff",
            cursor: "pointer",
            marginBottom: "1rem",
          }}
        >
          ☰ Toggle Mobile Drawer
        </button>
        <h2 style={{ marginTop: 0 }}>Main Content Area</h2>
        <p>
          Resize the viewport below 768px (or switch to the Mobile story) to
          test the slide-over drawer.
        </p>
      </main>
    </div>
  );
};

const meta = preview.meta({
  title: "Components/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  render: (args) => <SidebarDemo {...args} />,
});

export const DesktopPersistent = meta.story({
  args: {
    isOpen: false,
    onClose: () => {},
    children: null,
  },
});

export const MobileDrawerOpen = meta.story({
  globals: {
    viewport: { value: "mobile1", isRotated: false },
  },
  args: {
    isOpen: true,
    onClose: () => {},
    children: null,
  },
});
