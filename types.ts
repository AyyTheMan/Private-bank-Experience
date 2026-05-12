export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Artist' | 'Patron' | 'Gallery';
  avatarUrl: string;
}

export interface Transaction {
  id: string;
  date: string;
  title: string;
  category: 'Materials' | 'Sales' | 'Grants' | 'Lifestyle';
  amount: number;
  status: 'Completed' | 'Pending';
  merchantIcon?: string;
}

export interface Asset {
  id: string;
  name: string;
  value: number;
  type: 'Physical Art' | 'Digital NFT' | 'Stock' | 'Cash';
  image?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
