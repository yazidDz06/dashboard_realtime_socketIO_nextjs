'use client';

import { useState, useEffect, useRef } from 'react';
import { connectSocket, disconnectSocket, requestStats } from '@/app/lib/socket.io';
import { DashboardStats } from '@/app/types/stats';

export const useRealtimeStats = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const socketInitialized = useRef(false);

  useEffect(() => {
    // Éviter la double initialisation en mode strict
    if (socketInitialized.current) return;
    socketInitialized.current = true;

    const socket = connectSocket();
    if (!socket) return;

    socket.on('connect', () => {
      console.log('Connecté au WebSocket');
      setIsConnected(true);
      setError(null);
      // Demander les stats immédiatement
      requestStats();
    });

    socket.on('disconnect', () => {
      console.log(' Déconnecté du WebSocket');
      setIsConnected(false);
    });

    socket.on('connect_error', (err) => {
      console.error('Erreur de connexion:', err);
      setError('Impossible de se connecter au serveur');
      setIsConnected(false);
    });

    //  Écouter 'statsUpdate'
    socket.on('statsUpdate', (data: DashboardStats) => {
      console.log(' Stats reçues:', data);
      setStats(data);
      setError(null);
    });

    //  Écouter les erreurs
    socket.on('statsError', (data: { message: string }) => {
      console.error('Erreur stats:', data.message);
      setError(data.message);
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('connect_error');
      socket.off('statsUpdate');
      socket.off('statsError');
      disconnectSocket();
      socketInitialized.current = false;
    };
  }, []);

  const refresh = () => {
    requestStats();
  };

  return { stats, isConnected, error, refresh };
};