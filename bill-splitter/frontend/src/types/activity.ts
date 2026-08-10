export interface ActivityEntry {
  id: number;
  group: number;
  user_name: string;
  action_type: string;
  reference_id: number | null;
  description: string;
  created_at: string;
}

export interface ActivityTabProps {
  groupId: string;
}
