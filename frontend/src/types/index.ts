export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
}

export interface Category {
  id: string;
  name: string;
  nameRu: string;
  slug: string;
  description?: string;
  _count?: {
    videos: number;
  };
  videos?: Video[];
}

export interface Video {
  id: string;
  title: string;
  description?: string;
  url: string;
  thumbnail?: string;
  duration?: number;
  views: number;
  categoryId: string;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface AuthResponse {
  access_token: string;
  user: User;
}
