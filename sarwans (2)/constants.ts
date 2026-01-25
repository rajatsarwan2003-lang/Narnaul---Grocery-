
import { PricingPlan, Job, LocalService, GroceryItem, BannerAd } from './types';

export const APP_NAME = "Sarwans";
export const FOUNDER = "Rajat Sarwan";
export const OWNER_CREDIT = "Rajat Sarwan: संस्थापक और मालिक (Founder and Owner)";
export const RAZORPAY_KEY_ID = "rzp_live_S7Q4JSNVUKOxy4";

export const PRICING: Record<string, PricingPlan> = {
  SONG_AI: { name: "AI Song Creation", price: 200, description: "Professional AI-generated song lyrics and composition." },
  SERVICE_LISTING: { name: "Expert Listing", price: 200, description: "List your service in the Sarwans directory." },
  JOB_FEATURING: { name: "Featured Job/Product", price: 300, description: "Highlight your post on the front page." },
  BANNER_AD: { name: "Weekly Banner Ad", price: 1000, description: "Front page banner advertisement for 7 days." }
};

export const MOCK_JOBS: Job[] = [
  { id: '1', title: 'Delivery Executive', company: 'Sarwans Logistics', location: 'Narnaul', salary: '₹15,000 - ₹20,000', isFeatured: true, type: 'Full-time' },
  { id: '2', title: 'Retail Manager', company: 'Narnaul Mart', location: 'Narnaul', salary: '₹25,000+', isFeatured: false, type: 'Full-time' },
  { id: '3', title: 'Junior Accountant', company: 'Sarwan FinServ', location: 'Remote', salary: '₹18,000', isFeatured: true, type: 'Part-time' },
];

export const MOCK_SERVICES: LocalService[] = [
  { id: 's1', name: 'Sharma Plumbers', category: 'Plumbing', rating: 4.8, contact: '+919876543210', description: 'Expert plumbing solutions for homes and offices.' },
  { id: 's2', name: 'Gupta Electricians', category: 'Electrical', rating: 4.5, contact: '+919123456789', description: '24/7 electrical repair and installation.' },
  { id: 's3', name: 'Sarwan Tutors', category: 'Education', rating: 5.0, contact: '+918888888888', description: 'Personalized home tuition for all subjects.' },
];

export const MOCK_GROCERY: GroceryItem[] = [
  { id: 'g1', name: 'Organic Milk 1L', price: 65, category: 'Dairy', image: 'https://picsum.photos/seed/milk/200/200' },
  { id: 'g2', name: 'Wheat Flour (Aata) 5kg', price: 180, category: 'Grains', image: 'https://picsum.photos/seed/flour/200/200' },
  { id: 'g3', name: 'Fresh Tomatoes 1kg', price: 40, category: 'Vegetables', image: 'https://picsum.photos/seed/tomato/200/200' },
  { id: 'g4', name: 'Sunfeast Biscuits', price: 30, category: 'Snacks', image: 'https://picsum.photos/seed/biscuits/200/200' },
];

export const MOCK_BANNERS: BannerAd[] = [
  {
    id: 'b1',
    title: 'Elevate Your Narnaul Brand',
    subtitle: 'Power Up Your Business',
    description: `The #1 spot to reach Narnaul citizens. Get featured on the main screen for ₹${PRICING.BANNER_AD.price}/week.`,
    image: 'https://picsum.photos/seed/narnaul-brand/1600/800',
    buttonText: 'BOOK BANNER AD',
    action: 'booking',
    badge: 'NARNAUL BUSINESS HUB'
  },
  {
    id: 'b2',
    title: 'Expert Local Services',
    subtitle: 'Trusted by Thousands',
    description: 'Find the best plumbers, tutors, and electricians in Narnaul instantly.',
    image: 'https://picsum.photos/seed/narnaul-service/1600/800',
    buttonText: 'EXPLORE SERVICES',
    action: 'module',
    targetModule: 'services',
    badge: 'TOP EXPERTS'
  },
  {
    id: 'b3',
    title: '24/7 Grocery Delivery',
    subtitle: 'Fresh Essentials Fast',
    description: 'Order fresh milk, vegetables, and daily needs at your doorstep anytime.',
    image: 'https://picsum.photos/seed/narnaul-grocery/1600/800',
    buttonText: 'SHOP NOW',
    action: 'module',
    targetModule: 'grocery',
    badge: 'ALWAYS OPEN'
  },
  {
    id: 'b4',
    title: 'Business Inquiries',
    subtitle: 'Partner with Sarwans',
    description: 'Discuss expansion, partnership, or bulk orders directly with the founder.',
    image: 'https://picsum.photos/seed/narnaul-founder/1600/800',
    buttonText: 'WHATSAPP RAJAT',
    action: 'whatsapp',
    badge: 'FOUNDER CONNECT'
  }
];
