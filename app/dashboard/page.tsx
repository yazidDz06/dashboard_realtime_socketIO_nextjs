'use client';

import { useRealtimeStats } from '../hooks/userealtimestats';
import { StatsCard } from '../components/StatsCard';
import { PurchasesChart } from '../components/charts/PurchasesCharts';
import { RevenueDisplay } from '../components/RevenueDisplay';

export default function DashboardPage() {
  const { stats, isConnected, error, refresh } = useRealtimeStats();

  if (error) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
           {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Dashboard Real-time</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={refresh}
            disabled={!isConnected}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
             Rafraîchir
          </button>
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
            <span className="text-sm text-gray-600">
              {isConnected ? 'Connecté' : 'Déconnecté'}
            </span>
          </div>
        </div>
      </div>

      {/* Timestamp */}
      {stats && (
        <p className="text-sm text-gray-500 mb-4">
          Dernière mise à jour: {new Date(stats.timestamp).toLocaleString('fr-FR')}
        </p>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-2">
        <StatsCard 
          title="Films" 
          value={stats?.films.total ?? 0}
         
          color="purple"
          loading={!stats}
        />
        <StatsCard 
          title="Utilisateurs" 
          value={stats?.users.total ?? 0}
          
          color="blue"
          loading={!stats}
        />
        <StatsCard 
          title="Achats" 
          value={stats?.purchases.total ?? 0}
          subtitle={`${stats?.purchases.paid ?? 0} payés`}
         
          color="green"
          loading={!stats}
        />
        <StatsCard 
          title="Revenu" 
          value={stats ? `${(stats.revenue.total / 100).toFixed(2)}€` : '0€'}
          subtitle="Total généré"
          
          color="orange"
          loading={!stats}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {stats && (
          <>
            <PurchasesChart 
              pending={stats.purchases.pending}
              paid={stats.purchases.paid}
              failed={stats.purchases.failed}
            />
            <RevenueDisplay totalRevenue={stats.revenue.total} />
          </>
        )}
      </div>

      {/* Détails des achats */}
      {stats && (
        <div className="mt-8 bg-white p-3 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Détails des achats</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{stats.purchases.paid}</p>
              <p className="text-sm text-gray-600">Payés</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{stats.purchases.pending}</p>
              <p className="text-sm text-gray-600">En attente</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">{stats.purchases.failed}</p>
              <p className="text-sm text-gray-600">Échoués</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}