import {
  type RouteConfig,
  layout,
  route,
  index,
} from "@react-router/dev/routes";

export default [
  index("features/app/features/home/Home.tsx"),
  route("sign-in", "features/app/features/auth/SignIn.tsx"),

  layout(
    "features/app/components/layouts/AppLayout.tsx",
    [
      route(
        ":collection/:view",
        "features/app/features/collection/CollectionShell.tsx",
        [
          route(":songId", "features/app/features/details/DetailShell",
          [
            route("/Editor", "features/app/features/details/Editor"),
            route("/Presentation", "features/app/features/details/Presentatio"),
            route("/Tools", "features/app/features/details/Tools")
          ],
          ),
        ],
      ),
    ],
    { id: "app-layout" },
  ),
] satisfies RouteConfig;
