"use client";

import { RouteErrorFallback } from "@/components/ui/RouteErrorFallback";

export default function WorkspaceError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <RouteErrorFallback error={error} reset={reset} routeLabel="AI Workspace" />;
}
