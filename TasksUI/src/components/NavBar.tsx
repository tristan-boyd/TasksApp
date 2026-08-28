import { Link, NavLink, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "text-sm font-medium transition-colors",
    isActive
      ? "text-foreground"
      : "text-muted-foreground hover:text-foreground",
  );

function NavBar() {
  const auth = useAuth();

  return (
    <>
      <nav className="flex h-14 items-center justify-between border-b border-border bg-background px-4">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-base font-semibold text-foreground">
            TasksApp
          </Link>
          {auth?.user && (
            <div className="flex items-center gap-4">
              <NavLink to="/tasks" className={navLinkClass}>
                Tasks
              </NavLink>
              <NavLink to="/projects" className={navLinkClass}>
                Projects
              </NavLink>
            </div>
          )}
        </div>
      </nav>
      <Outlet />
    </>
  );
}
export default NavBar;
