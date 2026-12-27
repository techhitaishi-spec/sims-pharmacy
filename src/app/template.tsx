import type { ReactNode } from "react";

/** Remounts on every navigation, which replays the page change: a capsule that opens. */
export default function Template({ children }: { children: ReactNode }) {
  return <><div className="opening" aria-hidden="true"><i /><i /></div>{children}</>;
}
