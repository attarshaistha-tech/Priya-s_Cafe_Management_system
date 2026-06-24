export interface SimCustomer {
  id: string;
  name: string;
  phone_number: string;
  email: string | null;
  total_orders: number;
  total_spending: number;
  loyalty_points: number;
  created_at: string;
}

export interface SimProduct {
  id: number;
  name: string;
  category: "beverage" | "food";
  price: number;
  is_available: boolean;
  is_deleted: boolean;
}

export interface SimOrder {
  id: number;
  customer_id: string | null;
  status: "Pending" | "Preparing" | "Ready" | "Completed" | "Cancelled";
  subtotal: number;
  gst_amount: number;
  grand_total: number;
  created_at: string;
  items: {
    product_id: number;
    product_name: string;
    quantity: number;
    unit_price: number;
  }[];
}

export interface SimInventoryItem {
  id: number;
  item_name: string;
  quantity: number;
  unit: string;
  low_stock_limit: number;
  supplier: string;
  cost_price: number;
}

export interface SimEmployee {
  id: number;
  employee_id: string;
  name: string;
  role: "Admin" | "Manager" | "Cashier";
  salary: number;
  joining_date: string;
  isClockedIn?: boolean;
  lastClockInTime?: string;
  totalShiftMinutes?: number;
}
