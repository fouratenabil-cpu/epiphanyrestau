import { supabase } from '../lib/supabase';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import type {
  DatabaseUser,
  DatabaseCategory,
  DatabaseSubcategory,
  DatabaseProduct,
  DatabaseExtra,
  DatabaseVerre,
  DatabaseQRCode
} from '../lib/supabase';
import type { User, Category, Subcategory, Product, Extra, Verre, QRCode } from '../types';

// Helper functions to convert between database and app types
const convertUser = (dbUser: DatabaseUser): User => ({
  id: dbUser.id,
  email: dbUser.email,
  username: dbUser.username,
  password: dbUser.password,
  role: dbUser.role,
  createdAt: new Date(dbUser.created_at),
  updatedAt: new Date(dbUser.updated_at)
});

const convertCategory = (dbCategory: DatabaseCategory): Category => ({
  id: dbCategory.id,
  name: dbCategory.name,
  imageUrl: dbCategory.image_url,
  createdAt: new Date(dbCategory.created_at),
  updatedAt: new Date(dbCategory.updated_at)
});

const convertSubcategory = (dbSubcategory: DatabaseSubcategory): Subcategory => ({
  id: dbSubcategory.id,
  categoryId: dbSubcategory.category_id,
  name: dbSubcategory.name,
  createdAt: new Date(dbSubcategory.created_at),
  updatedAt: new Date(dbSubcategory.updated_at)
});

const convertProduct = (dbProduct: DatabaseProduct, extras: Extra[] = [], verres: Verre[] = []): Product => ({
  id: dbProduct.id,
  title: dbProduct.title,
  imageUrl: dbProduct.image_url,
  price: dbProduct.price,
  description: dbProduct.description,
  categoryId: dbProduct.category_id,
  subcategoryId: dbProduct.subcategory_id,
  extras,
  verres,
  createdAt: new Date(dbProduct.created_at),
  updatedAt: new Date(dbProduct.updated_at)
});

const convertExtra = (dbExtra: DatabaseExtra): Extra => ({
  id: dbExtra.id,
  productId: dbExtra.product_id,
  name: dbExtra.name,
  price: dbExtra.price
});

const convertVerre = (dbVerre: DatabaseVerre): Verre => ({
  id: dbVerre.id,
  productId: dbVerre.product_id,
  name: dbVerre.name,
  price: dbVerre.price,
  quantity: dbVerre.quantity,
  unit: dbVerre.unit
});

const convertQRCode = (dbQRCode: DatabaseQRCode): QRCode => ({
  id: dbQRCode.id,
  url: dbQRCode.url,
  generatedAt: new Date(dbQRCode.generated_at),
  fileUrl: dbQRCode.file_url
});

// Auth API
export const authAPI = {
  async login(emailOrUsername: string, password: string): Promise<User | null> {
    const { data: users, error } = await supabase
      .from('users')
      .select('*')
      .or(`email.eq.${emailOrUsername},username.eq.${emailOrUsername}`);

    if (error || !users || users.length === 0) {
      return null;
    }

    const user = users[0];
    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return null;
    }

    return convertUser(user);
  },

  async register(email: string, username: string, password: string): Promise<User | null> {
    // Check if user already exists
    const { data: existingUsers } = await supabase
      .from('users')
      .select('id')
      .or(`email.eq.${email},username.eq.${username}`);

    if (existingUsers && existingUsers.length > 0) {
      return null;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const id = uuidv4();

    const { data, error } = await supabase
      .from('users')
      .insert({
        id,
        email,
        username,
        password: hashedPassword,
        role: 'admin'
      })
      .select()
      .single();

    if (error || !data) {
      return null;
    }

    return convertUser(data);
  }
};

// Categories API
export const categoriesAPI = {
  async getAll(): Promise<Category[]> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data?.map(convertCategory) || [];
  },

  async create(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>): Promise<Category> {
    const id = uuidv4();
    const { data, error } = await supabase
      .from('categories')
      .insert({
        id,
        name: category.name,
        image_url: category.imageUrl
      })
      .select()
      .single();

    if (error) throw error;
    return convertCategory(data);
  },

  async update(id: string, category: Partial<Category>): Promise<Category> {
    const updateData: any = { updated_at: new Date().toISOString() };
    if (category.name) updateData.name = category.name;
    if (category.imageUrl) updateData.image_url = category.imageUrl;

    const { data, error } = await supabase
      .from('categories')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return convertCategory(data);
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

// Subcategories API
export const subcategoriesAPI = {
  async getAll(): Promise<Subcategory[]> {
    const { data, error } = await supabase
      .from('subcategories')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data?.map(convertSubcategory) || [];
  },

  async create(subcategory: Omit<Subcategory, 'id' | 'createdAt' | 'updatedAt'>): Promise<Subcategory> {
    const id = uuidv4();
    const { data, error } = await supabase
      .from('subcategories')
      .insert({
        id,
        category_id: subcategory.categoryId,
        name: subcategory.name
      })
      .select()
      .single();

    if (error) throw error;
    return convertSubcategory(data);
  },

  async update(id: string, subcategory: Partial<Subcategory>): Promise<Subcategory> {
    const updateData: any = { updated_at: new Date().toISOString() };
    if (subcategory.name) updateData.name = subcategory.name;
    if (subcategory.categoryId) updateData.category_id = subcategory.categoryId;

    const { data, error } = await supabase
      .from('subcategories')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return convertSubcategory(data);
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('subcategories')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

// Products API
export const productsAPI = {
  async getAll(): Promise<Product[]> {
    const { data: products, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;
    if (!products) return [];

    // Get all extras and verres for these products
    const productIds = products.map(p => p.id);
    
    const { data: extras } = await supabase
      .from('extras')
      .select('*')
      .in('product_id', productIds);

    const { data: verres } = await supabase
      .from('verres')
      .select('*')
      .in('product_id', productIds);

    return products.map(product => {
      const productExtras = extras?.filter(e => e.product_id === product.id).map(convertExtra) || [];
      const productVerres = verres?.filter(v => v.product_id === product.id).map(convertVerre) || [];
      return convertProduct(product, productExtras, productVerres);
    });
  },

  async create(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
    const id = uuidv4();
    
    // Insert product
    const { data: productData, error: productError } = await supabase
      .from('products')
      .insert({
        id,
        title: product.title,
        image_url: product.imageUrl,
        price: product.price,
        description: product.description,
        category_id: product.categoryId,
        subcategory_id: product.subcategoryId
      })
      .select()
      .single();

    if (productError) throw productError;

    // Insert extras
    if (product.extras.length > 0) {
      const extrasData = product.extras.map(extra => ({
        id: uuidv4(),
        product_id: id,
        name: extra.name,
        price: extra.price
      }));

      const { error: extrasError } = await supabase
        .from('extras')
        .insert(extrasData);

      if (extrasError) throw extrasError;
    }

    // Insert verres
    if (product.verres.length > 0) {
      const verresData = product.verres.map(verre => ({
        id: uuidv4(),
        product_id: id,
        name: verre.name,
        price: verre.price,
        quantity: verre.quantity,
        unit: verre.unit
      }));

      const { error: verresError } = await supabase
        .from('verres')
        .insert(verresData);

      if (verresError) throw verresError;
    }

    return convertProduct(productData, product.extras, product.verres);
  },

  async update(id: string, product: Partial<Product>): Promise<Product> {
    const updateData: any = { updated_at: new Date().toISOString() };
    if (product.title) updateData.title = product.title;
    if (product.imageUrl) updateData.image_url = product.imageUrl;
    if (product.price !== undefined) updateData.price = product.price;
    if (product.description) updateData.description = product.description;
    if (product.categoryId) updateData.category_id = product.categoryId;
    if (product.subcategoryId) updateData.subcategory_id = product.subcategoryId;

    const { data: productData, error: productError } = await supabase
      .from('products')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (productError) throw productError;

    // Update extras if provided
    if (product.extras) {
      // Delete existing extras
      await supabase.from('extras').delete().eq('product_id', id);
      
      // Insert new extras
      if (product.extras.length > 0) {
        const extrasData = product.extras.map(extra => ({
          id: uuidv4(),
          product_id: id,
          name: extra.name,
          price: extra.price
        }));

        await supabase.from('extras').insert(extrasData);
      }
    }

    // Update verres if provided
    if (product.verres) {
      // Delete existing verres
      await supabase.from('verres').delete().eq('product_id', id);
      
      // Insert new verres
      if (product.verres.length > 0) {
        const verresData = product.verres.map(verre => ({
          id: uuidv4(),
          product_id: id,
          name: verre.name,
          price: verre.price,
          quantity: verre.quantity,
          unit: verre.unit
        }));

        await supabase.from('verres').insert(verresData);
      }
    }

    return convertProduct(productData, product.extras || [], product.verres || []);
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

// QR Codes API
export const qrCodesAPI = {
  async get(): Promise<QRCode | null> {
    const { data, error } = await supabase
      .from('qr_codes')
      .select('*')
      .order('generated_at', { ascending: false })
      .limit(1)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data ? convertQRCode(data) : null;
  },

  async createOrUpdate(url: string): Promise<QRCode> {
    // Delete existing QR codes (only one should exist)
    await supabase.from('qr_codes').delete().neq('id', '');

    const id = uuidv4();
    const { data, error } = await supabase
      .from('qr_codes')
      .insert({
        id,
        url,
        generated_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) throw error;
    return convertQRCode(data);
  }
};