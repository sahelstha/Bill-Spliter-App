export interface Settlement {
  id: number;
  group: number;
  paid_by: number;
  paid_to: number;
  amount: string;
  settled_at: string;
}

export interface CreateSettlementRequest {
  group: number;
  paid_to: number;
  amount: string;
}
