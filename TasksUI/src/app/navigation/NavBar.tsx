import { Link, NavLink, Outlet, ScrollRestoration } from "react-router";
import { useAuth } from "../../features/auth/useAuth";
import { buttonVariants } from "../../components/ui/button";
import { cn } from "@/lib/utils";
import { useLocation } from "react-router";
import ArticleDropdownMenu from "./ArticleDropdownMenu";
import ThemeToggle from "../../features/theme/ThemeToggle";
import linkedInLogo from "@/assets/LI-In-Bug.png";
import { navLinkClass } from "./nav-link-class";

// Every page load from outside the app shares the history key "default", so ScrollRestoration
// would open a direct link wherever the last directly loaded page was left. Forget that position
// on fresh loads so they open at the top (or the #hash), but keep it for refresh and back/forward.
const [pageLoad] = performance.getEntriesByType(
  "navigation",
) as PerformanceNavigationTiming[];
if (pageLoad?.type === "navigate") {
  try {
    const key = "react-router-scroll-positions";
    const positions = JSON.parse(sessionStorage.getItem(key) ?? "{}");
    delete positions.default;
    sessionStorage.setItem(key, JSON.stringify(positions));
  } catch {
    // sessionStorage unavailable: nothing saved to forget
  }
}

function NavBar() {
  const auth = useAuth();
  const location = useLocation();

  return (
    <>
      <nav className="flex h-14 items-center justify-between border-b border-border bg-background px-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-base font-semibold text-foreground">
            TasksApp
          </Link>
          <div className="flex items-center gap-4">
            <ArticleDropdownMenu />
            {auth?.user && (
              <NavLink to="/projects" className={navLinkClass}>
                Projects
              </NavLink>
            )}
            {auth?.user && (
              <NavLink to="/tasks" className={navLinkClass}>
                All tasks
              </NavLink>
            )}
            <a
              href="https://github.com/tristan-boyd/TasksApp"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website GitHub repository"
              className="svg-link"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 128 128"
                fill="currentColor"
                aria-hidden="true"
              >
                //inline icon to enable dark/light mode
                <path d="M56.7937 84.9688C44.4187 83.4688 35.7 74.5625 35.7 63.0313C35.7 58.3438 37.3875 53.2813 40.2 49.9063C38.9812 46.8125 39.1687 40.25 40.575 37.5313C44.325 37.0625 49.3875 39.0313 52.3875 41.75C55.95 40.625 59.7 40.0625 64.2937 40.0625C68.8875 40.0625 72.6375 40.625 76.0125 41.6563C78.9187 39.0313 84.075 37.0625 87.825 37.5313C89.1375 40.0625 89.325 46.625 88.1062 49.8125C91.1062 53.375 92.7 58.1563 92.7 63.0313C92.7 74.5625 83.9812 83.2813 71.4187 84.875C74.6062 86.9375 76.7625 91.4375 76.7625 96.5938L76.7625 106.344C76.7625 109.156 79.1062 110.75 81.9187 109.625C98.8875 103.156 112.2 86.1875 112.2 65.1875C112.2 38.6563 90.6375 17 64.1062 17C37.575 17 16.2 38.6562 16.2 65.1875C16.2 86 29.4187 103.25 47.2312 109.719C49.7625 110.656 52.2 108.969 52.2 106.438L52.2 98.9375C50.8875 99.5 49.2 99.875 47.7 99.875C41.5125 99.875 37.8562 96.5 35.2312 90.2188C34.2 87.6875 33.075 86.1875 30.9187 85.9063C29.7937 85.8125 29.4187 85.3438 29.4187 84.7813C29.4187 83.6563 31.2937 82.8125 33.1687 82.8125C35.8875 82.8125 38.2312 84.5 40.6687 87.9688C42.5437 90.6875 44.5125 91.9063 46.8562 91.9063C49.2 91.9063 50.7 91.0625 52.8562 88.9063C54.45 87.3125 55.6687 85.9063 56.7937 84.9688Z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/tristanaboyd/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="svg-link"
            >
              <img src={linkedInLogo} alt="" width={30} height={30} />
            </a>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {auth?.user ? (
            <>
              <span className="text-sm text-muted-foreground">
                {auth.user.firstName}
              </span>
              <button
                onClick={auth.logout}
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                )}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              {location.pathname != "/login" && (
                <Link
                  to="/login"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Log in
                </Link>
              )}
              <Link
                to="/register"
                className={cn(buttonVariants({ size: "sm" }))}
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
      <Outlet />
      <ScrollRestoration />
    </>
  );
}
export default NavBar;
