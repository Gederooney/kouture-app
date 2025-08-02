export interface CustomSize {
  id: string;
  name: string;
  measurements: {
    chest?: number;
    waist?: number;
    hips?: number;
    shoulders?: number;
    length?: number;
    sleeves?: number;
    inseam?: number;
  };
}

export interface Product {
  id: string;
  title: string;
  description: string;
  handle: string;
  status: 'draft' | 'published';
  images: ProductImage[];
  options: ProductOption[];
  variants: ProductVariant[];
  collection_id?: string;
  categories: Category[];
  customizable: boolean;
  tailoring_time: number; // in days
}

export interface ProductImage {
  id: string;
  url: string;
  alt?: string;
  rank: number;
}

export interface ProductOption {
  id: string;
  title: string;
  product_id: string;
  values: string[];
}

export interface ProductVariant {
  id: string;
  title: string;
  product_id: string;
  sku?: string;
  barcode?: string;
  ean?: string;
  upc?: string;
  inventory_quantity: number;
  allow_backorder: boolean;
  manage_inventory: boolean;
  weight?: number;
  length?: number;
  height?: number;
  width?: number;
  origin_country?: string;
  hs_code?: string;
  mid_code?: string;
  material?: string;
  prices: Price[];
  options: {
    option_id: string;
    value: string;
  }[];
}

export interface Price {
  id: string;
  variant_id: string;
  currency_code: string;
  amount: number;
  min_quantity?: number;
  max_quantity?: number;
}

export interface Category {
  id: string;
  name: string;
  handle: string;
  parent_category_id?: string;
  rank: number;
}

export interface User {
  id: string;
  email: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  has_account: boolean;
  created_at: string;
  updated_at: string;
  metadata?: Record<string, any>;
}

export interface Address {
  id: string;
  customer_id?: string;
  company?: string;
  first_name?: string;
  last_name?: string;
  address_1?: string;
  address_2?: string;
  city?: string;
  country_code?: string;
  province?: string;
  postal_code?: string;
  phone?: string;
}

export interface Order {
  id: string;
  status: OrderStatus;
  display_id: number;
  cart_id?: string;
  customer_id: string;
  email: string;
  billing_address_id?: string;
  shipping_address_id?: string;
  region_id: string;
  currency_code: string;
  tax_rate?: number;
  draft_order_id?: string;
  items: LineItem[];
  shipping_methods: ShippingMethod[];
  payments: Payment[];
  fulfillments: Fulfillment[];
  returns: Return[];
  claims: ClaimOrder[];
  swaps: Swap[];
  total: number;
  subtotal: number;
  paid_total: number;
  refunded_total: number;
  shipping_total: number;
  tax_total: number;
  discount_total: number;
  created_at: string;
  updated_at: string;
  metadata?: Record<string, any>;
  tailoring_status?: TailoringStatus;
}

export type OrderStatus = 
  | 'pending'
  | 'completed'
  | 'archived'
  | 'canceled'
  | 'requires_action';

export type TailoringStatus = 
  | 'pending'
  | 'measuring'
  | 'cutting'
  | 'sewing'
  | 'finishing'
  | 'quality_check'
  | 'ready'
  | 'shipped';

export interface LineItem {
  id: string;
  order_id?: string;
  cart_id?: string;
  title: string;
  description?: string;
  thumbnail?: string;
  variant_id: string;
  product_id?: string;
  quantity: number;
  unit_price: number;
  total: number;
  metadata?: Record<string, any>;
  custom_measurements?: CustomSize;
}

export interface ShippingMethod {
  id: string;
  shipping_option_id: string;
  order_id?: string;
  cart_id?: string;
  price: number;
  data?: Record<string, any>;
}

export interface Payment {
  id: string;
  amount: number;
  currency_code: string;
  amount_refunded: number;
  provider_id: string;
  data?: Record<string, any>;
  captured_at?: string;
  canceled_at?: string;
  created_at: string;
  updated_at: string;
}

export interface Fulfillment {
  id: string;
  order_id: string;
  provider_id: string;
  items: FulfillmentItem[];
  tracking_numbers: string[];
  data?: Record<string, any>;
  shipped_at?: string;
  canceled_at?: string;
  created_at: string;
  updated_at: string;
}

export interface FulfillmentItem {
  item_id: string;
  quantity: number;
}

export interface Return {
  id: string;
  order_id: string;
  items: ReturnItem[];
  status: 'requested' | 'received' | 'requires_action' | 'canceled';
  refund_amount?: number;
  received_at?: string;
  created_at: string;
  updated_at: string;
}

export interface ReturnItem {
  item_id: string;
  quantity: number;
  reason_id?: string;
  note?: string;
}

export interface ClaimOrder {
  id: string;
  type: 'refund' | 'replace';
  order_id: string;
  return_order?: Return;
  additional_items: LineItem[];
  created_at: string;
  updated_at: string;
}

export interface Swap {
  id: string;
  order_id: string;
  return_order?: Return;
  additional_items: LineItem[];
  created_at: string;
  updated_at: string;
}