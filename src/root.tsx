
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import { registerSW } from "virtual:pwa-register";
import { useEffect } from "react";
import { SITE_CONFIG } from "~/config/site";

import "~/index.css";


export function meta() {
  return [
    { title: SITE_CONFIG.name },
    {
      name: "description",
      content: SITE_CONFIG.description,
    },
    {
      name: "keywords",
      content: SITE_CONFIG.keywords.join(", "),
    },
    {
      name: "theme-color",
      content: SITE_CONFIG.themeColor,
    },
  ];
}

export function HydrateFallback() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>
      <body>
        <div id="root">
          <div>Loading Collections...</div>
        </div>
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  useEffect(() => {
    if (import.meta.env.PROD) {
      registerSW();
    }
  }, []);

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
        <Meta />
        <Links />

        <link
          rel="icon"
          type="image/png"
          sizes="192x192"
          href={SITE_CONFIG.icon192Path}
        />

        <link rel="manifest" href={SITE_CONFIG.manifestPath} />
      </head>

      <body>
        <div id="root">
          <Outlet />
        </div>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
