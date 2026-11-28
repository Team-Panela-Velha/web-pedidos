export interface ExtraRequest {
  name?: string;
  price?: number;
}

export interface ExtraResponse {
  id: number;
  name: string;
  price: number;
  quantity?: number;
}
