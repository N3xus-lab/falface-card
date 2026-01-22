import { useState, useEffect, useCallback } from 'react';

export interface ClickData {
  linkId: string;
  label: string;
  timestamp: number;
  count: number;
  lastClickTime: number;
}

export interface AnalyticsData {
  [key: string]: ClickData;
}

const STORAGE_KEY = 'falface_click_analytics';

export function useClickAnalytics() {
  const [analytics, setAnalytics] = useState<AnalyticsData>({});

  // Carregar dados do localStorage ao inicializar
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setAnalytics(JSON.parse(stored));
      } catch (error) {
        console.error('Erro ao carregar analytics:', error);
      }
    }
  }, []);

  // Registrar clique em um link
  const trackClick = useCallback((linkId: string, label: string) => {
    setAnalytics((prev) => {
      const updated = { ...prev };
      const now = Date.now();

      if (updated[linkId]) {
        updated[linkId] = {
          ...updated[linkId],
          count: updated[linkId].count + 1,
          lastClickTime: now,
        };
      } else {
        updated[linkId] = {
          linkId,
          label,
          timestamp: now,
          count: 1,
          lastClickTime: now,
        };
      }

      // Salvar no localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Obter estatísticas formatadas
  const getStats = useCallback(() => {
    const stats = Object.values(analytics).map((item) => ({
      ...item,
      percentage:
        Object.values(analytics).length > 0
          ? (
              (item.count /
                Object.values(analytics).reduce((sum, a) => sum + a.count, 0)) *
              100
            ).toFixed(1)
          : '0',
    }));

    return stats.sort((a, b) => b.count - a.count);
  }, [analytics]);

  // Obter total de cliques
  const getTotalClicks = useCallback(() => {
    return Object.values(analytics).reduce((sum, item) => sum + item.count, 0);
  }, [analytics]);

  // Limpar dados
  const clearAnalytics = useCallback(() => {
    setAnalytics({});
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // Exportar dados como JSON
  const exportData = useCallback(() => {
    const data = {
      exportDate: new Date().toISOString(),
      totalClicks: getTotalClicks(),
      stats: getStats(),
    };
    return JSON.stringify(data, null, 2);
  }, [getTotalClicks, getStats]);

  return {
    analytics,
    trackClick,
    getStats,
    getTotalClicks,
    clearAnalytics,
    exportData,
  };
}
