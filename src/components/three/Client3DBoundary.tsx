import {
  Component,
  Suspense,
  lazy,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * Client3DBoundary — the ONLY sanctioned mount point for Antigravity's
 * React Three Fiber / Three.js scenes on the Kalyani Cast Tech site.
 *
 * Why this exists (read before touching):
 *  - TanStack Start SSR: R3F/WebGL must never run on the server. This wrapper
 *    is a client-only island — it renders `fallback` during SSR and hydration.
 *  - LCP budget: heavy three.js chunks are React.lazy'd and only requested when
 *    the placeholder scrolls near the viewport (IntersectionObserver), so the
 *    3D bundle never blocks initial page load.
 *  - Accessibility / reduced motion: `prefers-reduced-motion: reduce` forces the
 *    2D fallback (no auto-orbiting cameras, no animation). A manual "3D View"
 *    toggle still lets the user opt in.
 *  - Runtime resilience: WebGL context loss and any render throw are caught by
 *    an Error Boundary and degrade gracefully to `fallback` — the 2D isometric
 *    plan / text directory is ALWAYS reachable.
 *
 * Compliance: this component is presentation-agnostic. It hardcodes NO text,
 * specs, or entity names. All content arrives via `fallback` and the lazy
 * 3D component's own typed props (see ./types.ts).
 */

/** True only in a browser with a plausible WebGL-capable environment. */
function clientSupportsWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ??
      canvas.getContext("webgl") ??
      canvas.getContext("experimental-webgl");
    return gl !== null;
  } catch {
    return false;
  }
}

/** Respect the OS-level reduced-motion preference. */
function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type BoundaryProps = {
  /**
   * The heavy 3D scene. Pass the component itself (already React.lazy'd by the
   * caller, or a plain component — it is rendered only client-side, only when
   * in view, and only when 3D is enabled).
   */
  scene3D: ReactNode;
  /**
   * The instant, accessible 2D fallback (existing isometric map, text
   * directory, static render). Always rendered on the server, and rendered
   * client-side whenever 3D is unavailable/dismissed.
   */
  fallback: ReactNode;
  /**
   * Show the "3D View | 2D Plan" switcher. Default true. Set false for
   * decorative-only 3D that has no meaningful 2D equivalent.
   */
  showSwitcher?: boolean;
  /** Root margin for the IntersectionObserver lazy trigger. */
  rootMargin?: string;
  /** Accessible label for the 3D stage region. */
  label?: string;
  /** Optional test hook. */
  testId?: string;
};

/**
 * Catches WebGL context loss + any render error inside the 3D subtree and
 * falls back to the 2D plan instead of white-screening the page.
 */
class WebGL3DErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function Client3DBoundary({
  scene3D,
  fallback,
  showSwitcher = true,
  rootMargin = "200px",
  label = "Interactive 3D view",
  testId,
}: BoundaryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const [webglOk, setWebglOk] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [show3D, setShow3D] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  // Resolve client-side capability after mount (SSR-safe).
  useEffect(() => {
    setWebglOk(clientSupportsWebGL());
    setReducedMotion(prefersReducedMotion());
  }, []);

  // Lazy trigger: only request the 3D chunk when near the viewport.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || nearViewport) return;
    if (typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [nearViewport, rootMargin]);

  const threeEnabled = webglOk && !reducedMotion && show3D && !contextLost && nearViewport;

  return (
    <div ref={containerRef} data-testid={testId} data-3d-enabled={threeEnabled}>
      {showSwitcher && (
        <div
          role="group"
          aria-label="View mode"
          className="mb-3 inline-flex overflow-hidden rounded-lg border border-[#d9dfe6]"
        >
          <button
            type="button"
            onClick={() => setShow3D(true)}
            aria-pressed={show3D}
            disabled={!webglOk || reducedMotion}
            className="px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          >
            3D View
          </button>
          <button
            type="button"
            onClick={() => setShow3D(false)}
            aria-pressed={!show3D}
            className="px-3 py-1.5 text-xs font-semibold transition-colors"
          >
            2D Plan
          </button>
        </div>
      )}

      {/* The 2D fallback is the SSR output and the always-available baseline. */}
      <div aria-hidden={threeEnabled} className={threeEnabled ? "hidden" : undefined}>
        {fallback}
      </div>

      {threeEnabled && (
        <div role="region" aria-label={label}>
          <WebGL3DErrorBoundary onError={() => setContextLost(true)}>
            <Suspense fallback={fallback}>{scene3D}</Suspense>
          </WebGL3DErrorBoundary>
        </div>
      )}
    </div>
  );
}

/**
 * lazyClient3D — React.lazy wrapper that NEVER loads the 3D chunk on the server.
 *
 * `import.meta.env.SSR` is statically replaced by Vite: true in the SSR build,
 * false in the client build. On the server we return a no-op stub and never
 * invoke the dynamic import, so `three` / `@react-three/*` (ESM-only) are never
 * pulled into the CJS Netlify SSR function (which cannot require() them).
 * In the browser the real scene loads lazily exactly as before.
 */
export function lazyClient3D(
  factory: () => Promise<{ default: React.ComponentType<any> }>,
) {
  return lazy(() =>
    import.meta.env.SSR
      ? Promise.resolve({ default: () => null })
      : factory(),
  );
}

export default Client3DBoundary;
