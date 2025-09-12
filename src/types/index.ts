export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  available: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
}

export interface Customer {
  name: string;
  phone: string;
  email: string;
  address: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    zipCode: string;
  };
}

export interface Order {
  id: string;
  customer: Customer;
  items: CartItem[];
  total: number;
  deliveryMethod: 'delivery' | 'pickup';
  paymentMethod: 'cash' | 'card' | 'pix';
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivered';
  createdAt: Date;
}

export type Category = 'coxinha' | 'pastel' | 'esfiha' | 'empada' | 'pao-de-acucar' | 'outros';