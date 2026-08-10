export interface MemberBalance {
  user_id: number;
  first_name: string;
  last_name: string;
  balance: number;
}

export interface SuggestedSettlement {
  from_id: number;
  from_name: string;
  to_id: number;
  to_name: string;
  amount: number;
}
