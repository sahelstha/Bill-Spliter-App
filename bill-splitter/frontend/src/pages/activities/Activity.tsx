import MenuBar from "@/components/shared/MenuBar";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useActivity } from "@/hooks/userActivity";
import { ActivityIcon } from "lucide-react";

const Activity = () => {
  const { data: activity, isLoading, isError } = useActivity();

  if (isLoading)
    return <p className="text-slate-500 m-6 sm:m-12">Loading activity...</p>;
  if (isError)
    return <p className="text-red-500 m-6 sm:m-12">Failed to load activity.</p>;

  return (
    <SidebarProvider>
      <MenuBar />

      <SidebarInset>
        <header className="flex items-center gap-3 border-b px-4 py-3 md:hidden">
          <SidebarTrigger />
          <p className="font-medium">Activity</p>
        </header>

        <main className="flex-1 px-4 sm:px-6">
          <div className="mx-auto w-full max-w-4xl space-y-3 py-4">
            <div className="mb-5 sm:mb-7">
              <p className="text-2xl sm:text-3xl font-semibold mt-6 sm:mt-10">
                Activity
              </p>
              <p className="font-medium text-sm text-slate-500">
                Everything happening across your groups.
              </p>
            </div>

            {!activity || activity.length === 0 ? (
              <p className="text-slate-500">No activity yet.</p>
            ) : (
              <ScrollArea className="h-[70vh] sm:h-180 rounded-md border p-3 sm:p-4">
                {activity.map((entry) => (
                  <Card
                    key={entry.id}
                    className="flex flex-row items-center gap-4 rounded-2xl border-gray-100 bg-white p-4 shadow-sm m-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 shrink-0">
                      <ActivityIcon className="h-5 w-5 text-blue-500" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm text-gray-700">
                        {entry.description}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(entry.created_at).toLocaleString()}
                      </p>
                    </div>
                  </Card>
                ))}
              </ScrollArea>
            )}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Activity;
