import { useTranslation } from 'react-i18next';
import { useDashboard } from '../hooks/useDashboard';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, LineElement, PointElement } from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import { Microscope, Bug, Leaf, Droplets, Globe, TrendingUp, CheckCircle, MessageSquare, AlertTriangle, Activity, RefreshCw } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, LineElement, PointElement);

export default function Dashboard() {
  const { t } = useTranslation();
  const { getStats } = useDashboard();

  const stats = getStats.data?.data;

  const chartData = stats?.monthlyTrends || [];

  const barChartData = {
    labels: chartData.map((t: any) => t.month),
    datasets: [
      {
        label: 'Análises',
        data: chartData.map((t: any) => t.analyses),
        backgroundColor: 'rgba(34, 197, 94, 0.5)',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 2,
        borderRadius: 8,
      },
      {
        label: 'Pragas Detectadas',
        data: chartData.map((t: any) => t.pestsDetected),
        backgroundColor: 'rgba(239, 68, 68, 0.5)',
        borderColor: 'rgb(239, 68, 68)',
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const lineChartData = {
    labels: chartData.map((t: any) => t.month),
    datasets: [
      {
        label: 'Pontuação de Sustentabilidade',
        data: chartData.map((t: any) => t.analyses * 5), // Mock data
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
        fill: true,
        borderWidth: 3,
        pointBackgroundColor: 'rgb(34, 197, 94)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 6,
      },
    ],
  };

  if (getStats.isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <RefreshCw className="w-12 h-12 text-green-600 animate-spin mb-4" />
        <p className="text-gray-600">{t('common.loading')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
          {t('dashboard.title')}
        </h1>
        <p className="text-gray-600 mt-2 text-lg">Acompanhe suas análises e impacto sustentável</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
            <Microscope className="w-6 h-6 text-white" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats?.totalAnalyses || 0}</div>
          <div className="text-sm text-gray-600 mt-1">{t('dashboard.totalAnalyses')}</div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
            <Bug className="w-6 h-6 text-white" />
          </div>
          <div className="text-3xl font-bold text-gray-900">{stats?.pestsDetected || 0}</div>
          <div className="text-sm text-gray-600 mt-1">{t('dashboard.pestsDetected')}</div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div className="text-3xl font-bold text-green-600">{stats?.sustainabilityScore || 0}%</div>
          <div className="text-sm text-gray-600 mt-1">{t('dashboard.sustainabilityScore')}</div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
            <Droplets className="w-6 h-6 text-white" />
          </div>
          <div className="text-3xl font-bold text-blue-600">{stats?.waterSaved || 0}L</div>
          <div className="text-sm text-gray-600 mt-1">{t('dashboard.waterSaved')}</div>
        </div>
      </div>

      {/* Carbon Impact */}
      <div className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 rounded-2xl p-6 border border-green-100 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">
                {stats?.carbonAvoided || 0}kg
              </div>
              <div className="text-sm text-gray-600">{t('dashboard.carbonAvoided')}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600 mb-1">Impacto Ambiental</div>
            <div className="inline-flex items-center space-x-2 bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
              <Activity className="w-5 h-5" />
              <span>Excelente</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-md">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">{t('dashboard.monthlyTrends')}</h3>
          </div>
          <Bar data={barChartData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-md">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Evolução da Sustentabilidade</h3>
          </div>
          <Line data={lineChartData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center shadow-md">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Atividade Recente</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-xl border border-green-100">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <span className="text-gray-900 font-medium">Análise concluída com sucesso</span>
            </div>
            <span className="text-sm text-gray-500">Há 2 horas</span>
          </div>
          <div className="flex items-center space-x-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <span className="text-gray-900 font-medium">Nova resposta no fórum</span>
            </div>
            <span className="text-sm text-gray-500">Há 5 horas</span>
          </div>
          <div className="flex items-center space-x-4 p-4 bg-orange-50 rounded-xl border border-orange-100">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <span className="text-gray-900 font-medium">Alerta de seca na sua região</span>
            </div>
            <span className="text-sm text-gray-500">Há 1 dia</span>
          </div>
        </div>
      </div>
    </div>
  );
}
