export interface Group {
  id: number;
  group_name: string;
  description: string;
  group_photo: string | null;
  created_by: number;
  created_at: string;
  updated_at: string;
}

export interface CreateGroupRequest {
  group_name: string;
  description?: string;
  group_photo?: FileList;
}

export type UpdateGroupRequest = Partial<CreateGroupRequest>;

export interface GroupMember {
  id: number;
  group: number;
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: "admin" | "member";
  joined_at: string;
}

export interface UserLookUpResult {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
}
export interface GroupProps {
  id: number;
  title: string;
  description: string;
  image: string | null;
}

export interface GroupHeroProps {
  groupId: string;
}

export interface MembersTabProps {
  groupId: string;
}

export interface MemberToRemove {
  userId: string;
  name: string;
}
