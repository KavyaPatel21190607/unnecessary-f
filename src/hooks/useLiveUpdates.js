import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { connectSocket } from '../api/socket.js';
import { useAuth } from '../state/AuthContext.jsx';

export function useLiveUpdates() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!user) return undefined;
    const socket = connectSocket();
    const invalidate = () => {
      queryClient.invalidateQueries({ queryKey: ['devices'] });
      queryClient.invalidateQueries({ queryKey: ['timeline'] });
      queryClient.invalidateQueries({ queryKey: ['history'] });
      queryClient.invalidateQueries({ queryKey: ['media'] });
      queryClient.invalidateQueries({ queryKey: ['commands'] });
    };
    socket.on('device:update', invalidate);
    socket.on('location:update', invalidate);
    socket.on('battery:update', invalidate);
    socket.on('movement:update', invalidate);
    socket.on('activity:new', invalidate);
    socket.on('media:new', invalidate);
    socket.on('command:update', invalidate);
    return () => {
      socket.off('device:update', invalidate);
      socket.off('location:update', invalidate);
      socket.off('battery:update', invalidate);
      socket.off('movement:update', invalidate);
      socket.off('activity:new', invalidate);
      socket.off('media:new', invalidate);
      socket.off('command:update', invalidate);
    };
  }, [user, queryClient]);
}
