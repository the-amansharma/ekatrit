import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { PhoneFrame } from "@/components/rk/AppShell";
import { LogoLockup } from "@/components/rk/Logo";
import { LocaleProvider } from "@/lib/locale";
import { images } from "@/lib/images";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <PhoneFrame>
      <div className="flex flex-1 flex-col justify-center px-6 text-center">
        <LogoLockup className="mx-auto h-16" />
        <h1 className="mt-3 text-2xl text-foreground">Screen not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">This view is not in the app.</p>
        <Link
          to="/"
          className="hit mt-6 inline-flex items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground"
        >
          Go home
        </Link>
      </div>
    </PhoneFrame>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <PhoneFrame>
      <div className="flex flex-1 flex-col justify-center px-6 text-center">
        <LogoLockup className="mx-auto h-16" />
        <h1 className="mt-3 text-xl text-foreground">This screen didn’t load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. You can try again or go back home.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="hit rounded-xl bg-primary text-sm font-semibold text-primary-foreground"
          >
            Try again
          </button>
          <a href="/" className="hit rounded-xl border border-input text-sm font-medium text-foreground">
            Go home
          </a>
        </div>
      </div>
    </PhoneFrame>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "EKATRIT" },
      { name: "description", content: "Police welfare mutual-aid fund" },
      { name: "author", content: "EKATRIT" },
      { property: "og:title", content: "EKATRIT" },
      { property: "og:description", content: "Police welfare mutual-aid fund" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: images.logo },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "alternate icon", href: images.logo, type: "image/jpeg" },
      { rel: "apple-touch-icon", href: images.logo },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
