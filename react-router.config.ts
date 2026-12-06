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

    const staticRoutes = ["/", "/sign-in", "/app"];

    const songRoutes = collections.flatMap(({ name, count }) => {
      const base = `/app/${name}/AllList`;
      return [
        base,
        ...Array.from({ length: count }, (_, i) => `${base}/${i + 1}`),
      ];
    });

    return [...staticRoutes, ...songRoutes];
  },
} satisfies Config;
