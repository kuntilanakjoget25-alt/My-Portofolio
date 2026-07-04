"use client";

import { AudioProvider } from "@/hooks/use-audio";
import { WorkspaceProvider } from "@/hooks/use-workspace";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AudioProvider>
      <WorkspaceProvider>{children}</WorkspaceProvider>
    </AudioProvider>
  );
}
