import MenuBar from "@/components/shared/MenuBar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import { useProfile, useUpdateProfile } from "@/hooks/useAuth";

import ProfileForm from "./ProfileForm";
import ChangePasswordForm from "./ChangePasswordForm";

const Profile = () => {
  const { data: user } = useProfile();
  const updateProfile = useUpdateProfile();

  return (
    <SidebarProvider>
      <MenuBar />

      <SidebarInset>
        <header className="flex items-center gap-3 border-b px-4 py-3 md:hidden">
          <SidebarTrigger />
          <p className="font-medium">Profile</p>
        </header>

        <div className="w-full max-w-xl mx-auto px-4 sm:px-6 mt-6 sm:mt-12 pb-12 flex flex-col gap-6 sm:gap-8">
          <div>
            <p className="text-2xl sm:text-3xl font-semibold">Profile</p>
            <p className="text-sm sm:text-base text-slate-500">
              Manage your account details.
            </p>
          </div>

          {user && (
            <ProfileForm
              key={user.id}
              user={user}
              updateProfile={updateProfile}
            />
          )}

          <ChangePasswordForm />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Profile;
