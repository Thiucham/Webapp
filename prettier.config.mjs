import { fileURLToPath } from "node:url";

export default {
  plugins: ["prettier-plugin-tailwindcss"],
  tailwindStylesheet: fileURLToPath(
    new URL("./src/index.css", import.meta.url),
  ),
};
