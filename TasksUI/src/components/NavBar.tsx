import { Outlet } from "react-router";

function NavBar() {
  return (
    <>
      <nav className="relative bg-gray-800/50 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10"></nav>
      <Outlet />
    </>
  );
}
export default NavBar;
