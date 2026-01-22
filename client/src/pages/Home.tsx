import {
  Mail,
  Phone,
  Instagram,
  Facebook,
  MessageCircle,
  Shield,
  Eye,
  Zap,
  BarChart3,
  ShoppingCart,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useClickAnalytics } from '@/hooks/useClickAnalytics';
import { AnalyticsDashboard } from '@/components/AnalyticsDashboard';

/**
 * Falface Virtual Card - Minimalismo Corporativo com Alusões Tecnológicas
 *
 * Design Philosophy:
 * - Espaço negativo estratégico para sofisticação
 * - Tipografia limpa e hierárquica
 * - Elementos geométricos que sugerem "monitoramento" e "proteção"
 * - Foco na logo como elemento central
 * - Paleta: Branco puro, azul marinho (#1a3a52), ouro (#d4a574)
 *
 * Analytics:
 * - Rastreamento de cliques em cada link
 * - Dashboard com estatísticas de engajamento
 * - Exportação de dados em JSON
 */

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const { trackClick, getTotalClicks } = useClickAnalytics();

  useEffect(() => {
    // Simular carregamento com efeito de "scan"
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const links = [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: 'https://wa.me/5511989586565',
      icon: MessageCircle,
      description: 'Fale conosco',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/falface?igsh=Z3Z3YjVma212cnht&utm_source=qr',
      icon: Instagram,
      description: 'Acompanhe',
    },
    {
      id: 'loja',
      label: 'Loja',
      url: 'https://loja.infinitepay.io/falface_seguranca',
      icon: ShoppingCart,
      description: 'Comprar agora',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/falface',
      icon: Facebook,
      description: 'Curta',
    },
  ];

  const handleLinkClick = (linkId: string, label: string, url: string) => {
    // Registrar clique
    trackClick(linkId, label);

    // Abrir link se não for placeholder
    if (url !== '#') {
      window.open(url, '_blank');
    }
  };

  const totalClicks = getTotalClicks();

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-white via-white to-[#f8f9fa] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Security Lines Animation */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1a3a52] to-transparent animate-pulse"></div>
        <div
          className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1a3a52] to-transparent animate-pulse"
          style={{ animationDelay: '0.5s' }}
        ></div>
        <div
          className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1a3a52] to-transparent animate-pulse"
          style={{ animationDelay: '1s' }}
        ></div>
      </div>

      {/* Analytics Button - Top Right */}
      <button
        onClick={() => setShowAnalytics(true)}
        className="absolute top-4 right-4 flex items-center space-x-2 bg-[#1a3a52] hover:bg-[#0f2a3d] text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl z-40"
        title="Ver analytics de cliques"
      >
        <BarChart3 className="w-4 h-4" />
        <span className="text-sm font-medium">{totalClicks}</span>
      </button>

      {/* Main Card Container */}
      <div
        className={`relative w-full max-w-md transform transition-all duration-700 ${
          isLoading ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Card Wrapper with Premium Shadow */}
        <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#e5e7eb] hover:shadow-3xl transition-shadow duration-300">
          {/* Top Border Accent - Gold Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#d4a574] to-transparent"></div>

          {/* Content Container */}
          <div className="px-8 py-12 flex flex-col items-center text-center space-y-8">
            {/* Logo Section with Frame */}
            <div className="relative">
              {/* Decorative Frame */}
              <div className="absolute inset-0 -m-4 rounded-xl border-2 border-[#d4a574] opacity-30 animate-pulse"></div>

              {/* Logo Image */}
              <div className="relative w-40 h-40 flex items-center justify-center">
                <img
                  src="/images/falface-logo.jpg"
                  alt="Falface Logo"
                  className="w-full h-full object-contain drop-shadow-lg hover:drop-shadow-xl transition-all duration-300"
                />
              </div>

              {/* Security Indicator */}
              <div className="absolute -bottom-2 -right-2 bg-[#1a3a52] rounded-full p-2 shadow-lg">
                <Shield className="w-5 h-5 text-[#d4a574]" />
              </div>
            </div>

            {/* Company Info Section */}
            <div className="space-y-3 w-full">
              <h1
                className="text-3xl font-bold text-[#1a3a52]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                FALFACE
              </h1>
              <p className="text-sm font-medium text-[#d4a574] tracking-widest">
                SEGURANÇA & MONITORAMENTO
              </p>
              <p className="text-xs font-bold text-[#1a3a52] leading-relaxed">
                CFTV • Alarme • Cerca Elétrica • Monitoramento 24h
              </p>
            </div>

            {/* Divider with Security Icon */}
            <div className="w-full flex items-center justify-center space-x-3">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#d4a574]"></div>
              <Eye className="w-4 h-4 text-[#d4a574]" />
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#d4a574]"></div>
            </div>

            {/* Description */}
            <p className="text-sm text-[#4B5563] leading-relaxed max-w-xs">
              Proteção inteligente para sua propriedade. Tecnologia de ponta em segurança
              eletrônica e monitoramento contínuo.
            </p>

            {/* Links Section */}
            <div className="w-full space-y-3 pt-4">
              {links.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id, link.label, link.url)}
                    onMouseEnter={() => setHoveredLink(link.id)}
                    onMouseLeave={() => setHoveredLink(null)}
                    className="group block w-full text-left"
                  >
                    <div className="relative overflow-hidden rounded-lg bg-gradient-to-r from-[#1a3a52] to-[#2d5a7b] p-4 transition-all duration-300 hover:shadow-lg hover:from-[#0f2a3d] hover:to-[#1a3a52] border border-[#d4a574] border-opacity-0 group-hover:border-opacity-100">
                      {/* Hover Background Glow */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#d4a574] to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>

                      {/* Content */}
                      <div className="relative flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Icon
                            className={`w-5 h-5 transition-all duration-300 ${
                              hoveredLink === link.id
                                ? 'text-[#d4a574] scale-110'
                                : 'text-white'
                            }`}
                          />
                          <div className="text-left">
                            <p className="font-semibold text-white text-sm">{link.label}</p>
                            <p className="text-xs text-gray-300">{link.description}</p>
                          </div>
                        </div>
                        <Zap
                          className={`w-4 h-4 transition-all duration-300 ${
                            hoveredLink === link.id
                              ? 'text-[#d4a574] opacity-100'
                              : 'text-white opacity-50'
                          }`}
                        />
                      </div>

                      {/* Scanning Line Effect on Hover */}
                      {hoveredLink === link.id && (
                        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#d4a574] to-transparent animate-pulse"></div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer Info */}
            <div className="pt-4 border-t border-[#e5e7eb] w-full">
              <p className="text-sm text-[#6B7280] font-medium">
                Proteção que você confia • Tecnologia que funciona
              </p>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#d4a574] rounded-full opacity-5 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#1a3a52] rounded-full opacity-5 blur-3xl pointer-events-none"></div>
      </div>

      {/* Loading Indicator */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="space-y-4">
            <div className="w-12 h-12 border-2 border-[#d4a574] border-t-[#1a3a52] rounded-full animate-spin mx-auto"></div>
            <p className="text-xs text-[#6B7280] font-medium">Inicializando segurança...</p>
          </div>
        </div>
      )}

      {/* Analytics Dashboard Modal */}
      <AnalyticsDashboard isOpen={showAnalytics} onClose={() => setShowAnalytics(false)} />
    </div>
  );
}
