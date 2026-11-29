import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { resolve } from "node:path";
import posts from "./content/blog-posts.json";

const blogInputs=Object.fromEntries(posts.map(post=>[`blog-${post.slug}`,resolve(__dirname,`blog/${post.slug}/index.html`)]));

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        protect: resolve(__dirname, "protect/index.html"),
        sesiones: resolve(__dirname, "sesiones/index.html"),
        productos: resolve(__dirname, "productos/index.html"),
        privacidad: resolve(__dirname, "privacidad/index.html"),
        blog: resolve(__dirname, "blog/index.html"),
        sobreEva: resolve(__dirname, "sobre-eva/index.html"),
        lnt: resolve(__dirname, "la-nueva-terapia-barcelona/index.html"),
        barras: resolve(__dirname, "barras-de-access-barcelona/index.html"),
        sitges: resolve(__dirname, "terapias-sitges/index.html"),
        notFound: resolve(__dirname, "404.html"),
        ...blogInputs,
      },
    },
  },
});
