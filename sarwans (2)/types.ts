
export type ModuleType = 'home' | 'jobs' | 'services' | 'grocery' | 'song-ai' | 'assistant' | 'community' | 'admin';

export interface Transaction {
  id: string;
  amount: number;
  type: string;
  date: string;
  status: 'Success' | 'Pending';
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  isFeatured: boolean;
  type: string;
}

export interface LocalService {
  id: string;
  name: string;
  category: string;
  rating: number;
  contact: string;
  description: string;
}

export interface GroceryItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface Message {
  role: 'user' | 'model' | 'community';
  text: string;
  user?: string;
  timestamp?: number;
}

export interface PricingPlan {
  name: string;
  price: number;
  description: string;
}

export interface PaymentSuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

export interface BannerAd {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  buttonText: string;
  action: 'booking' | 'whatsapp' | 'module';
  targetModule?: ModuleType;
  badge?: string;
}
