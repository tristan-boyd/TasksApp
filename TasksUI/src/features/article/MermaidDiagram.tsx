import { useEffect, useId, useState } from "react";
import { useTheme } from "@/features/theme/ThemeProvider";

// Load mermaid once when first diagram renders
let mermaidPromise: Promise<typeof import("mermaid").default> | undefined;
const loadMermaid = () =>
  (mermaidPromise ??= import("mermaid").then(
    ({ default: mermaid }) => mermaid,
  ));

interface MermaidDiagramProps {
  diagramCode: string;
}

function MermaidDiagram({ diagramCode }: MermaidDiagramProps) {
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [svg, setSvg] = useState<string>();
  const [error, setError] = useState<string>();
  const { resolvedTheme } = useTheme();

  // Re-render diagram when theme changes
  useEffect(() => {
    let cancelled = false;
    loadMermaid()
      .then((mermaid) => {
        mermaid.initialize({
          startOnLoad: false,
          theme: resolvedTheme === "dark" ? "dark" : "default",
        });
        return mermaid.render(id, diagramCode);
      })
      .then(({ svg }) => !cancelled && setSvg(svg))
      .catch((e: Error) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [id, diagramCode, resolvedTheme]);

  if (error) return <pre className="text-destructive text-sm">{error}</pre>;
  if (!svg) return <div className="h-40 animate-pulse rounded bg-muted" />;
  return (
    // safe use of dangerouslySetInnerHTML as build-time md and additionally sanitised by Mermaid
    <div
      className="my-6 flex justify-center"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
export default MermaidDiagram;
