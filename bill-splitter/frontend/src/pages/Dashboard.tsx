import MenuBar from "@/components/shared/MenuBar";
import { Card } from "@/components/ui/card";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useProfile } from "@/hooks/useAuth";
import { useDashboard } from "@/hooks/useDashboard";
import { Link } from "@tanstack/react-router";
import {
  ActivityIcon,
  ArrowRight,
  ChartNoAxesCombined,
  PiggyBank,
  Wallet,
} from "lucide-react";

const Home = () => {
  const { data: currentUser } = useProfile();
  const { data, isLoading, isError } = useDashboard();

  if (isLoading)
    return <p className="text-slate-500 m-6 sm:m-12">Loading dashboard...</p>;
  if (isError || !data)
    return (
      <p className="text-red-500 m-6 sm:m-12">Failed to load dashboard.</p>
    );

  const netBalance = Number(data.net_balance).toFixed(2);

  return (
    <SidebarProvider>
      <MenuBar />

      <SidebarInset>
        <header className="flex items-center gap-3 border-b px-4 py-3 md:hidden">
          <SidebarTrigger />
          <p className="font-medium">Dashboard</p>
        </header>

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 mt-6 sm:mt-8 lg:mt-12 pb-12">
          <div>
            <div className="flex gap-2 flex-col">
              <div>
                <p className="text-xl sm:text-2xl font-semibold">
                  Good afternoon, {currentUser?.first_name || ""}
                </p>
              </div>
              <div>
                <p className="text-sm sm:text-base text-slate-600">
                  Here's your money overview.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 sm:mt-8">
              <div className="border p-5 rounded-xl flex flex-col gap-3">
                <div className="flex gap-2 items-center">
                  <PiggyBank size={15} color="blue" />
                  <p className="text-slate-600 text-xs">YOU ARE OWED</p>
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-blue-500">
                  ${Number(data.you_are_owed).toFixed(2)}
                </p>
              </div>
              <div className="border p-5 rounded-xl flex flex-col gap-3">
                <div className="flex gap-2 items-center">
                  <Wallet size={15} color="red" />
                  <p className="text-slate-600 text-xs">YOU OWE</p>
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-red-500">
                  ${Number(data.you_owe).toFixed(2)}
                </p>
              </div>
              <div className="border p-5 rounded-xl flex flex-col gap-3">
                <div className="flex gap-2 items-center">
                  <ChartNoAxesCombined size={15} color="blue" />
                  <p className="text-slate-600 text-xs">NET BALANCE</p>
                </div>
                <p className="text-2xl sm:text-3xl font-bold text-blue-500">
                  ${netBalance}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 sm:mt-12 flex flex-col lg:flex-row gap-8 lg:gap-10">
            <div className="w-full lg:w-[66%]">
              <div>
                <div className="flex justify-between items-center">
                  <p className="text-lg sm:text-xl font-semibold">
                    Your groups
                  </p>
                  <Link
                    to="/groups"
                    className="text-blue-600 hover:underline text-sm sm:text-base"
                  >
                    View all
                  </Link>
                </div>

                <div className="mt-6 sm:mt-8 flex flex-col gap-4">
                  {data.groups.length === 0 && (
                    <p className="text-slate-500">
                      You're not in any groups yet.
                    </p>
                  )}
                  {data.groups.map((group) => (
                    <Link
                      key={group.id}
                      to="/groups/$groupId"
                      params={{ groupId: String(group.id) }}
                      className="border rounded-2xl flex flex-wrap sm:flex-nowrap p-4 gap-4 items-center hover:bg-gray-50 transition"
                    >
                      <img
                        src={
                          group.group_photo
                            ? `${import.meta.env.VITE_API_BACKEND_URL}${group.group_photo}`
                            : "https://placehold.net/avatar.svg"
                        }
                        className="w-14 h-14 sm:w-20 sm:h-20 rounded-full object-cover shrink-0"
                        alt={group.group_name}
                      />
                      <div className="flex flex-col min-w-0 flex-1">
                        <p className="truncate">{group.group_name}</p>
                        <p className="text-sm text-gray-500 line-clamp-2">
                          {group.description}
                        </p>
                      </div>
                      <ArrowRight size={20} className="ml-auto shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col w-full lg:w-[34%]">
              <p className="font-bold text-lg sm:text-xl">Recent activity</p>
              {data.recent_activity.length === 0 && (
                <p className="text-slate-500 mt-4 text-sm">
                  No recent activity.
                </p>
              )}
              {data.recent_activity.map((entry) => (
                <Card
                  key={entry.id}
                  className="p-2 flex flex-row items-center gap-3 mt-4"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 shrink-0">
                      <ActivityIcon className="h-5 w-5 text-blue-500" />
                    </div>
                  </div>
                  <p className="text-xs">{entry.description}</p>
                </Card>
              ))}

              <Card className="p-3 mt-4">
                <p className="font-semibold mb-2">At a glance</p>
                <div className="flex justify-between">
                  <p className="text-sm">Total groups</p>
                  <p className="text-sm font-bold">{data.total_groups}</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Home;
