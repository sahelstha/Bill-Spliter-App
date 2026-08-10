import { Card } from "@/components/ui/card";
import { useGroup } from "@/hooks/useGroups";
import type { GroupHeroProps } from "@/types/group";

const GroupHero = ({ groupId }: GroupHeroProps) => {
  const { data: group, isLoading, isError } = useGroup(groupId);

  if (isLoading) {
    return (
      <div className="h-64 flex items-center justify-center text-slate-400">
        Loading...
      </div>
    );
  }

  if (isError || !group) {
    return (
      <div className="h-64 flex items-center justify-center text-red-500">
        Failed to load group.
      </div>
    );
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="relative h-64">
        <img
          src={group.group_photo ?? "https://placehold.net/400x400.png"}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute bottom-6 left-6 text-white">
          <h1 className="text-4xl font-bold">{group.group_name}</h1>

          <div className="mt-4 flex gap-6 text-sm">
            <span> {group.description}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default GroupHero;
