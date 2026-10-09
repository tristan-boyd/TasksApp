import { Link, NavLink, Outlet } from "react-router";
import { useAuth } from "../../features/auth/useAuth";
import { buttonVariants } from "../../components/ui/button";
import { cn } from "@/lib/utils";
import { useLocation } from "react-router";
import ArticleDropdownMenu from "../../components/ArticleDropdownMenu";

export const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "text-sm font-medium transition-colors",
    isActive
      ? "text-foreground"
      : "text-muted-foreground hover:text-foreground",
  );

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
          </div>
        </div>

        <div className="flex items-center gap-3">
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
    </>
  );
}
export default NavBar;
