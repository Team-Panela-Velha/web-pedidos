import type { ExtraResponse } from "../extra/extraTypes";

export type OrderStatus = "RECEIVED" | "IN_PREPARATION" | "READY" | "DELIVERED" | "CANCELLED";

export interface OrderItemRequest {
  productId?: number;
  orderId?: number;
  quantity?: number;
  observation?: string;
  extras?: { extraId: number; quantity: number }[];
}

export interface OrderItemResponse {
  id: number;
  productId: number;
  productName: string;
  productImage: string;
  orderId: number;
  quantity: number;
  observation: string;
  unitPriceSnapshot: number;
  /** Item total including extras, computed by the API. */
  lineTotal?: number;
  status: OrderStatus;
  extras: ExtraResponse[];
}
