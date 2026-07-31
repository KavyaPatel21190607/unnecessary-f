import { io } from 'socket.io-client';
import { getInMemoryToken } from './client.js';

let socket;

export function connectSocket() {
  if (socket?.connected) return socket;
  socket = io(import.meta.env.VITE_API_URL || 'https://unnecessary-project-production.up.railway.app', {
    auth: { token: getInMemoryToken() },
    withCredentials: true,
    transports: ['websocket']
  });
  return socket;
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = undefined;
}

