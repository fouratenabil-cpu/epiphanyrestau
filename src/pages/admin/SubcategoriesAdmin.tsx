import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Subcategory } from '../../types';
import AdminLayout from '../../components/admin/AdminLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const SubcategoriesAdmin: React.FC = () => {
  const { categories, subcategories, addSubcategory, updateSubcategory, deleteSubcategory } = useData();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({ name: '', categoryId: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await updateSubcategory(isEditing, formData);
        setIsEditing(null);
      } else {
        await addSubcategory(formData);
        setIsAdding(false);
      }
      setFormData({ name: '', categoryId: '' });
    } catch (error) {
      console.error('Failed to save subcategory:', error);
      alert('Erreur lors de la sauvegarde de la sous-catégorie');
    }
  };

  const handleEdit = (subcategory: Subcategory) => {
    setFormData({ name: subcategory.name, categoryId: subcategory.categoryId });
    setIsEditing(subcategory.id);
    setIsAdding(false);
  };

  const handleAdd = () => {
    setFormData({ name: '', categoryId: '' });
    setIsAdding(true);
    setIsEditing(null);
  };

  const handleCancel = () => {
    setIsEditing(null);
    setIsAdding(false);
    setFormData({ name: '', categoryId: '' });
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette sous-catégorie ? Cela supprimera aussi tous les produits associés.')) {
      deleteSubcategory(id).catch(error => {
        console.error('Failed to delete subcategory:', error);
        alert('Erreur lors de la suppression de la sous-catégorie');
      });
    }
  };

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : 'Catégorie inconnue';
  };

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Sous-catégories</h1>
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
              {isEditing ? 'Modifier la sous-catégorie' : 'Nouvelle sous-catégorie'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom de la sous-catégorie
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Ex: Vins, Bières, Cocktails"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Catégorie parent
                  </label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData(prev => ({ ...prev, categoryId: e.target.value }))}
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
              </div>

              <div className="flex space-x-3">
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

        {categories.length === 0 ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <p className="text-yellow-800 mb-4">Vous devez d'abord créer des catégories avant de pouvoir ajouter des sous-catégories.</p>
            <a
              href="/admin/categories"
              className="inline-block px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
            >
              Gérer les catégories
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {categories.map((category) => {
              const categorySubcategories = subcategories.filter(s => s.categoryId === category.id);
              
              return (
                <div key={category.id} className="bg-white rounded-xl shadow-md p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <img
                      src={category.imageUrl}
                      alt={category.name}
                      className="w-8 h-8 object-cover rounded-lg mr-3"
                    />
                    {category.name}
                    <span className="ml-3 text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {categorySubcategories.length} sous-catégorie{categorySubcategories.length !== 1 ? 's' : ''}
                    </span>
                  </h2>

                  {categorySubcategories.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {categorySubcategories.map((subcategory) => (
                        <div key={subcategory.id} className="bg-gray-50 p-4 rounded-lg">
                          <h3 className="font-semibold text-gray-900 mb-2">{subcategory.name}</h3>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEdit(subcategory)}
                              className="flex items-center px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200 transition-colors"
                            >
                              <Edit2 size={14} className="mr-1" />
                              Modifier
                            </button>
                            <button
                              onClick={() => handleDelete(subcategory.id)}
                              className="flex items-center px-2 py-1 bg-red-100 text-red-700 rounded text-sm hover:bg-red-200 transition-colors"
                            >
                              <Trash2 size={14} className="mr-1" />
                              Supprimer
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">Aucune sous-catégorie dans cette catégorie</p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {subcategories.length === 0 && categories.length > 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Aucune sous-catégorie créée</p>
            <button
              onClick={handleAdd}
              className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Créer votre première sous-catégorie
            </button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default SubcategoriesAdmin;