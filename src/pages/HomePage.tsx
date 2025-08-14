import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext';
import LoadingSpinner from '../components/common/LoadingSpinner';

const HomePage: React.FC = () => {
  const { categories } = useData();

  if (categories.length === 0) {
    return <LoadingSpinner message="Chargement du menu..." />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 pt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Bienvenue au Restaurant
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez notre sélection de plats authentiques et boissons raffinées, 
            préparés avec passion et des ingrédients de qualité.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="aspect-w-16 aspect-h-12">
                <img
                  src={category.imageUrl}
                  alt={category.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h2 className="text-2xl font-bold mb-2">{category.name}</h2>
                <div className="flex items-center text-white/90 group-hover:text-white transition-colors">
                  <span className="mr-2">Découvrir</span>
                  <ArrowRight 
                    size={20} 
                    className="group-hover:translate-x-1 transition-transform duration-200" 
                  />
                </div>
              </div>

              <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <ArrowRight size={24} className="text-white" />
              </div>
            </Link>
          ))}
        </div>

        <footer className="text-center mt-5 py-4 border-t border-gray-200">
          <div className="text-sm text-gray-500">
            <a 
              href="/login" 
              className="text-blue-600 hover:text-blue-700 transition-colors"
            >
              Login
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;