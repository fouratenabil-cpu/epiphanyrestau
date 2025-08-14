import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Product, Extra, Verre } from '../../types';
import AdminLayout from '../../components/admin/AdminLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ProductsAdmin: React.FC = () => {
  const { categories, subcategories, products, addProduct, updateProduct, deleteProduct } = useData();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    imageUrl: '',
    price: 0,
    description: '',
    categoryId: '',
    subcategoryId: '',
    extras: [] as Omit<Extra, 'id' | 'productId'>[],
    verres: [] as Omit<Verre, 'id' | 'productId'>[]
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const productData = {
        ...formData,
        extras: formData.extras.map((extra, index) => ({
          ...extra,
          id: Date.now().toString() + index,
          productId: isEditing || Date.now().toString()
        })),
        verres: formData.verres.map((verre, index) => ({
          ...verre,
          id: Date.now().toString() + index,
          productId: isEditing || Date.now().toString()
        }))
      };

      if (isEditing) {
        await updateProduct(isEditing, productData);
        setIsEditing(null);
      } else {
        await addProduct(productData);
        setIsAdding(false);
      }
      resetForm();
    } catch (error) {
      console.error('Failed to save product:', error);
      alert('Erreur lors de la sauvegarde du produit');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      imageUrl: '',
      price: 0,
      description: '',
      categoryId: '',
      subcategoryId: '',
      extras: [],
      verres: []
    });
  };

  const handleEdit = (product: Product) => {
    setFormData({
      title: product.title,
      imageUrl: product.imageUrl,
      price: product.price,
      description: product.description,
      categoryId: product.categoryId,
      subcategoryId: product.subcategoryId,
      extras: product.extras.map(e => ({ name: e.name, price: e.price })),
      verres: product.verres.map(v => ({ name: v.name, price: v.price, quantity: v.quantity, unit: v.unit }))
    });
    setIsEditing(product.id);
    setIsAdding(false);
  };

  const handleAdd = () => {
    resetForm();
    setIsAdding(true);
    setIsEditing(null);
  };

  const handleCancel = () => {
    setIsEditing(null);
    setIsAdding(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      deleteProduct(id).catch(error => {
        console.error('Failed to delete product:', error);
        alert('Erreur lors de la suppression du produit');
      });
    }
  };

  const addExtra = () => {
    setFormData(prev => ({
      ...prev,
      extras: [...prev.extras, { name: '', price: 0 }]
    }));
  };

  const removeExtra = (index: number) => {
    setFormData(prev => ({
      ...prev,
      extras: prev.extras.filter((_, i) => i !== index)
    }));
  };

  const updateExtra = (index: number, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      extras: prev.extras.map((extra, i) => 
        i === index ? { ...extra, [field]: value } : extra
      )
    }));
  };

  const addVerre = () => {
    setFormData(prev => ({
      ...prev,
      verres: [...prev.verres, { name: '', price: 0, quantity: 0, unit: 'cl' }]
    }));
  };

  const removeVerre = (index: number) => {
    setFormData(prev => ({
      ...prev,
      verres: prev.verres.filter((_, i) => i !== index)
    }));
  };

  const updateVerre = (index: number, field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      verres: prev.verres.map((verre, i) => 
        i === index ? { ...verre, [field]: value } : verre
      )
    }));
  };

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : 'Inconnue';
  };

  const getSubcategoryName = (subcategoryId: string) => {
    const subcategory = subcategories.find(s => s.id === subcategoryId);
    return subcategory ? subcategory.name : 'Inconnue';
  };

  const filteredSubcategories = subcategories.filter(s => s.categoryId === formData.categoryId);

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Produits</h1>
          </div>
          <button
            onClick={handleAdd}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} className="mr-2" />
            Ajouter
          </button>
        </div>

        {(isAdding || isEditing) && (
          <div className="bg-white p-6 rounded-xl shadow-md mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              {isEditing ? 'Modifier le produit' : 'Nouveau produit'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Titre du produit
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prix (Dh)
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL de l'image
                </label>
                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
                {formData.imageUrl && (
                  <img
                    src={formData.imageUrl}
                    alt="Aperçu"
                    className="mt-2 w-32 h-24 object-cover rounded-lg"
                  />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Catégorie
                  </label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData(prev => ({ ...prev, categoryId: e.target.value, subcategoryId: '' }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Sélectionnez une catégorie</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sous-catégorie
                  </label>
                  <select
                    value={formData.subcategoryId}
                    onChange={(e) => setFormData(prev => ({ ...prev, subcategoryId: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                    disabled={!formData.categoryId}
                  >
                    <option value="">Sélectionnez une sous-catégorie</option>
                    {filteredSubcategories.map((subcategory) => (
                      <option key={subcategory.id} value={subcategory.id}>
                        {subcategory.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Extras Section */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-lg font-medium text-gray-900">Extras (optionnel)</h4>
                  <button
                    type="button"
                    onClick={addExtra}
                    className="px-3 py-1 bg-orange-100 text-orange-700 rounded-md hover:bg-orange-200 transition-colors text-sm"
                  >
                    Ajouter un extra
                  </button>
                </div>
                {formData.extras.map((extra, index) => (
                  <div key={index} className="flex gap-3 items-center mb-2">
                    <input
                      type="text"
                      placeholder="Nom de l'extra"
                      value={extra.name}
                      onChange={(e) => updateExtra(index, 'name', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    />
                    <input
                      type="number"
                      placeholder="Prix"
                      value={extra.price}
                      onChange={(e) => updateExtra(index, 'price', Number(e.target.value))}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      min="0"
                      step="0.01"
                    />
                    <button
                      type="button"
                      onClick={() => removeExtra(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Verres Section */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-lg font-medium text-gray-900">Options de service (optionnel)</h4>
                  <button
                    type="button"
                    onClick={addVerre}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors text-sm"
                  >
                    Ajouter une option
                  </button>
                </div>
                {formData.verres.map((verre, index) => (
                  <div key={index} className="flex gap-3 items-center mb-2">
                    <input
                      type="text"
                      placeholder="Nom du service"
                      value={verre.name}
                      onChange={(e) => updateVerre(index, 'name', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                    <input
                      type="number"
                      placeholder="Prix"
                      value={verre.price}
                      onChange={(e) => updateVerre(index, 'price', Number(e.target.value))}
                      className="w-24 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      min="0"
                      step="0.01"
                    />
                    <input
                      type="number"
                      placeholder="Quantité"
                      value={verre.quantity || ''}
                      onChange={(e) => updateVerre(index, 'quantity', Number(e.target.value))}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      min="0"
                      step="0.1"
                    />
                    <select
                      value={verre.unit}
                      onChange={(e) => updateVerre(index, 'unit', e.target.value)}
                      className="w-16 px-2 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="cl">cl</option>
                      <option value="ml">ml</option>
                      <option value="l">l</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => removeVerre(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  <Save size={20} className="mr-2" />
                  {isEditing ? 'Sauvegarder' : 'Créer'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex items-center px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <X size={20} className="mr-2" />
                  Annuler
                </button>
              </div>
            </form>
          </div>
        )}

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">Aucun produit créé</p>
            <button
              onClick={handleAdd}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Créer votre premier produit
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-gray-900 flex-1">{product.title}</h3>
                    <span className="text-lg font-bold text-emerald-600 ml-2">{product.price} Dh</span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                  
                  <div className="text-sm text-gray-500 mb-3">
                    <p>{getCategoryName(product.categoryId)} → {getSubcategoryName(product.subcategoryId)}</p>
                  </div>

                  {(product.extras.length > 0 || product.verres.length > 0) && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {product.extras.length > 0 && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                          {product.extras.length} extra{product.extras.length > 1 ? 's' : ''}
                        </span>
                      )}
                      {product.verres.length > 0 && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                          {product.verres.length} option{product.verres.length > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors text-sm flex-1 justify-center"
                    >
                      <Edit2 size={16} className="mr-1" />
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex items-center px-3 py-1 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors text-sm"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default ProductsAdmin;