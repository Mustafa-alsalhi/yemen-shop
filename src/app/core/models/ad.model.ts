export interface Ad {
  id: number;
  title: string;
  description: string;
  price: number;
  negotiable: boolean;
  city: string;
  category: string;
<<<<<<< HEAD
=======
  subCategory?: string;
>>>>>>> 94eac2ca86c4ff36019c94e3502d726fe7f717e7
  publisherName: string;
  publisherType: 'individual' | 'establishment';
  image: string;
  timeAgo: string;
  viewsCount: number;
  isFeatured: boolean;
  isFavorite: boolean;
}
