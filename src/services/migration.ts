import { categoriesAPI, subcategoriesAPI, productsAPI, qrCodesAPI } from './api';
import { mockCategories, mockSubcategories, mockProducts, mockQRCodes } from '../data/mockData';

export const migrateData = async () => {
  try {
    console.log('Starting data migration...');

    // Check if data already exists
    const existingCategories = await categoriesAPI.getAll();
    if (existingCategories.length > 0) {
      console.log('Data already exists, skipping migration');
      return;
    }

    // Migrate categories
    console.log('Migrating categories...');
    const categoryIdMap = new Map<string, string>();
    
    for (const category of mockCategories) {
      const newCategory = await categoriesAPI.create({
        name: category.name,
        imageUrl: category.imageUrl
      });
      categoryIdMap.set(category.id, newCategory.id);
    }

    // Migrate subcategories
    console.log('Migrating subcategories...');
    const subcategoryIdMap = new Map<string, string>();
    
    for (const subcategory of mockSubcategories) {
      const newCategoryId = categoryIdMap.get(subcategory.categoryId);
      if (newCategoryId) {
        const newSubcategory = await subcategoriesAPI.create({
          name: subcategory.name,
          categoryId: newCategoryId
        });
        subcategoryIdMap.set(subcategory.id, newSubcategory.id);
      }
    }

    // Migrate products with extras and verres
    console.log('Migrating products...');
    for (const product of mockProducts) {
      const newCategoryId = categoryIdMap.get(product.categoryId);
      const newSubcategoryId = subcategoryIdMap.get(product.subcategoryId);
      
      if (newCategoryId && newSubcategoryId) {
        await productsAPI.create({
          title: product.title,
          imageUrl: product.imageUrl,
          price: product.price,
          description: product.description,
          categoryId: newCategoryId,
          subcategoryId: newSubcategoryId,
          extras: product.extras.map(extra => ({
            id: extra.id,
            productId: extra.productId,
            name: extra.name,
            price: extra.price
          })),
          verres: product.verres.map(verre => ({
            id: verre.id,
            productId: verre.productId,
            name: verre.name,
            price: verre.price,
            quantity: verre.quantity,
            unit: verre.unit
          }))
        });
      }
    }

    // Migrate QR code
    console.log('Migrating QR code...');
    if (mockQRCodes.length > 0) {
      await qrCodesAPI.createOrUpdate(mockQRCodes[0].url);
    }

    console.log('Data migration completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  }
};