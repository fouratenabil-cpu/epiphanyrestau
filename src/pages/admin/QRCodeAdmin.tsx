import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, Copy, Link, Check, Save } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../components/admin/AdminLayout';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const QRCodeAdmin: React.FC = () => {
  const { qrCodes, addQRCode, updateQRCode } = useData();
  const navigate = useNavigate();
  const [url, setUrl] = useState(window.location.origin);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const currentQR = qrCodes.length > 0 ? qrCodes[0] : null;

  React.useEffect(() => {
    if (currentQR) {
      setUrl(currentQR.url);
    }
  }, [currentQR]);

  const handleGenerateQR = async () => {
    try {
      if (currentQR) {
        await updateQRCode(currentQR.id, { url, generatedAt: new Date() });
      } else {
        await addQRCode({ url, generatedAt: new Date() });
      }
      
      // Rediriger vers la page d'accueil après création/modification
      setTimeout(() => {
        navigate('/');
      }, 1000);
    } catch (error) {
      console.error('Failed to save QR code:', error);
      alert('Erreur lors de la sauvegarde du code QR');
    }
  };

  const handleDownloadQR = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const link = document.createElement('a');
      link.download = 'menu-qr-code.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erreur lors de la copie:', err);
    }
  };

  const presetUrls = [
    { label: 'Page d\'accueil', url: window.location.origin },
    
  ];

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion du Code QR</h1>
          <p className="text-gray-600">Gérez votre code QR unique pour le menu restaurant</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Configuration */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Configuration du QR Code</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL de destination
                </label>
                <div className="flex">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="https://votre-site.com"
                  />
                  <button
                    onClick={handleCopyUrl}
                    className="px-3 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-lg hover:bg-gray-200 transition-colors"
                    title="Copier l'URL"
                  >
                    {copied ? <Check size={20} className="text-green-600" /> : <Copy size={20} className="text-gray-600" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Liens rapides
                </label>
                <div className="space-y-2">
                  {presetUrls.map((preset, index) => (
                    <button
                      key={index}
                      onClick={() => setUrl(preset.url)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        url === preset.url
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex items-center">
                        <Link size={16} className="mr-2" />
                        <div>
                          <div className="font-medium">{preset.label}</div>
                          <div className="text-xs text-gray-500">{preset.url}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerateQR}
                className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Save size={20} className="mr-2" />
                {currentQR ? 'Mettre à jour le QR Code' : 'Générer le QR Code'}
              </button>
              
              <p className="text-sm text-gray-500 mt-2">Vous serez redirigé vers la page d'accueil après sauvegarde</p>
            </div>
          </div>

          {/* Aperçu et téléchargement */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Aperçu du QR Code</h2>
            
            <div className="text-center">
              <div className="inline-block p-4 bg-white border-2 border-gray-200 rounded-xl mb-4">
                <QRCodeCanvas
                  ref={canvasRef}
                  value={url || window.location.origin}
                  size={200}
                  level="H"
                  includeMargin={true}
                  bgColor="#ffffff"
                  fgColor="#000000"
                />
              </div>
              
              <div className="text-sm text-gray-600 mb-4">
                <p>Ce code QR redirige vers :</p>
                <p className="font-mono bg-gray-100 p-2 rounded mt-1 break-all">
                  {url || window.location.origin}
                </p>
              </div>

              <button
                onClick={handleDownloadQR}
                className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors mx-auto"
              >
                <Download size={20} className="mr-2" />
                Télécharger PNG
              </button>
            </div>
          </div>
        </div>

        {/* QR Code actuel */}
        {currentQR && (
  <div className="mt-8 bg-white p-6 rounded-xl shadow-md">
    <h2 className="text-xl font-bold text-gray-900 mb-4">QR Code Actuel</h2>
            <div className="p-3 bg-gray-50 rounded-lg">
      <p className="font-medium text-gray-900 break-all">{currentQR.url}</p>
      <p className="text-sm text-gray-500 mt-1">
        Dernière modification le {new Date(currentQR.generatedAt).toLocaleDateString('fr-FR')} à {new Date(currentQR.generatedAt).toLocaleTimeString('fr-FR')}
      </p>
    </div>
  </div>
        )}
        {/* Instructions */}
        <div className="mt-8 bg-blue-50 p-6 rounded-xl border border-blue-200">
          <h3 className="text-lg font-bold text-blue-900 mb-3">Comment utiliser le QR Code</h3>
          <div className="space-y-2 text-blue-800">
            <p>• Téléchargez le QR Code au format PNG</p>
            <p>• Imprimez-le sur vos menus, flyers ou supports publicitaires</p>
            <p>• Placez-le sur vos tables pour un accès facile au menu</p>
            <p>• Les clients peuvent scanner le code avec leur smartphone pour accéder directement au menu</p>
            <p>• Un seul QR Code peut être actif à la fois</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default QRCodeAdmin;