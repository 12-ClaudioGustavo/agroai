import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Microscope, MessageSquare, Map, BarChart3, Wheat, Coffee, Droplets, Leaf, Shield, Sprout, ArrowRight } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();

  const features = [
    {
      icon: Microscope,
      title: t('nav.analysis'),
      description: 'Análise de plantas com IA offline para detecção de pragas e doenças',
      link: '/analysis',
      color: 'from-blue-500 to-cyan-600',
    },
    {
      icon: MessageSquare,
      title: t('nav.forum'),
      description: 'Fórum comunitário para partilha de conhecimentos e experiências',
      link: '/forum',
      color: 'from-purple-500 to-pink-600',
    },
    {
      icon: Map,
      title: t('nav.map'),
      description: 'Mapa colaborativo com alertas e marcadores de riscos agrícolas',
      link: '/map',
      color: 'from-orange-500 to-amber-600',
    },
    {
      icon: BarChart3,
      title: t('nav.dashboard'),
      description: 'Painel personalizado com estatísticas e métricas de sustentabilidade',
      link: '/dashboard',
      color: 'from-emerald-500 to-teal-600',
    },
  ];

  const crops = [
    { name: 'Milho', icon: Wheat, description: 'Detecção de lagartas e pragas', color: 'from-yellow-400 to-orange-500' },
    { name: 'Mandioca', icon: Leaf, description: 'Identificação de fungos', color: 'from-amber-600 to-orange-700' },
    { name: 'Café', icon: Coffee, description: 'Diagnóstico de ferrugem e seca', color: 'from-amber-800 to-orange-900' },
  ];

  const sustainability = [
    {
      icon: Droplets,
      title: 'Água Poupada',
      description: 'Recomendações para irrigação eficiente',
      value: '100L+',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: Leaf,
      title: 'Carbono Evitado',
      description: 'Redução de emissões de CO2',
      value: '5kg',
      color: 'from-green-400 to-emerald-500',
    },
    {
      icon: Shield,
      title: 'Químicos Reduzidos',
      description: 'Pesticidas orgânicos e naturais',
      value: '80%',
      color: 'from-purple-400 to-pink-500',
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-green-500 via-emerald-600 to-teal-700 rounded-3xl shadow-2xl text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 text-center py-16 px-4">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
              <Sprout className="w-16 h-16" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">{t('common.welcome')}</h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8">
            Plataforma de agricultura inteligente para pequenos produtores em Angola
          </p>
          <Link
            to="/analysis"
            className="inline-flex items-center space-x-2 bg-white text-green-600 px-8 py-4 rounded-full font-semibold hover:bg-green-50 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <span>Começar Agora</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Funcionalidades</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Ferramentas poderosas para melhorar sua produção agrícola</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.title}
                to={feature.link}
                className="group relative overflow-hidden bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-transparent"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="w-5 h-5 text-gray-400" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Crops Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Culturas Suportadas</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Detecção avançada de pragas e doenças em culturas angolanas</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {crops.map((crop) => {
            const Icon = crop.icon;
            return (
              <div key={crop.name} className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className={`w-20 h-20 bg-gradient-to-br ${crop.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-gray-900">{crop.name}</h3>
                <p className="text-gray-600">{crop.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 rounded-3xl p-8 md:p-12 border border-green-100">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Sustentabilidade</h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-lg">
            O AgroIA Angola promove práticas agrícolas sustentáveis, reduzindo o uso de químicos,
            poupando água e minimizando o impacto ambiental através de recomendações inteligentes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sustainability.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all duration-300">
                <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{item.value}</div>
                <div className="text-xl font-semibold mb-2 text-gray-800">{item.title}</div>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
