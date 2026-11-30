import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.js"),
      name: "UniversalAdminUI",
      formats: ["es"],
      fileName: "admin-ui-core"
    },
    sourcemap: true,
    rollupOptions: {
      external: ["bootstrap"]
    }
  }
});
