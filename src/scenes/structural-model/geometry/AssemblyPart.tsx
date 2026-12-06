import { useLayoutEffect, useRef, type ReactNode } from "react";

import { useFrame, useThree } from "@react-three/fiber";
import type { Group } from "three";

type AssemblyPartProps = {
  shown: boolean;
  reducedMotion: boolean;
  delay?: number;
  children: ReactNode;
};

const DURATION = 0.45;

function applyProgress(group: Group, progress: number) {
  const eased = progress * progress * (3 - 2 * progress);

  group.visible = progress > 0;

  group.scale.set(1, Math.max(eased, 0.001), 1);
}

export function AssemblyPart({
  shown,
  reducedMotion,
  delay = 0,
  children,
}: AssemblyPartProps) {
  const groupRef = useRef<Group>(null);

  const progress = useRef<number | null>(null);
  const elapsed = useRef(0);

  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    const group = groupRef.current;

    if (!group) return;

    elapsed.current = 0;

    if (progress.current === null || reducedMotion) {
      progress.current = shown ? 1 : 0;

      applyProgress(group, progress.current);
    }

    invalidate();
  }, [shown, reducedMotion, delay, invalidate]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    const current = progress.current;

    if (!group || current === null || reducedMotion) {
      return;
    }

    const target = shown ? 1 : 0;

    if (current === target) return;

    const dt = Math.min(delta, 0.05);

    elapsed.current += dt;

    if (shown && current === 0 && elapsed.current < delay) {
      invalidate();
      return;
    }

    const next = shown
      ? Math.min(current + dt / DURATION, 1)
      : Math.max(current - dt / DURATION, 0);

    progress.current = next;

    applyProgress(group, next);

    if (next !== target) {
      invalidate();
    }
  });

  return <group ref={groupRef}>{children}</group>;
}
