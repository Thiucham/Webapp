
import type { Config } from "@react-router/dev/config";

export default {
  ssr: false,
  appDirectory: "src",
  basename: "/Webapp/",

  async prerender() {
    const collections = [
      { name: "Luisan", count: 200 },
      { name: "Hiuna-Khomlui", count: 302 },
      { name: "Khristen-Madui-Lui", count: 448 },
    ];

    const views = [
      "AllList",
      "Search",
      "Favourites",
      "Categories",
    ];

    const detailRoutes = [
      "Editor",
      "Presentation",
      "Tools",
    ];

    const paths = [
      "/",
      "/sign-in",
      "/Install-manual",
      "/Publisher-prefaces",
      "/app",
    ];

    for (const { name, count } of collections) {
      for (const view of views) {
        // Collection view
        paths.push(`/app/${name}/${view}`);

        // Song detail routes
        for (let i = 1; i <= count; i++) {
          const songPath = `/app/${name}/${view}/${i}`;

          paths.push(songPath);

          // Nested detail routes
          for (const detail of detailRoutes) {
            paths.push(`${songPath}/${detail}`);
          }
        }
      }
    }

    return paths;
  },
} satisfies Config;
