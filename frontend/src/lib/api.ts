import axios from 'axios';
import type { Video, Category, Tag, PaginationResponse, AuthResponse } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const videosApi = {
  getAll: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    categoryId?: string;
    tagId?: string;
  }): Promise<PaginationResponse<Video>> => {
    const { data } = await api.get('/videos', { params });
    return data;
  },
  getById: async (id: string): Promise<Video> => {
    const { data } = await api.get(`/videos/${id}`);
    return data;
  },
  create: async (video: Partial<Video>): Promise<Video> => {
    const { data } = await api.post('/videos', video);
    return data;
  },
  update: async (id: string, video: Partial<Video>): Promise<Video> => {
    const { data } = await api.put(`/videos/${id}`, video);
    return data;
  },
  delete: async (id: string): Promise<void> => {
    await api.delete(`/videos/${id}`);
  },
};

export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    const { data } = await api.get('/categories');
    return data;
  },
  getById: async (id: string): Promise<Category> => {
    const { data } = await api.get(`/categories/${id}`);
    return data;
  },
  getBySlug: async (slug: string): Promise<Category> => {
    const { data } = await api.get(`/categories/slug/${slug}`);
    return data;
  },
};

export const tagsApi = {
  getAll: async (): Promise<Tag[]> => {
    const { data } = await api.get('/tags');
    return data;
  },
};

export const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
  },
  register: async (email: string, password: string, name: string): Promise<AuthResponse> => {
    const { data } = await api.post('/auth/register', { email, password, name });
    return data;
  },
};
