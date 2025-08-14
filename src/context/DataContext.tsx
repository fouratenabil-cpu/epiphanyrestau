import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Category, Subcategory, Product, QRCode } from '../types';
import { categoriesAPI, subcategoriesAPI, productsAPI, qrCodesAPI } from '../services/api';
import { migrateData } from '../services/migration';

interface DataContextType {
  categories: Category[];
  subcategories: Subcategory[];
  products: Product[];
  qrCodes: QRCode[];
  addCategory: (category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCategory: (id: string, category: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  addSubcategory: (subcategory: Omit<Subcategory, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateSubcategory: (id: string, subcategory: Partial<Subcategory>) => void;
  deleteSubcategory: (id: string) => void;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addQRCode: (qrCode: Omit<QRCode, 'id'>) => void;
  updateQRCode: (id: string, qrCode: Partial<QRCode>) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [subcategories, setSubcategories] = useState<Subcategory[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [qrCodes, setQRCodes] = useState<QRCode[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeData = async () => {
      try {
        // Run migration first
        await migrateData();
        
        // Load data from database
        await loadAllData();
      } catch (error) {
        console.error('Failed to initialize data:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, []);

  const loadAllData = async () => {
    try {
      const [categoriesData, subcategoriesData, productsData, qrCodeData] = await Promise.all([
        categoriesAPI.getAll(),
        subcategoriesAPI.getAll(),
        productsAPI.getAll(),
        qrCodesAPI.get()
      ]);

      setCategories(categoriesData);
      setSubcategories(subcategoriesData);
      setProducts(productsData);
      setQRCodes(qrCodeData ? [qrCodeData] : []);
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const addCategory = async (categoryData: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newCategory = await categoriesAPI.create(categoryData);
      setCategories(prev => [...prev, newCategory]);
    } catch (error) {
      console.error('Failed to add category:', error);
      throw error;
    }
  };

  const updateCategory = async (id: string, categoryData: Partial<Category>) => {
    try {
      const updatedCategory = await categoriesAPI.update(id, categoryData);
      setCategories(prev => prev.map(cat => cat.id === id ? updatedCategory : cat));
    } catch (error) {
      console.error('Failed to update category:', error);
      throw error;
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      await categoriesAPI.delete(id);
      setCategories(prev => prev.filter(cat => cat.id !== id));
      // Database cascade will handle related subcategories and products
      setSubcategories(prev => prev.filter(sub => sub.categoryId !== id));
      setProducts(prev => prev.filter(prod => prod.categoryId !== id));
    } catch (error) {
      console.error('Failed to delete category:', error);
      throw error;
    }
  };

  const addSubcategory = async (subcategoryData: Omit<Subcategory, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newSubcategory = await subcategoriesAPI.create(subcategoryData);
      setSubcategories(prev => [...prev, newSubcategory]);
    } catch (error) {
      console.error('Failed to add subcategory:', error);
      throw error;
    }
  };

  const updateSubcategory = async (id: string, subcategoryData: Partial<Subcategory>) => {
    try {
      const updatedSubcategory = await subcategoriesAPI.update(id, subcategoryData);
      setSubcategories(prev => prev.map(sub => sub.id === id ? updatedSubcategory : sub));
    } catch (error) {
      console.error('Failed to update subcategory:', error);
      throw error;
    }
  };

  const deleteSubcategory = async (id: string) => {
    try {
      await subcategoriesAPI.delete(id);
      setSubcategories(prev => prev.filter(sub => sub.id !== id));
      // Database cascade will handle related products
      setProducts(prev => prev.filter(prod => prod.subcategoryId !== id));
    } catch (error) {
      console.error('Failed to delete subcategory:', error);
      throw error;
    }
  };

  const addProduct = async (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newProduct = await productsAPI.create(productData);
      setProducts(prev => [...prev, newProduct]);
    } catch (error) {
      console.error('Failed to add product:', error);
      throw error;
    }
  };

  const updateProduct = async (id: string, productData: Partial<Product>) => {
    try {
      const updatedProduct = await productsAPI.update(id, productData);
      setProducts(prev => prev.map(prod => prod.id === id ? updatedProduct : prod));
    } catch (error) {
      console.error('Failed to update product:', error);
      throw error;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await productsAPI.delete(id);
      setProducts(prev => prev.filter(prod => prod.id !== id));
    } catch (error) {
      console.error('Failed to delete product:', error);
      throw error;
    }
  };

  const addQRCode = async (qrCodeData: Omit<QRCode, 'id'>) => {
    try {
      const newQRCode = await qrCodesAPI.createOrUpdate(qrCodeData.url);
      setQRCodes([newQRCode]);
    } catch (error) {
      console.error('Failed to add QR code:', error);
      throw error;
    }
  };

  const updateQRCode = async (id: string, qrCodeData: Partial<QRCode>) => {
    try {
      if (qrCodeData.url) {
        const updatedQRCode = await qrCodesAPI.createOrUpdate(qrCodeData.url);
        setQRCodes([updatedQRCode]);
      }
    } catch (error) {
      console.error('Failed to update QR code:', error);
      throw error;
    }
  };

  const value: DataContextType = {
    categories,
    subcategories,
    products,
    qrCodes,
    addCategory,
    updateCategory,
    deleteCategory,
    addSubcategory,
    updateSubcategory,
    deleteSubcategory,
    addProduct,
    updateProduct,
    deleteProduct,
    addQRCode,
    updateQRCode
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};