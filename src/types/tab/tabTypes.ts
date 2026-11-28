export interface StartTabRequest {
  tableCode?: string;
}

export interface TabRequest {
  totalValue?: number;
  tableId?: number;
}

export interface TabResponse {
  id: number;
  totalValue: number;
  subtotal: number;
  serviceFeeRate: number;
  serviceFeeAmount: number;
  discountBase: number;
  discountRate: number;
  discountAmount: number;
  closed: boolean;
  tableId: number;
  tableCode: string;
  tableNumber?: number | null;
}
