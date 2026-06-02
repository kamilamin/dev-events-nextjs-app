<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog analytics into the dev-events-app Next.js 16.2.6 (App Router) project.

**Changes made:**

- **`instrumentation-client.ts`** *(new)* — Initializes PostHog client-side using the Next.js 15.3+ instrumentation pattern. Configured with a reverse proxy path (`/ingest`), exception capture, and debug mode in development.
- **`next.config.ts`** *(updated)* — Added reverse proxy rewrites for `/ingest/static/*`, `/ingest/array/*`, and `/ingest/*` to route PostHog requests through the app, improving ad-blocker resilience. Also set `skipTrailingSlashRedirect: true`.
- **`components/ExploreBtn.tsx`** *(updated)* — Added `posthog.capture("explore_clicked")` to the button's existing `onClick` handler.
- **`components/EventCard.tsx`** *(updated)* — Added `"use client"` directive and `posthog.capture("event_card_clicked", { event_title, event_slug, event_location, event_date })` on the Link's `onClick`.
- **`.env.local`** *(new)* — Created with `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` set to correct values.

| Event | Description | File |
|---|---|---|
| `explore_clicked` | User clicks the Explore button to scroll to the events list | `components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks an event card to view details. Properties: `event_title`, `event_slug`, `event_location`, `event_date` | `components/EventCard.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics dashboard](/dashboard/1623135)
- [Explore button clicks over time](/insights/3INQsDLu)
- [Event card clicks over time](/insights/9Rivbvsj)
- [Unique users clicking event cards](/insights/KLcarrFw)
- [Explore to event card conversion funnel](/insights/xExaq7M1)
- [Most popular events by clicks](/insights/p5cf4UqV)

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
