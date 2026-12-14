import { createFileRoute } from "@tanstack/react-router";
import { packImages } from "@/lib/media.server";

export const Route = createFileRoute("/api/pack")({
  server: {
    handlers: {
      POST: async ({ request }) => packImages(request),
    },
  },
});
