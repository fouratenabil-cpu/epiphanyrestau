import React from 'react';
import { X, Plus } from 'lucide-react';
import { Product } from '../../types';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-black bg-opacity-50" onClick={onClose} />
        
        <div className="inline-block w-full max-w-2xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
          <div className="relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all duration-200 shadow-md"
            >
              <X size={24} className="text-gray-600" />
            </button>
            
            <div className="aspect-w-16 aspect-h-9">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="w-full h-64 object-cover"
              />
            </div>
          </div>

          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">{product.title}</h2>
              <span className="text-2xl font-bold text-emerald-600">{product.price} Dh</span>
            </div>

            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

            {product.extras.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <Plus size={20} className="text-orange-500 mr-2" />
                  Extras Disponibles
                </h3>
                <div className="grid gap-2">
                  {product.extras.map((extra) => (
                    <div key={extra.id} className="flex justify-between items-center p-3 bg-orange-50 rounded-lg border border-orange-100">
                      <span className="text-gray-800">{extra.name}</span>
                      <span className="font-semibold text-orange-600">+{extra.price} Dh</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {product.verres.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <span className="text-blue-500 mr-2">🥃</span>
                  Options de Service
                </h3>
                <div className="grid gap-2">
                  {product.verres.map((verre) => (
                    <div key={verre.id} className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border border-blue-100">
                      <div>
                        <span className="text-gray-800 block">{verre.name}</span>
                        {verre.quantity && (
                          <span className="text-sm text-gray-500">{verre.quantity} {verre.unit}</span>
                        )}
                      </div>
                      <span className="font-semibold text-blue-600">{verre.price} Dh</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex space-x-3 pt-4 border-t border-gray-200">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                Fermer
              </button>
              <button className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors">
                Commander
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;