import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/features/auth/useAuth";
import MermaidDiagram from "../article/MermaidDiagram";
import { Badge } from "@/components/ui/badge";

interface Highlight {
  title: string;
  description: string;
  articleSlug: string;
}

const highlights: Highlight[] = [
  {
    title: "Cookie-based JWT auth",
    description:
      "Access and refresh tokens are stored in HttpOnly cookies. Refresh tokens are hashed and single use, with reuse logging the user out everywhere.",
    articleSlug: "backend/auth",
  },
  {
    title: "Infrastructure as code",
    description:
      "Azure resources are defined in Terraform. Secrets come from Key Vault and never touch the state file.",
    articleSlug: "infrastructure/terraform",
  },
  {
    title: "Passwordless CI/CD",
    description:
      "GitHub Actions signs in to Azure with OIDC, posts Terraform plans on pull requests and runs migrations as EF Core bundles.",
    articleSlug: "infrastructure/github-actions",
  },
  {
    title: "Layered security",
    description:
      "CSRF tokens on every state-changing request, rate limiting, account lockout and security headers.",
    articleSlug: "security",
  },
  {
    title: "Same-origin on free tiers",
    description:
      "A Cloudflare Worker serves the UI and the API from one domain, so auth cookies stay first-party.",
    articleSlug: "infrastructure/cloudflare",
  },
  {
    title: "Graceful cold starts",
    description:
      "When serverless Azure SQL is resuming, the API returns 503 with Retry-After instead of an opaque error.",
    articleSlug: "backend/storage",
  },
];

const architectureDiagram = `flowchart LR
    B[Browser] --> CF[Cloudflare Worker<br/>tristanboyd.dev]
    CF -- "/api/*" --> API[ASP.NET Core API<br/>Azure App Service]
    CF -- "everything else" --> UI[React SPA<br/>Azure Static Web Apps]
    API --> DB[(Azure SQL<br/>serverless)]
    API -- managed identity --> KV[Azure Key Vault]
    GH[GitHub Actions] -- OIDC --> AZ[Azure]
    GH -- Terraform --> AZ`;

const techStack = [
  ".NET 10",
  "ASP.NET Core",
  "EF Core",
  "React 19",
  "TypeScript",
  "TanStack Query",
  "Tailwind CSS",
  "React Router",
  "Azure SQL",
  "Terraform",
  "GitHub Actions",
  "Cloudflare Workers",
];

function HomePage() {
  const { user } = useAuth();

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-20 px-6 pb-24">
      <section
        aria-labelledby="page-heading"
        className="flex flex-col items-center pt-12 text-center"
      >
        <h1 id="page-heading">TasksApp</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          A full-stack project board, built to show production-grade
          authentication, cloud infrastructure and CI/CD.
        </p>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          The features are deliberately simple: create projects and move tasks
          through statuses on a board. Most of the work is in the engineering
          around them.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {user ? (
            <Link to="/projects" className={cn(buttonVariants({ size: "lg" }))}>
              Go to your projects
            </Link>
          ) : (
            <Link to="/register" className={cn(buttonVariants({ size: "lg" }))}>
              Try it
            </Link>
          )}
          <Link
            to="/articles"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Read how it's built
          </Link>
        </div>
      </section>
      <section aria-labelledby="highlights-heading">
        <h2 id="highlights-heading">Engineering highlights</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((highlight) => (
            <li key={highlight.title}>
              <Link
                to={`/articles/${highlight.articleSlug}`}
                className="flex h-full flex-col gap-2 rounded-lg border border-border p-5 transition-colors hover:bg-muted"
              >
                <h3 className="font-medium text-foreground">
                  {highlight.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {highlight.description}
                </p>
                <p className="mt-auto pt-2 text-sm font-medium text-foreground">
                  Read more →
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="architecture-heading">
        <h2 id="architecture-heading">Architecture</h2>
        <p className="text-muted-foreground">
          Built to run on Azure free tiers, so the UI and API are hosted
          separately. A Cloudflare Worker puts both behind one domain to keep
          auth cookies first-party.
        </p>
        <MermaidDiagram diagramCode={architectureDiagram} />
        <Link
          to="/articles/overview"
          className="mt-auto pt-2 text-sm font-medium text-foreground"
        >
          See the life of a request →
        </Link>
      </section>

      <section aria-labelledby="tech-stack-heading">
        <h2 id="tech-stack-heading">Built with</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <li key={tech}>
              <Badge variant="outline">{tech}</Badge>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-muted-foreground">
          This is an active project prioritising personal development experience
          with known gaps.{" "}
          <Link
            to="/articles/roadmap"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            See the roadmap
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
export default HomePage;
