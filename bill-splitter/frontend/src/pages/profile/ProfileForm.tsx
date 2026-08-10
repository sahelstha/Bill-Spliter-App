import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { getErrorMessage } from "@/components/shared/handleErrorMessage";
import type { User } from "@/types/auth";
import { toast } from "sonner";

interface ProfileFormProps {
  user: User;
  updateProfile: ReturnType<typeof import("@/hooks/useAuth").useUpdateProfile>;
}

const ProfileForm = ({ user, updateProfile }: ProfileFormProps) => {
  const [firstName, setFirstName] = useState(user.first_name || "");
  const [lastName, setLastName] = useState(user.last_name || "");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [profileError, setProfileError] = useState("");
  const [profileSuccess, setProfileSuccess] = useState("");

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError("");
    setProfileSuccess("");

    const formData = new FormData();
    formData.append("first_name", firstName);
    formData.append("last_name", lastName);
    if (photoFile) formData.append("profile_picture", photoFile);

    updateProfile.mutate(formData, {
      onSuccess: () => {
        setProfileSuccess("Profile updated successfully.");
        toast.success("Profile updated successfully.");
      },
      onError: (error) => {
        setProfileError(getErrorMessage(error, "Failed to update profile."));
        toast.error(getErrorMessage(error, "Failed to update profile."));
      },
    });
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleProfileSubmit} className="flex flex-col gap-4">
        <div className="flex items-center gap-4">
          <img
            src={
              photoFile
                ? URL.createObjectURL(photoFile)
                : user.profile_picture
                  ? `${import.meta.env.VITE_API_BACKEND_URL}${user.profile_picture}`
                  : "https://placehold.net/avatar.svg"
            }
            className="w-20 h-20 rounded-full object-cover border"
            alt="Profile"
          />
          <div>
            <Label
              htmlFor="photo"
              className="cursor-pointer text-sm text-blue-600 hover:underline"
            >
              Change photo
            </Label>
            <Input
              id="photo"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
            />
          </div>
        </div>

        <div className="grid grid-row-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="first_name">First name</Label>
            <Input
              id="first_name"
              value={firstName}
              className="h-10 shadow-sm"
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="last_name">Last name</Label>
            <Input
              id="last_name"
              value={lastName}
              className="h-10 shadow-sm"
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-2">
          <Label>Email</Label>
          <Input
            className="h-10 shadow-sm hover:cursor-not-allowed text-gray-500 bg-gray-50"
            value={user.email || ""}
            readOnly
          />
        </div>

        {profileError && <p className="text-red-500 text-sm">{profileError}</p>}
        {profileSuccess && (
          <p className="text-green-600 text-sm">{profileSuccess}</p>
        )}

        <Button
          variant="hisab_kitab_btn"
          type="submit"
          disabled={updateProfile.isPending}
          className="p-5"
        >
          {updateProfile.isPending ? "Saving..." : "Save changes"}
        </Button>
      </form>
    </Card>
  );
};

export default ProfileForm;
