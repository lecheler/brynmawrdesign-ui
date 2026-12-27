import preview from "../../../.storybook/preview";
import { Hero } from "./Hero";

const meta = preview.meta({
  title: "Components/Hero",
  component: Hero,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
});

export const Default = meta.story({
  args: {
    title: "About the Team",
    leadText:
      "We are a team of experienced designers and digital creatives who love making your ideas come to life.",
    backgroundImageURL:
      "https://bryn-mawr-design--assets.s3.us-east-1.amazonaws.com/media/luke-ms.jpeg",
  },
});
