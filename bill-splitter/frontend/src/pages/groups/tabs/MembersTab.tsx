import { getErrorMessage } from "@/components/shared/handleErrorMessage";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { useProfile } from "@/hooks/useAuth";
import {
  useAddGroupMember,
  useGroupMembers,
  useRemoveGroupMember,
  useUserLookup,
} from "@/hooks/useGroups";
import { Trash2, UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { MembersTabProps, MemberToRemove } from "@/types/group";

const MembersTab = ({ groupId }: MembersTabProps) => {
  const [email, setEmail] = useState("");
  const [lookupError, setLookupError] = useState("");
  const [memberToRemove, setMemberToRemove] = useState<MemberToRemove | null>(
    null,
  );

  const { data: members, isLoading, isError } = useGroupMembers(groupId);

  const { data: currentUser } = useProfile();
  const lookup = useUserLookup();
  const addMember = useAddGroupMember(groupId);
  const removeMember = useRemoveGroupMember(groupId);

  const currentUserRole = members?.find(
    (m) => m.user_id === currentUser?.id,
  )?.role;

  const isAdmin = currentUserRole === "admin";

  const handleAdd = () => {
    setLookupError("");
    lookup.mutate(email, {
      onSuccess: (user) => {
        addMember.mutate(user.id, {
          onSuccess: () => {
            setEmail("");
            toast.success("Member added successfully!");
          },
          onError: (error) => {
            const message = getErrorMessage(error, "Failed to add member.");
            setLookupError(message);
            toast.error(message);
          },
        });
      },
      onError: () => {
        setLookupError("");
        setLookupError("No user found with that email.");
      },
    });
  };

  const handleRemoveConfirm = () => {
    if (!memberToRemove) return;

    removeMember.mutate(Number(memberToRemove.userId), {
      onSuccess: () => {
        toast.success("Member removed successfully!");
        setMemberToRemove(null);
      },
      onError: (error) => {
        const message = getErrorMessage(error, "Failed to remove member.");
        toast.error(message);
        setMemberToRemove(null);
      },
    });
  };

  if (isLoading) return <p className="text-slate-500">Loading members...</p>;
  if (isError) return <p className="text-red-500">Failed to load members.</p>;

  return (
    <Card>
      <div className="p-6 space-y-5">
        {isAdmin && (
          <div className="flex gap-2">
            <Input
              placeholder="Enter member's email"
              value={email}
              onChange={(e) => {
                setLookupError("");
                setEmail(e.target.value);
              }}
              className="h-10"
            />
            <Button
              variant="hisab_kitab_btn"
              onClick={handleAdd}
              disabled={lookup.isPending || addMember.isPending || !email}
              className="h-10"
            >
              <UserPlus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        )}
        {lookupError && <p className="text-red-500 text-sm">{lookupError}</p>}

        <div className="rounded-lg border divide-y">
          {members?.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between gap-3 p-3"
            >
              <div className="min-w-[70%] flex gap-8 items-center">
                <div className="min-w-[40%]">
                  <p className="font-medium truncate">
                    {member.first_name} {member.last_name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {member.email} ·{" "}
                    {member.role === "admin" ? "Admin" : "Member"}
                  </p>
                </div>

                <p className="text-xs text-muted-foreground">
                  Joined{" "}
                  {new Date(member.joined_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>

              {isAdmin && member.user_id !== currentUser?.id && (
                <button
                  onClick={() =>
                    setMemberToRemove({
                      userId: String(member.user_id),
                      name: `${member.first_name} ${member.last_name}`,
                    })
                  }
                  className="rounded-lg p-2 text-gray-300 transition hover:bg-red-50 hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <AlertDialog
        open={!!memberToRemove}
        onOpenChange={(open) => !open && setMemberToRemove(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove member?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove{" "}
              <span className="font-medium">{memberToRemove?.name}</span> from
              this group? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={removeMember.isPending}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRemoveConfirm}
              disabled={removeMember.isPending}
              className="bg-red-500 hover:bg-red-600"
            >
              {removeMember.isPending ? "Removing..." : "Remove"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
};

export default MembersTab;
