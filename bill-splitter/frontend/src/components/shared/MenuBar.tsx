import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { useLogout, useProfile } from "@/hooks/useAuth";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  CircleDollarSign,
  LayoutDashboard,
  LogOut,
  UserPen,
  Users,
} from "lucide-react";
import { Button } from "../ui/button";

const MenuBar = () => {
  const location = useLocation();

  const { data: user } = useProfile();
  const logout = useLogout();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        navigate({ to: "/login" });
      },
    });
  };

  const linkClass = (path: string) => {
    const isActive =
      location.pathname === path || location.pathname.startsWith(`${path}/`);
    const base =
      "flex w-full justify-start gap-3 rounded-lg px-4 py-2 transition";
    if (isActive) {
      return `${base} bg-[#0096FF] font-medium text-white`;
    }
    return `${base} hover:bg-[#d9e1e786] hover:text-blue-600`;
  };

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader>
        <div className="flex justify-center items-center">
          <img src="/logo.png" className="h-20 w-20" />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <div className="space-y-2 px-3">
            <Link to="/dashboard" className={linkClass("/dashboard")}>
              <LayoutDashboard />
              <span>Dashboard</span>
            </Link>

            <Link to="/groups" className={linkClass("/groups")}>
              <Users />
              <span>Groups</span>
            </Link>

            <Link to="/expenses" className={linkClass("/expenses")}>
              <CircleDollarSign />
              <span>All Expenses</span>
            </Link>

            <Link to="/activity" className={linkClass("/activity")}>
              <Activity />
              <span>Activity</span>
            </Link>

            <Link to="/profile" className={linkClass("/profile")}>
              <UserPen />
              <span>Profile</span>
            </Link>
          </div>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="mb-6">
        <hr />

        <Link to="/profile">
          <div className="space-y-2 flex items-center gap-2 px-3">
            <img
              src={
                user?.profile_picture
                  ? `${import.meta.env.VITE_API_BACKEND_URL}${user.profile_picture}`
                  : "https://placehold.net/avatar.svg"
              }
              className="w-10 h-10 rounded-full object-cover border"
            />

            <div>
              {user?.first_name} {user?.last_name}
            </div>
          </div>
        </Link>
        <Button
          variant="destructive"
          onClick={handleLogout}
          className="flex gap-2 px-4 mt-2 items-center cursor-pointer rounded-lg py-2 transition hover:bg-red-200 hover:text-red-500"
        >
          <LogOut size={18} />
          <p>Sign out</p>
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
};

export default MenuBar;
