import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/features/auth/useAuth";

function HomePage() {
  const { user } = useAuth();

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-20 px-6 pb-24">
      <section className="flex flex-col items-center pt-12 text-center">
        <h1>TasksApp</h1>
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
    </main>
  );
}
export default HomePage;
