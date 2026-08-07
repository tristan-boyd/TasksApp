import { Outlet } from "react-router";
import { ModeToggle } from "@/components/mode-toggle";

function NavBar() {
  return (
    <>
      <nav className="relative flex items-center justify-end bg-gray-800/50 px-4 py-2 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10">
        <ModeToggle />
      </nav>
      <Outlet />
    </>
  );
}
export default NavBar;
