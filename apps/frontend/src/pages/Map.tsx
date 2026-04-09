import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Map as MapIcon, MapPin, Filter, AlertTriangle, CheckCircle, AlertCircle, RefreshCw, Layers } from 'lucide-react';

const ANGOLAN_PROVINCES = [
  'Luanda', 'Bengo', 'Benguela', 'Bié', 'Cabinda', 'Cuando Cubango',
  'Cuanza Norte', 'Cuanza Sul', 'Cunene', 'Huambo', 'Huíla',
  'Malanje', 'Moxico', 'Namibe', 'Uíge', 'Zaire'
];

const PROVINCE_COORDINATES: Record<string, [number, number]> = {
  'Luanda': [-8.8383, 13.2344],
  'Bengo': [-8.6535, 13.7349],
  'Benguela': [-12.5754, 13.4054],
  'Bié': [-12.1526, 17.3122],
  'Cabinda': [-5.5545, 12.1977],
  'Cuando Cubango': [-16.4981, 18.2274],
  'Cuanza Norte': [-9.3036, 14.9150],
  'Cuanza Sul': [-10.9831, 15.2366],
  'Cunene': [-16.5176, 14.9727],
  'Huambo': [-12.7766, 15.7395],
  'Huíla': [-14.9154, 13.5560],
  'Malanje': [-9.5429, 16.3393],
  'Moxico': [-13.5479, 19.8237],
  'Namibe': [-15.1965, 12.1526],
  'Uíge': [-7.6177, 15.0401],
  'Zaire': [-6.0766, 13.4176],
};

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function Map() {
  const { t } = useTranslation();
  const [selectedProvince, setSelectedProvince] = useState('');
  const [markers, setMarkers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    fetch('/api/map/markers')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setMarkers(data.data);
        }
      })
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  const getMarkerColor = (type: string) => {
    switch (type) {
      case 'RISK':
        return 'red';
      case 'SUCCESS':
        return 'green';
      case 'ALERT':
        return 'orange';
      default:
        return 'blue';
    }
  };

  const filteredMarkers = selectedProvince
    ? markers.filter((m) => m.province === selectedProvince)
    : markers;

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-3 rounded-xl shadow-lg">
            <MapIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
            {t('map.title')}
          </h1>
        </div>
        <p className="text-gray-600 mt-2 text-lg">Visualize riscos e alertas agrícolas em Angola</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-3">
            <Filter className="w-5 h-5 text-gray-600" />
            <label className="block text-sm font-medium text-gray-700">
              Filtrar por Província
            </label>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MapPin className="w-5 h-5 text-gray-400" />
            </div>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 appearance-none bg-white"
            >
              <option value="">Todas as Províncias</option>
              {ANGOLAN_PROVINCES.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="h-[600px] rounded-2xl overflow-hidden border border-gray-200 shadow-inner">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-full bg-gray-50">
              <RefreshCw className="w-12 h-12 text-orange-600 animate-spin mb-4" />
              <p className="text-gray-600">Carregando mapa...</p>
            </div>
          ) : (
            <MapContainer
              center={[-11.2027, 17.8739]}
              zoom={6}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {Object.entries(PROVINCE_COORDINATES).map(([province, coords]) => (
                <Marker key={province} position={[coords[0], coords[1]]}>
                  <Popup>
                    <div className="font-semibold text-gray-900">{province}</div>
                  </Popup>
                </Marker>
              ))}

              {filteredMarkers.map((marker) => (
                <Marker
                  key={marker.id}
                  position={[marker.latitude, marker.longitude]}
                  icon={
                    new L.Icon({
                      iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${getMarkerColor(marker.type)}.png`,
                      shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
                      iconSize: [25, 41],
                      iconAnchor: [12, 41],
                      popupAnchor: [1, -34],
                      shadowSize: [41, 41],
                    })
                  }
                >
                  <Popup>
                    <div className="min-w-[200px]">
                      <div className="font-semibold text-gray-900 mb-1">{marker.province}</div>
                      <div className="text-sm text-gray-700 mb-2">{marker.description}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(marker.createdAt).toLocaleDateString('pt-AO')}
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <div className="flex items-center space-x-3 bg-red-50 px-4 py-2 rounded-xl border border-red-100">
            <div className="w-4 h-4 bg-red-500 rounded-full shadow-sm"></div>
            <span className="text-sm font-medium text-gray-700">Risco</span>
          </div>
          <div className="flex items-center space-x-3 bg-green-50 px-4 py-2 rounded-xl border border-green-100">
            <div className="w-4 h-4 bg-green-500 rounded-full shadow-sm"></div>
            <span className="text-sm font-medium text-gray-700">Sucesso</span>
          </div>
          <div className="flex items-center space-x-3 bg-orange-50 px-4 py-2 rounded-xl border border-orange-100">
            <div className="w-4 h-4 bg-orange-500 rounded-full shadow-sm"></div>
            <span className="text-sm font-medium text-gray-700">Alerta</span>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-center space-x-3">
            <Layers className="w-5 h-5 text-blue-600" />
            <div className="text-sm text-gray-700">
              <span className="font-semibold text-blue-800">Legenda:</span> Marcadores coloridos indicam diferentes tipos de alertas agrícolas em tempo real.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
