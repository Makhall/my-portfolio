type EventProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: EventProps }) => void;
    umami?: {
      track: (event: string, props?: EventProps) => void;
    };
  }
}

export function track(event: string, props?: EventProps) {
  if (typeof window === "undefined") return;

  try {
    window.plausible?.(event, { props });
    window.umami?.track(event, props);
  } catch {
    // Analytics is best-effort and must never break the UI.
  }
}
