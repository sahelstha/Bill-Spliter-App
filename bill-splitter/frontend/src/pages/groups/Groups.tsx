import GroupFrom from "@/components/shared/GroupFrom";
import MenuBar from "@/components/shared/MenuBar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useGroups } from "@/hooks/useGroups";
import { createGroupSchema } from "@/schemas/formSchema";
import type { CreateGroupRequest } from "@/types/group";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import GroupCard from "./GroupCard";

const Groups = () => {
  const [open, setOpen] = useState(false);
  const { data: groups, isLoading, isError } = useGroups();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateGroupRequest>({
    resolver: zodResolver(createGroupSchema),
  });

  return (
    <SidebarProvider>
      <MenuBar />

      <SidebarInset>
        <header className="flex items-center gap-3 border-b px-4 py-3 md:hidden">
          <SidebarTrigger />
          <p className="font-medium">Groups</p>
        </header>

        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 mt-6 sm:mt-8 lg:mt-12 pb-12">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
            <div>
              <p className="text-xl sm:text-2xl font-semibold">Your groups</p>
              <p className="text-sm sm:text-base text-slate-500">
                Groups you're a member of
              </p>
            </div>

            <GroupFrom
              open={open}
              setOpen={setOpen}
              handleSubmit={handleSubmit}
              reset={reset}
              register={register}
              errors={errors}
            />
          </div>

          <div className="mt-6 sm:mt-8 flex flex-col gap-4">
            {isLoading && <p className="text-slate-500">Loading groups...</p>}
            {isError && <p className="text-red-500">Failed to load groups.</p>}

            {groups && groups.length === 0 && (
              <p className="text-slate-500">
                You're not in any groups yet. Create one to get started.
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 py-6 sm:py-8 lg:py-10">
              {groups?.map((group) => (
                <GroupCard
                  key={group.id}
                  id={group.id}
                  title={group.group_name}
                  description={group.description}
                  image={group.group_photo}
                />
              ))}
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Groups;
