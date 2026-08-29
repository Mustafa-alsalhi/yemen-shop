export interface LostFoundUser {
  id: string | number;
  name: string;
  avatar: string;
  phone?: string;
  email?: string;
}

export interface LostFoundItem {
  id: number;
  type: 'lost' | 'found';
  title: string;
  description: string;
  category: string;
  subCategory?: string;
  images: string[];
  city: string;
  area?: string;
  latitude?: number;
  longitude?: number;
  date: string;
  time?: string;
  color?: string;
  brand?: string;
  model?: string;
  status: 'active' | 'matched' | 'recovered' | 'closed';
  user?: LostFoundUser;
}

export interface LostFoundCategory {
  id: string;
  name: string;
  icon: string;
}
