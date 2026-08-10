import { useUpdateGroup } from "@/hooks/useGroups";
import { createGroupSchema } from "@/schemas/formSchema";
import type { Group, UpdateGroupRequest } from "@/types/group";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Edit } from "lucide-react";
import { getErrorMessage } from "./handleErrorMessage";
import { toast } from "sonner";

const EditGroupDialog = ({ group }: { group: Group }) => {
  const [open, setOpen] = useState(false);
  const [formError, setFormError] = useState("");
  const { mutate, isPending } = useUpdateGroup(String(group.id));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createGroupSchema),
    defaultValues: {
      group_name: group.group_name,
      description: group.description,
    },
  });

  const onSubmit = (data: UpdateGroupRequest) => {
    const formData = new FormData();

    if (data.group_name) formData.append("group_name", data.group_name);
    if (data.description) formData.append("description", data.description);
    if (data.group_photo?.[0])
      formData.append("group_photo", data.group_photo[0]);

    setFormError("");
    mutate(formData, {
      onSuccess: () => {
        setOpen(false);
        toast.success("Group updated successfully.");
      },
      onError: (error) =>
        setFormError(getErrorMessage(error, "Failed to update group.")),
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant="hisab_kitab_btn" className="p-5">
          <Edit className="mr-2 h-4 w-4" />
          Edit group
        </Button>
      </DialogTrigger>

      <DialogContent className="w-[92vw] sm:w-full max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit group</DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4 mt-2"
        >
          <div className="grid gap-2">
            <Label htmlFor="group_name">Group name *</Label>
            <Input id="group_name" {...register("group_name")} />
            {errors.group_name && (
              <p className="text-red-500 text-sm">
                {errors.group_name.message}
              </p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea id="description" {...register("description")} />
          </div>

          {formError && <p className="text-red-500 text-sm">{formError}</p>}

          <div className="grid gap-2">
            <Label htmlFor="group_photo">Group Photo (Optional)</Label>

            <input
              id="group_photo"
              type="file"
              accept="image/*"
              {...register("group_photo")}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />

            {errors.group_photo && (
              <p className="text-red-500 text-sm">
                {errors?.group_photo?.message}
              </p>
            )}
          </div>

          <Button
            variant="hisab_kitab_btn"
            className="p-5"
            type="submit"
            disabled={isPending}
          >
            {isPending ? "Saving..." : "Save changes"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditGroupDialog;
