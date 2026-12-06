import {
  type RouteConfig,
  layout,
  route,
  index,
  prefix,
} from "@react-router/dev/routes";

export default [
  index("features/site/Home.tsx"),
  route("sign-in", "features/app/features/auth/SignIn.tsx"),
  route("Install-manual", "features/site/InstallManual.tsx"),
  route("Publisher-prefaces", "features/site/PublisherPrefaces.tsx"),

  ...prefix("app", [
    index("features/app/features/home/Home.tsx"),

    layout(
      "features/app/components/layouts/AppLayout.tsx",
      [
        route(
          ":collection/:view",
          "features/app/features/collection/CollectionShell.tsx",
          [
            route(":songId", "features/app/features/details/DetailShell.tsx", [
              route("Editor", "features/app/features/details/Editor.tsx"),
              route(
                "Presentation",
                "features/app/features/details/Presentation.tsx",
              ),
              route("Tools", "features/app/features/details/Tools.tsx"),
            ]),
          ],
        ),
      ],
      { id: "app-layout" },
    ),
  ]),
] satisfies RouteConfig;
