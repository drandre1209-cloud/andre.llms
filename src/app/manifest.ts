import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Andre LLMS",
    short_name: "Andre LLMS",
    description:
      "An independent digital studio for website improvements, workflow automation and connected digital systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    icons: [
      {
        src: "/brand/favicon-dark.png",
        sizes: "64x64",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/favicon-light.png",
        sizes: "64x64",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
