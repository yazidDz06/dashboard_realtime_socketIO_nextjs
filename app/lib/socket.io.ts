import { io, Socket } from 'socket.io-client';
//initialiser les sockets et attribuer une seule cconnexion(singleton pattern)
const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001';

  //stocker la connexion
let socket: Socket | null = null;


export const getSocket = (): Socket => {
    //s'assurer que la connexion est établie une seule fois
  if (typeof window === 'undefined') {
    //s'assurer d'executer la connexion coté client surement
    throw new Error('Socket client only');
  }

  if (!socket) {
    //si la connexion n'est pas établi, on va la créer
    socket = io(SOCKET_URL, {
      autoConnect: false, //connecter seulement si la connexion existe
      transports: ['websocket'],
      withCredentials: true, //pour jwt
    });
  }

  return socket;
};
// On récupère l'instance (créée ou existante)
export const connectSocket = () => {
  if (typeof window === 'undefined') return null;

  const socket = getSocket();
  if (!socket.connected) {
    socket.connect();// On allume le moteur
  }
  return socket;
};

export const disconnectSocket = () => {
  socket?.disconnect();
  socket = null;// On vide la mémoire pour pouvoir recommencer à zéro plus tard
};

export const requestStats = () => {
  const socket = getSocket();
  if (socket.connected) {
    socket.emit('requestStats');//matches with server where i set requestStats(subscribeMessage)
  }
};
