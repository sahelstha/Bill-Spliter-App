import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useActivity } from "@/hooks/userActivity";
import type { ActivityTabProps } from "@/types/activity";
import { Activity as ActivityIcon } from "lucide-react";

const ActivityTab = ({ groupId }: ActivityTabProps) => {
  const { data: activity, isLoading, isError } = useActivity(groupId);

  if (isLoading) return <p className="text-slate-500">Loading activity...</p>;
  if (isError) return <p className="text-red-500">Failed to load activity.</p>;
  if (!activity || activity.length === 0) {
    return <p className="text-slate-500">No activity yet.</p>;
  }

  return (
    <div className="space-y-3">
      <ScrollArea className="h-100 rounded-md border p-4">
        {activity.map((entry) => (
          <Card
            key={entry.id}
            className="flex flex-row items-center gap-4 rounded-2xl  border-gray-100 bg-white p-4 shadow-sm m-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">
              <ActivityIcon className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-gray-700">{entry.description}</p>
              <p className="text-xs text-gray-400">
                {new Date(entry.created_at).toLocaleString()}
              </p>
            </div>
          </Card>
        ))}
      </ScrollArea>
    </div>
  );
};

export default ActivityTab;
