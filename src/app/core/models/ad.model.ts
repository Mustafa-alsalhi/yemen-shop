export interface Ad {
  id: number;
  title: string;
  description: string;
  price: number;
  negotiable: boolean;
  city: string;
  category: string;
  subCategory?: string;
  publisherName: string;
  publisherType: 'individual' | 'establishment';
  image: string;
  timeAgo: string;
  viewsCount: number;
  isFeatured: boolean;
  isFavorite: boolean;
}
