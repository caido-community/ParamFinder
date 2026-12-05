import { defineConfig } from '@caido-community/dev';
import tailwindcss from "@tailwindcss/vite";
import vue from '@vitejs/plugin-vue';
import path from "path";

const id = "paramfinder-plugin";
export default defineConfig({
  id,
  name: "ParamFinder",
  description: "Discover hidden parameters.",
  version: "2.1.0",
  author: {
    name: "bebiks",
    email: "lukasz@caido.io",
    url: "https://github.com/caido-community/ParamFinder",
  },
  plugins: [
    {
      kind: "backend",
      id: "backend",
      root: "packages/backend",
    },
    {
      kind: 'frontend',
      id: "frontend",
      root: 'packages/frontend',
      backend: {
        id: "backend",
      },
      vite: {
        plugins: [vue(), tailwindcss()],
        build: {
          rollupOptions: {
            external: [
              '@caido/frontend-sdk',
              "@codemirror/autocomplete",
              "@codemirror/commands",
              "@codemirror/language",
              "@codemirror/lint",
              "@codemirror/search",
              "@codemirror/state",
              "@codemirror/view",
              "@lezer/common",
              "@lezer/highlight",
              "@lezer/lr",
              "vue",

            ]
          }
        },
        resolve: {
          alias: [
            {
              find: "@",
              replacement: path.resolve(__dirname, "packages/frontend/src"),
            },
          ],
        },
      }
    }
  ]
});
