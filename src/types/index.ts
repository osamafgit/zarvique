export interface ProductOption {
  id: string;
  name: string;
  size: string;
  price: number;
  originalPrice: number;
  savingsPct: number;
  isPopular?: boolean;
  description: string;
}

export interface ProductConfig {
  name: string;
  tagline: string;
  brand: string;
  location: string;
  whatsappNumber: string;
  whatsappFormatted: string;
  deliveryCharge: number;
  freeDeliveryThreshold: number;
  currencySymbol: string;
  currencyCode: string;
  defaultPrice: number;
  defaultOriginalPrice: number;
  options: ProductOption[];
  description: string;
  trustPoints: string[];
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  highlight: string;
}

export interface IngredientItem {
  id: string;
  name: string;
  urduName?: string;
  shortDesc: string;
  fullDesc: string;
  benefits: string[];
  iconName: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  verified: boolean;
  comment: string;
  recommended: boolean;
}

export interface CartItem {
  optionId: string;
  name: string;
  size: string;
  price: number;
  quantity: number;
}

export interface OrderPayload {
  customerName: string;
  phone: string;
  city: string;
  address: string;
  quantity: number;
  productOptionId: string;
  notes?: string;
  paymentMethod: 'COD' | 'WHATSAPP';
  promoCode?: string;
  totalAmount: number;
  discountAmount: number;
}

export interface OrderResponse {
  success: boolean;
  orderId: string;
  message: string;
  orderSummary: {
    customerName: string;
    phone: string;
    city: string;
    address: string;
    itemsCount: number;
    totalAmount: number;
    paymentMethod: string;
    createdAt: string;
  };
}
