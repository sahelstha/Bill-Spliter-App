import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { CreateGroupRequest } from "@/types/group";
import { useCreateGroup } from "@/hooks/useGroups";
import type {
  FieldErrors,
  UseFormHandleSubmit,
  UseFormRegister,
  UseFormReset,
} from "react-hook-form";
import { toast } from "sonner";

type GroupFormProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleSubmit: UseFormHandleSubmit<CreateGroupRequest>;
  register: UseFormRegister<CreateGroupRequest>;
  reset: UseFormReset<CreateGroupRequest>;
  errors: FieldErrors<CreateGroupRequest>;
};

const GroupFrom = ({
  open,
  setOpen,
  handleSubmit,
  reset,
  register,
  errors,
}: GroupFormProps) => {
  const { mutate, isPending, isError: isCreateError, error } = useCreateGroup();

  const onSubmit = (data: CreateGroupRequest) => {
    const formData = new FormData();
    formData.append("group_name", data.group_name);

    if (data.description) {
      formData.append("description", data.description);
    }

    if (data.group_photo?.[0]) {
      formData.append("group_photo", data.group_photo[0]);
    }

    mutate(formData, {
      onSuccess: () => {
        reset();
        toast.success("Group created successfully.");
        setOpen(false);
      },
    });
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={(props) => (
            <Button
              variant={"hisab_kitab_btn"}
              className="px-4 py-5"
              {...props}
            >
              Create Group
            </Button>
          )}
        />

        <DialogContent className="w-[92vw] sm:w-full px-5 py-6 sm:px-8 sm:py-10 max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create a new group</DialogTitle>
          </DialogHeader>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4 mt-2"
          >
            <div className="grid gap-2">
              <Label htmlFor="group_name">Group name *</Label>
              <Input
                id="group_name"
                placeholder="Pokhara Trip"
                {...register("group_name")}
              />
              {errors.group_name && (
                <p className="text-red-500 text-sm">
                  {errors.group_name.message}
                </p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Optional"
                {...register("description")}
              />
            </div>

            {isCreateError && (
              <p className="text-red-500 text-sm">
                {error instanceof Error
                  ? error.message
                  : "Failed to create group"}
              </p>
            )}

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
                  {errors.group_photo.message}
                </p>
              )}
            </div>

            <Button
              variant="hisab_kitab_btn"
              type="submit"
              disabled={isPending}
              className="p-4"
            >
              {isPending ? "Creating..." : "Create group"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default GroupFrom;
