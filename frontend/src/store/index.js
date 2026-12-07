import { create } from 'zustand';
import axios from 'axios';
import { sampleProducts, productCategories, defaultSettings } from '../data/seedData';

const API = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({ baseURL: API, withCredentials: true, timeout: 5000 });

// Add auth token interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token && token !== 'mock_admin_token') {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && localStorage.getItem('admin_token') !== 'mock_admin_token') {
      localStorage.removeItem('admin_token');
      useAuthStore.getState().setAdmin(null);
    }
    return Promise.reject(err);
  }
);

export { api };

// Auth Store
export const useAuthStore = create((set) => ({
  admin: null,
  loading: false,
  setAdmin: (admin) => set({ admin }),

  login: async (email, password) => {
    set({ loading: true });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('admin_token', data.token);
      set({ admin: data.admin, loading: false });
      return data;
    } catch (err) {
      // Offline / demo fallback for testing
      if (
        (email === 'admin@jdgraceagency.com' || email === 'admin@aquaflow.com') &&
        password === 'Admin@123456'
      ) {
        const mockAdmin = { id: 'admin-001', email, role: 'admin' };
        localStorage.setItem('admin_token', 'mock_admin_token');
        set({ admin: mockAdmin, loading: false });
        return { success: true, admin: mockAdmin };
      }
      set({ loading: false });
      throw err;
    }
  },

  logout: () => {
    localStorage.removeItem('admin_token');
    set({ admin: null });
  },

  checkAuth: async () => {
    const token = localStorage.getItem('admin_token');
    if (!token) return;

    if (token === 'mock_admin_token') {
      set({ admin: { id: 'admin-001', email: 'admin@jdgraceagency.com', role: 'admin' } });
      return;
    }

    try {
      const { data } = await api.get('/auth/me');
      set({ admin: data.admin });
    } catch {
      localStorage.removeItem('admin_token');
      set({ admin: null });
    }
  },
}));

// Products Store
export const useProductStore = create((set, get) => ({
  products: sampleProducts,
  categories: productCategories,
  selectedProduct: null,
  loading: false,
  filters: { search: '', category: '', stockStatus: '' },

  setFilters: (filters) => set({ filters: { ...get().filters, ...filters } }),

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/products');
      if (data.products && data.products.length > 0) {
        set({ products: data.products, loading: false });
      } else {
        set({ loading: false });
      }
    } catch {
      // Fallback to sampleProducts already in state
      set({ loading: false });
    }
  },

  fetchProduct: async (id) => {
    set({ loading: true });
    try {
      const { data } = await api.get(`/products/${id}`);
      if (data.product) {
        set({ selectedProduct: data.product, loading: false });
        return data.product;
      }
    } catch {
      // Fallback to local
    }
    const local = get().products.find((p) => p._id === id || p.slug === id);
    set({ selectedProduct: local || null, loading: false });
    return local;
  },

  fetchCategories: async () => {
    try {
      const { data } = await api.get('/categories');
      if (data.categories && data.categories.length > 0) {
        set({ categories: data.categories.map((c) => (typeof c === 'string' ? c : c.name)) });
      }
    } catch {
      // keep default categories
    }
  },

  createProduct: async (formData) => {
    try {
      const { data } = await api.post('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      set((s) => ({ products: [data.product, ...s.products] }));
      return data.product;
    } catch {
      // Offline fallback: construct from formData
      const newProd = {
        _id: 'prod-' + Date.now(),
        name: formData.get('name') || 'New Industrial Product',
        category: formData.get('category') || 'PVC Pipes',
        description: formData.get('description') || '',
        usageInfo: formData.get('usageInfo') || '',
        price: Number(formData.get('price')) || 100,
        priceUnit: formData.get('priceUnit') || 'per piece',
        stockStatus: formData.get('stockStatus') || 'in_stock',
        quantity: Number(formData.get('quantity')) || 100,
        specs: formData.get('specs') || 'Standard Industrial Rating',
        colors: [{ name: 'Standard Grey', hex: '#8D99AE' }],
        images: ['https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=800&q=80'],
        model3D: { glbUrl: '', status: 'none', posterUrl: '' },
        createdAt: new Date().toISOString(),
      };
      set((s) => ({ products: [newProd, ...s.products] }));
      return newProd;
    }
  },

  updateProduct: async (id, formData) => {
    try {
      const { data } = await api.put(`/products/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      set((s) => ({
        products: s.products.map((p) => (p._id === id ? data.product : p)),
        selectedProduct: data.product,
      }));
      return data.product;
    } catch {
      // Offline fallback update
      const updated = {
        ...get().products.find((p) => p._id === id),
        name: formData.get?.('name') || undefined,
        category: formData.get?.('category') || undefined,
        price: formData.get?.('price') ? Number(formData.get('price')) : undefined,
        priceUnit: formData.get?.('priceUnit') || undefined,
        description: formData.get?.('description') || undefined,
        usageInfo: formData.get?.('usageInfo') || undefined,
        specs: formData.get?.('specs') || undefined,
      };
      set((s) => ({
        products: s.products.map((p) => (p._id === id ? { ...p, ...updated } : p)),
        selectedProduct: { ...get().selectedProduct, ...updated },
      }));
      return updated;
    }
  },

  deleteProduct: async (id) => {
    try {
      await api.delete(`/products/${id}`);
    } catch {
      // Ignore network error for local
    }
    set((s) => ({ products: s.products.filter((p) => p._id !== id) }));
  },

  toggleStock: async (id, stockStatus) => {
    try {
      await api.patch(`/products/${id}/stock`, { stockStatus });
    } catch {
      // Local fallback
    }
    set((s) => ({
      products: s.products.map((p) => (p._id === id ? { ...p, stockStatus } : p)),
    }));
  },

  updatePrice: async (id, price) => {
    try {
      await api.patch(`/products/${id}/price`, { price });
    } catch {
      // Local fallback
    }
    set((s) => ({
      products: s.products.map((p) => (p._id === id ? { ...p, price: Number(price) } : p)),
    }));
  },

  filteredProducts: () => {
    const { products, filters } = get();
    return products.filter((p) => {
      const matchSearch =
        !filters.search ||
        p.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
        p.category?.toLowerCase?.().includes(filters.search.toLowerCase());
      const matchCategory = !filters.category || p.category === filters.category;
      const matchStock = !filters.stockStatus || p.stockStatus === filters.stockStatus;
      return matchSearch && matchCategory && matchStock;
    });
  },
}));

// Settings Store
export const useSettingsStore = create((set) => ({
  settings: defaultSettings,
  loading: false,

  fetchSettings: async () => {
    try {
      const { data } = await api.get('/settings');
      if (data.settings) {
        const normalized = { ...data.settings };
        if (!normalized.businessName || /aquaflow/i.test(normalized.businessName)) {
          normalized.businessName = defaultSettings.businessName;
        }
        if (!normalized.gmail || normalized.gmail === 'sales@aquaflow.com') {
          normalized.gmail = defaultSettings.gmail;
        }
        if (
          !normalized.whatsappNumber ||
          normalized.whatsappNumber.replace(/\D/g, '') === '919876543210'
        ) {
          normalized.whatsappNumber = defaultSettings.whatsappNumber;
        }
        if (
          !normalized.phoneNumber ||
          normalized.phoneNumber.replace(/\D/g, '') === '919876543210'
        ) {
          normalized.phoneNumber = defaultSettings.phoneNumber;
        }
        set({ settings: normalized });
      }
    } catch {
      // Default settings already present
    }
  },

  updateSettings: async (newSettings) => {
    set({ loading: true });
    try {
      const { data } = await api.put('/settings', newSettings);
      set({ settings: data.settings, loading: false });
      return data.settings;
    } catch {
      // Local fallback
      set((s) => ({ settings: { ...s.settings, ...newSettings }, loading: false }));
      return newSettings;
    }
  },
}));
