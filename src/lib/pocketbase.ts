import PocketBase from 'pocketbase';

// PocketBase instance - configure your URL here
const pb = new PocketBase(import.meta.env.VITE_POCKETBASE_URL || 'http://127.0.0.1:8090');

// Enable auto cancellation
pb.autoCancellation(false);

export default pb;

// Types for our collections
export interface Cupcake {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  available: boolean;
  created: string;
  updated: string;
}

export interface CartItem {
  id: string;
  user: string;
  cupcake: string;
  quantity: number;
  expand?: {
    cupcake?: Cupcake;
  };
}

export interface Order {
  id: string;
  user: string;
  items: string[];
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered';
  payment_method: string;
  created: string;
  updated: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}
