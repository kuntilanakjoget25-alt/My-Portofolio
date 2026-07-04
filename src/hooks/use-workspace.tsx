"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useAudio } from "./use-audio";

export const WORKSPACES = [
  "home",
  "projects",
  "certificates",
  "skills",
  "contact",
] as const;

export type Workspace = (typeof WORKSPACES)[number];

interface WorkspaceContextValue {
  current: Workspace;
  navigate: (workspace: Workspace) => void;
  direction: 1 | -1;
}

const WorkspaceCtx = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<Workspace>("home");
  const [direction, setDirection] = useState<1 | -1>(1);
  const { play } = useAudio();

  const navigate = useCallback(
    (workspace: Workspace) => {
      setCurrent((prev) => {
        if (prev === workspace) return prev;
        const prevIndex = WORKSPACES.indexOf(prev);
        const nextIndex = WORKSPACES.indexOf(workspace);
        setDirection(nextIndex > prevIndex ? 1 : -1);
        return workspace;
      });
      play("transition");
    },
    [play],
  );

  const value = useMemo(
    () => ({ current, navigate, direction }),
    [current, navigate, direction],
  );

  return (
    <WorkspaceCtx.Provider value={value}>{children}</WorkspaceCtx.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceCtx);
  if (!ctx) throw new Error("useWorkspace must be used within WorkspaceProvider");
  return ctx;
}
