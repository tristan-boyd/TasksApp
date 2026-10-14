import { useEffect, useId, useState } from "react";

// Load and set up mermaid once when load first diagram
let mermaidPromise: Promise<typeof import("mermaid").default> | undefined;
const loadMermaid = () =>
  (mermaidPromise ??= import("mermaid").then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      theme: window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "default",
    });
    return mermaid;
  }));

interface MermaidDiagramProps {
  diagramCode: string;
}

function MermaidDiagram({ diagramCode }: MermaidDiagramProps) {
  const id = `mermaid-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [svg, setSvg] = useState<string>();
  const [error, setError] = useState<string>();

  useEffect(() => {
    let cancelled = false;
    loadMermaid()
      .then((mermaid) => mermaid.render(id, diagramCode))
      .then(({ svg }) => !cancelled && setSvg(svg))
      .catch((e: Error) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [id, diagramCode]);

  if (error) return <pre className="text-red-600 text-sm">{error}</pre>;
  if (!svg) return <div className="h-40 animate-pulse rounded bg-gray-100" />;
  return (
    // safe use of dangerouslySetInnerHTML as build-time md and additionally sanitised by Mermaid
    <div
      className="my-6 flex justify-center"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
export default MermaidDiagram;
