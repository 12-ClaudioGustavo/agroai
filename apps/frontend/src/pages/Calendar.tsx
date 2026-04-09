import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar as CalendarIcon, Sun, Cloud, Droplets, Thermometer, Wheat, Coffee, Leaf, ChevronLeft, ChevronRight } from 'lucide-react';

const CROPS = [
  { id: 'corn', name: 'Milho', icon: Wheat, color: 'from-yellow-500 to-amber-600' },
  { id: 'cassava', name: 'Mandioca', icon: Leaf, color: 'from-green-500 to-emerald-600' },
  { id: 'coffee', name: 'Café', icon: Coffee, color: 'from-amber-600 to-brown-600' },
  { id: 'beans', name: 'Feijão', icon: Leaf, color: 'from-red-500 to-orange-600' },
  { id: 'rice', name: 'Arroz', icon: Wheat, color: 'from-green-400 to-cyan-600' },
] as const;

const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

const SEASONS = {
  'chuvoso': { label: 'Época Chuvosa', color: 'from-blue-500 to-cyan-600', icon: Droplets },
  'seco': { label: 'Época Seca', color: 'from-orange-500 to-amber-600', icon: Sun },
  'transicao': { label: 'Transição', color: 'from-green-500 to-teal-600', icon: Cloud },
};

export default function Calendar() {
  const { t } = useTranslation();
  const [selectedCrop, setSelectedCrop] = useState<typeof CROPS[number]['id']>('corn');
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const selectedCropData = CROPS.find(c => c.id === selectedCrop);
  const CropIcon = selectedCropData?.icon || Wheat;

  const getCropSeasons = (cropId: string) => {
    const seasons: Record<number, string> = {};
    
    if (cropId === 'corn') {
      for (let i = 9; i <= 12; i++) seasons[i] = 'chuvoso';
      for (let i = 1; i <= 3; i++) seasons[i] = 'chuvoso';
      for (let i = 4; i <= 8; i++) seasons[i] = 'seco';
    } else if (cropId === 'cassava') {
      for (let i = 0; i <= 11; i++) seasons[i] = 'transicao';
    } else if (cropId === 'coffee') {
      for (let i = 9; i <= 12; i++) seasons[i] = 'chuvoso';
      for (let i = 1; i <= 5; i++) seasons[i] = 'chuvoso';
      for (let i = 6; i <= 8; i++) seasons[i] = 'seco';
    } else if (cropId === 'beans') {
      for (let i = 10; i <= 12; i++) seasons[i] = 'chuvoso';
      for (let i = 1; i <= 3; i++) seasons[i] = 'chuvoso';
      for (let i = 4; i <= 9; i++) seasons[i] = 'seco';
    } else if (cropId === 'rice') {
      for (let i = 11; i <= 12; i++) seasons[i] = 'chuvoso';
      for (let i = 1; i <= 4; i++) seasons[i] = 'chuvoso';
      for (let i = 5; i <= 10; i++) seasons[i] = 'seco';
    }
    
    return seasons;
  };

  const cropSeasons = getCropSeasons(selectedCrop);

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth, currentYear);
    const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="h-12"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const season = cropSeasons[currentMonth];
      const SeasonInfo = season ? SEASONS[season as keyof typeof SEASONS] : null;
      const SeasonIcon = SeasonInfo?.icon;
      
      days.push(
        <div
          key={day}
          className={`h-12 rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-200 cursor-pointer hover:scale-105 ${
            season
              ? `bg-gradient-to-br ${SeasonInfo?.color} text-white shadow-md`
              : 'bg-gray-100 text-gray-700'
          }`}
        >
          {day}
          {season && SeasonIcon && <SeasonIcon className="w-3 h-3 ml-1 opacity-80" />}
        </div>
      );
    }

    return days;
  };

  const currentSeason = cropSeasons[currentMonth];
  const SeasonInfo = currentSeason ? SEASONS[currentSeason as keyof typeof SEASONS] : null;
  const SeasonIcon = SeasonInfo?.icon;

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center space-x-3 mb-2">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl shadow-lg">
            <CalendarIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Calendário Agrícola
          </h1>
        </div>
        <p className="text-gray-600 mt-2 text-lg">Planeje suas épocas de cultivo conforme o clima</p>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">Selecione a Cultura</label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {CROPS.map((crop) => {
              const Icon = crop.icon;
              return (
                <button
                  key={crop.id}
                  onClick={() => setSelectedCrop(crop.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    selectedCrop === crop.id
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-indigo-300'
                  }`}
                >
                  <div className={`w-10 h-10 bg-gradient-to-br ${crop.color} rounded-full flex items-center justify-center mx-auto mb-2 shadow-md`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium">{crop.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={prevMonth}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Anterior</span>
            </button>
            <h2 className="text-xl font-bold text-gray-900">
              {MONTHS[currentMonth]} {currentYear}
            </h2>
            <button
              onClick={nextMonth}
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <span>Próximo</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {currentSeason && SeasonInfo && (
            <div className={`bg-gradient-to-r ${SeasonInfo.color} rounded-xl p-4 mb-4 text-white shadow-lg`}>
              <div className="flex items-center space-x-3">
                {SeasonIcon && <SeasonIcon className="w-6 h-6" />}
                <div>
                  <div className="font-semibold text-lg">{SeasonInfo.label}</div>
                  <div className="text-sm opacity-90">Época ideal para {selectedCropData?.name}</div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-gray-50 rounded-xl p-4">
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((day) => (
                <div key={day} className="text-center text-sm font-semibold text-gray-600">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {renderCalendar()}
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-semibold text-gray-900 mb-4">Legenda</h3>
          <div className="flex flex-wrap gap-3">
            {Object.entries(SEASONS).map(([key, season]) => {
              const Icon = season.icon;
              return (
                <div key={key} className={`flex items-center space-x-2 bg-gradient-to-r ${season.color} px-4 py-2 rounded-xl text-white shadow-md`}>
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{season.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
          <div className="flex items-start space-x-3">
            <Thermometer className="w-5 h-5 text-green-600 mt-0.5" />
            <div className="text-sm text-gray-700">
              <p className="font-semibold text-green-800 mb-1">Dicas de Cultivo:</p>
              <p>Planeje o plantio no início da época chuvosa para garantir boa germinação. A época seca é ideal para colheita e armazenamento.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
