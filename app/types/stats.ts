export interface DashboardStats {
  films: {
    total: number;
  };
  users: {
    total: number;
  };
  purchases: {
    total: number;
    pending: number;
    paid: number;
    failed: number;
  };
  revenue: {
    total: number; // en centimes
  };
  timestamp: string; // ISO date
}