import type { OrderItemRequest, OrderItemResponse, OrderStatus } from "../orderItem/orderItemTypes";

export interface CreateOrderRequest {
  tabId?: number;
  items?: OrderItemRequest[];
}

export interface OrderRequest {
  tabId?: number;
}

export interface OrderResponse {
  id: number;
  tabId: number;
  items: OrderItemResponse[];
  createdAt: string;
  delivered: boolean;
  deliveredAt: string | null;
  tableCode: string | null;
  tableNumber?: number | null;
  tabClosed: boolean | null;
  status: OrderStatus;
  subtotal?: number;
  serviceFeeRate?: number;
  serviceFeeAmount?: number;
  discountBase?: number;
  discountRate?: number;
  discountAmount?: number;
  totalValue?: number;
}

export interface KitchenOrderPage {
  content: OrderResponse[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}
