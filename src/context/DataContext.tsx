import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Category, Subcategory, Product, QRCode } from '../types';
import { mockCategories, mockSubcategories, mockProducts, mockQRCodes } from '../data/mockData';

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
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [subcategories, setSubcategories] = useState<Subcategory[]>(mockSubcategories);
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [qrCodes, setQRCodes] = useState<QRCode[]>(mockQRCodes);

  useEffect(() => {
    const savedCategories = localStorage.getItem('categories');
    const savedSubcategories = localStorage.getItem('subcategories');
    const savedProducts = localStorage.getItem('products');
    const savedQRCodes = localStorage.getItem('qrCodes');

    if (savedCategories) setCategories(JSON.parse(savedCategories));
    else localStorage.setItem('categories', JSON.stringify(mockCategories));

    if (savedSubcategories) setSubcategories(JSON.parse(savedSubcategories));
    else localStorage.setItem('subcategories', JSON.stringify(mockSubcategories));

    if (savedProducts) setProducts(JSON.parse(savedProducts));
    else localStorage.setItem('products', JSON.stringify(mockProducts));

    if (savedQRCodes) setQRCodes(JSON.parse(savedQRCodes));
    else localStorage.setItem('qrCodes', JSON.stringify(mockQRCodes));
  }, []);

  const saveToStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const addCategory = (categoryData: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newCategory: Category = {
      ...categoryData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const updated = [...categories, newCategory];
    setCategories(updated);
    saveToStorage('categories', updated);
  };

  const updateCategory = (id: string, categoryData: Partial<Category>) => {
    const updated = categories.map(cat => 
      cat.id === id 
        ? { ...cat, ...categoryData, updatedAt: new Date() }
        : cat
    );
    setCategories(updated);
    saveToStorage('categories', updated);
  };

  const deleteCategory = (id: string) => {
    const updated = categories.filter(cat => cat.id !== id);
    setCategories(updated);
    saveToStorage('categories', updated);
    
    // Also delete related subcategories and products
    const updatedSubcategories = subcategories.filter(sub => sub.categoryId !== id);
    setSubcategories(updatedSubcategories);
    saveToStorage('subcategories', updatedSubcategories);
    
    const updatedProducts = products.filter(prod => prod.categoryId !== id);
    setProducts(updatedProducts);
    saveToStorage('products', updatedProducts);
  };

  const addSubcategory = (subcategoryData: Omit<Subcategory, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newSubcategory: Subcategory = {
      ...subcategoryData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const updated = [...subcategories, newSubcategory];
    setSubcategories(updated);
    saveToStorage('subcategories', updated);
  };

  const updateSubcategory = (id: string, subcategoryData: Partial<Subcategory>) => {
    const updated = subcategories.map(sub => 
      sub.id === id 
        ? { ...sub, ...subcategoryData, updatedAt: new Date() }
        : sub
    );
    setSubcategories(updated);
    saveToStorage('subcategories', updated);
  };

  const deleteSubcategory = (id: string) => {
    const updated = subcategories.filter(sub => sub.id !== id);
    setSubcategories(updated);
    saveToStorage('subcategories', updated);
    
    // Also delete related products
    const updatedProducts = products.filter(prod => prod.subcategoryId !== id);
    setProducts(updatedProducts);
    saveToStorage('products', updatedProducts);
  };

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const updated = [...products, newProduct];
    setProducts(updated);
    saveToStorage('products', updated);
  };

  const updateProduct = (id: string, productData: Partial<Product>) => {
    const updated = products.map(prod => 
      prod.id === id 
        ? { ...prod, ...productData, updatedAt: new Date() }
        : prod
    );
    setProducts(updated);
    saveToStorage('products', updated);
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter(prod => prod.id !== id);
    setProducts(updated);
    saveToStorage('products', updated);
  };

  const addQRCode = (qrCodeData: Omit<QRCode, 'id'>) => {
    const newQRCode: QRCode = {
      ...qrCodeData,
      id: Date.now().toString()
    };
    const updated = [...qrCodes, newQRCode];
    setQRCodes(updated);
    saveToStorage('qrCodes', updated);
  };

  const updateQRCode = (id: string, qrCodeData: Partial<QRCode>) => {
    const updated = qrCodes.map(qr => 
      qr.id === id ? { ...qr, ...qrCodeData } : qr
    );
    setQRCodes(updated);
    saveToStorage('qrCodes', updated);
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