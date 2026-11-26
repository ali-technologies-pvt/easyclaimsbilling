import { useCallback, type KeyboardEvent, type RefObject } from "react";

/** Arrow-key, Home and End navigation across the links of a grid list. */
export function useGridKeys(ref: RefObject<HTMLUListElement | null>, columns: number) {
  return useCallback(
    (event: KeyboardEvent<HTMLUListElement>) => {
      const links = Array.from(ref.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
      const index = links.indexOf(document.activeElement as HTMLAnchorElement);
      if (index === -1) return;
      const moves: Record<string, number> = {
        ArrowRight: 1,
        ArrowLeft: -1,
        ArrowDown: columns,
        ArrowUp: -columns,
      };
      let next: number | undefined;
      if (event.key in moves) next = index + moves[event.key];
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = links.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      links[Math.min(Math.max(next, 0), links.length - 1)]?.focus();
    },
    [ref, columns],
  );
}
