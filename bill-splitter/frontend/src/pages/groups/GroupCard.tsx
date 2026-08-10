import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useDeleteGroup, useGroupMembers } from "@/hooks/useGroups";
import { Link } from "@tanstack/react-router";
import { useProfile } from "@/hooks/useAuth";
import ConfirmationDialog from "@/components/shared/ConfirmationDialog";
import { Eye, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import type { GroupProps } from "@/types/group";

const GroupCard = ({ id, title, description, image }: GroupProps) => {
  const deleteGroup = useDeleteGroup();
  const [open, setOpen] = useState(false);

  const { data: memebers } = useGroupMembers(String(id));
  const { data: currentUser } = useProfile();

  const isAdmin =
    memebers?.find((m) => m.user_id === currentUser?.id)?.role === "admin";

  const handleDelete = () => {
    deleteGroup.mutate(String(id), {
      onSuccess: () => toast.success("Delete successfully!"),
      onError: () => toast.error("Failed to delete group."),
    });
  };

  return (
    <Card className="group flex h-full max-w-full flex-col rounded-2xl border border-gray-200 py-0 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <AspectRatio ratio={4 / 3} className="bg-gray-100 overflow-hidden ">
        <img
          src={image ?? "https://placehold.net/400x400.png"}
          alt={title}
          className="h-full w-full object-cover duration-300 group-hover:scale-105"
        />
      </AspectRatio>

      <CardContent className="flex flex-1 flex-col px-5">
        <h2 className="line-clamp-1 text-xl font-semibold text-gray-800">
          {title}
        </h2>
        <p className="mt-2 line-clamp-3 text-md text-gray-500">{description}</p>
      </CardContent>

      <CardFooter className="flex items-start -ml-0.75 gap-2 px-5 pb-5 border-none bg-white">
        <Link to="/groups/$groupId" params={{ groupId: String(id) }}>
          <Button
            variant="hisab_kitab_btn"
            className="rounded-md md:px-3 md:py-5 md:text-xs px-3 text-xs min-[300px]:py-3"
          >
            <Eye />
            View Details
          </Button>
        </Link>
        {isAdmin && (
          <ConfirmationDialog
            open={open}
            setOpen={setOpen}
            icon={Trash2}
            triggerLabel="Delete group"
            title="Do you really want to Delete this group?"
            description="This deletes all expenses, settlements, and activity for everyone in this group. This cannot be undone."
            confirmLabel="Delete group"
            onSubmit={handleDelete}
          />
        )}
      </CardFooter>
    </Card>
  );
};

export default GroupCard;
