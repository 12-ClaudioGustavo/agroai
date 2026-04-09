import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useAnalysis } from '../hooks/useAnalysis';
import { Wheat, Leaf, Coffee, Upload, Camera, X, Microscope, AlertTriangle, CheckCircle, Droplets, Globe, Shield, RefreshCw, Sparkles } from 'lucide-react';

const CROP_TYPES = [
  { value: 'CORN', label: 'Milho', icon: Wheat },
  { value: 'CASSAVA', label: 'Mandioca', icon: Leaf },
  { value: 'COFFEE', label: 'Café', icon: Coffee },
] as const;

export default function Analysis() {
  const { t } = useTranslation();
  const { createAnalysis } = useAnalysis();
  const [selectedCrop, setSelectedCrop] = useState<'CORN' | 'CASSAVA' | 'COFFEE'>('CORN');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.error('Camera access denied:', err);
      alert('Não foi possível acessar a câmara');
    }
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        setImagePreview(canvas.toDataURL('image/jpeg'));
      }
      const stream = videoRef.current.srcObject as MediaStream;
      stream?.getTracks().forEach((track) => track.stop());
    }
  };

  const handleAnalyze = async () => {
    if (!imagePreview) {
      alert('Por favor, selecione ou capture uma imagem');
      return;
    }

    setAnalyzing(true);
    setResult(null);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => {
          console.log('Geolocation not available');
        }
      );
    }

    try {
      const response = await createAnalysis.mutateAsync({
        imageUrl: imagePreview,
        cropType: selectedCrop,
        latitude: location?.lat,
        longitude: location?.lng,
      });

      if (response.success) {
        setResult(response.data);
      }
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Erro ao analisar imagem');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
          {t('analysis.title')}
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Carregue ou capture uma foto da planta para análise</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Upload Section */}
        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t('analysis.selectCrop')}
            </label>
            <div className="grid grid-cols-3 gap-3">
              {CROP_TYPES.map((crop) => {
                const Icon = crop.icon;
                return (
                  <button
                    key={crop.value}
                    onClick={() => setSelectedCrop(crop.value as any)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      selectedCrop === crop.value
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <Icon className={`w-8 h-8 mx-auto mb-2 ${selectedCrop === crop.value ? 'text-green-600' : 'text-gray-400'}`} />
                    <span className="text-sm font-medium">{crop.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-blue-600 hover:to-cyan-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
            >
              <Upload className="w-5 h-5" />
              <span>{t('analysis.uploadImage')}</span>
            </button>
            <button
              onClick={handleCameraCapture}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-700 transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center space-x-2"
            >
              <Camera className="w-5 h-5" />
              <span>{t('analysis.takePhoto')}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {videoRef.current?.srcObject && (
            <div className="relative rounded-2xl overflow-hidden">
              <video ref={videoRef} className="w-full" autoPlay playsInline />
              <button
                onClick={capturePhoto}
                className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-lg flex items-center space-x-2"
              >
                <Camera className="w-5 h-5" />
                <span>Capturar</span>
              </button>
            </div>
          )}

          {imagePreview && !videoRef.current?.srcObject && (
            <div className="relative rounded-2xl overflow-hidden">
              <img src={imagePreview} alt="Preview" className="w-full" />
              <button
                onClick={() => setImagePreview(null)}
                className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          <button
            onClick={handleAnalyze}
            disabled={!imagePreview || analyzing}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-4 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {analyzing ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>{t('analysis.analyzing')}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Analisar</span>
              </>
            )}
          </button>
        </div>

        {/* Results Section */}
        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
          {result ? (
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <Microscope className="w-6 h-6 text-green-600" />
                  <h3 className="text-xl font-semibold text-gray-900">{t('analysis.result')}</h3>
                </div>
                {result.pestType && result.pestType !== 'HEALTHY' ? (
                  <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                        <AlertTriangle className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-lg font-medium text-red-700">
                        {t('analysis.pestDetected')}: {t(`pests.${result.pestType}`)}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-lg font-medium text-green-700">
                        {t('pests.HEALTHY')}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">{t('analysis.confidence')}</span>
                  <span className="text-sm font-semibold text-gray-900">{(result.confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${result.confidence * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3 text-gray-900">{t('analysis.recommendation')}</h4>
                <p className="text-gray-700 bg-gray-50 p-4 rounded-xl">{result.recommendation}</p>
              </div>

              <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border border-green-100 rounded-xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Leaf className="w-6 h-6 text-green-600" />
                  <h4 className="font-semibold text-gray-900">{t('analysis.sustainability')}</h4>
                </div>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Droplets className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-blue-600">{result.waterSaved}L</div>
                    <div className="text-xs text-gray-600 mt-1">{t('analysis.waterSaved')}</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-green-600">{result.carbonAvoided}kg</div>
                    <div className="text-xs text-gray-600 mt-1">{t('analysis.carbonAvoided')}</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-2xl font-bold text-purple-600">{result.chemicalReduction}%</div>
                    <div className="text-xs text-gray-600 mt-1">{t('analysis.chemicalReduction')}</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-16">
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Microscope className="w-10 h-10 text-gray-400" />
              </div>
              <p className="text-lg font-medium">Carregue uma imagem para ver os resultados</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
