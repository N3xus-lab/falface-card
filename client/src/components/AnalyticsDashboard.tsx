import { BarChart3, Download, Trash2, X } from 'lucide-react';
import { useClickAnalytics } from '@/hooks/useClickAnalytics';

interface AnalyticsDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AnalyticsDashboard({ isOpen, onClose }: AnalyticsDashboardProps) {
  const { getStats, getTotalClicks, clearAnalytics, exportData } = useClickAnalytics();

  if (!isOpen) return null;

  const stats = getStats();
  const totalClicks = getTotalClicks();

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `falface-analytics-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    if (window.confirm('Tem certeza que deseja limpar todos os dados de analytics?')) {
      clearAnalytics();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-96 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#1a3a52] to-[#2d5a7b] px-6 py-4 flex items-center justify-between border-b border-[#d4a574]">
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-[#d4a574]" />
            <h2 className="text-lg font-bold text-white">Analytics</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Total Cliques */}
          <div className="bg-gradient-to-br from-[#f8f9fa] to-[#e5e7eb] rounded-lg p-4 border border-[#d4a574]">
            <p className="text-sm text-[#6B7280] mb-1">Total de Cliques</p>
            <p className="text-3xl font-bold text-[#1a3a52]">{totalClicks}</p>
          </div>

          {/* Stats List */}
          {stats.length > 0 ? (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#1a3a52]">Engajamento por Link</h3>
              {stats.map((stat) => (
                <div key={stat.linkId} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#1a3a52]">{stat.label}</span>
                    <span className="text-xs font-bold text-[#d4a574]">{stat.count} cliques</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-[#1a3a52] to-[#d4a574] h-full transition-all duration-300"
                      style={{ width: `${stat.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-[#6B7280]">{stat.percentage}% do total</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-sm text-[#6B7280]">Nenhum clique registrado ainda</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-4 border-t border-[#e5e7eb]">
            <button
              onClick={handleExport}
              disabled={totalClicks === 0}
              className="flex-1 flex items-center justify-center space-x-2 bg-[#1a3a52] hover:bg-[#0f2a3d] disabled:opacity-50 disabled:cursor-not-allowed text-white py-2 rounded-lg transition-colors text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              <span>Exportar</span>
            </button>
            <button
              onClick={handleClear}
              disabled={totalClicks === 0}
              className="flex-1 flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-2 rounded-lg transition-colors text-sm font-medium"
            >
              <Trash2 className="w-4 h-4" />
              <span>Limpar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
