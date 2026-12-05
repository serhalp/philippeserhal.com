// @ts-check

import mdx from "@astrojs/mdx";
import netlify from "@astrojs/netlify";
import { defineConfig } from "astro/config";
import UnoCSS from "unocss/astro";

// https://astro.build/config
export default defineConfig({
  output: "static",
  adapter: netlify(),

  site: import.meta.env.URL ?? "https://philippeserhal.com",

  markdown: {
    shikiConfig: {
      theme: "plastic", // alternatives I like: catppuccin-macchiato, slack-dark
    },
  },

  integrations: [UnoCSS({ injectReset: true }), mdx()],
});
