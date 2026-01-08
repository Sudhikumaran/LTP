import { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { SOCKET_URL } from '../utils/constants';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const SocketContext = createContext(null);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within SocketProvider');
  }
  return context;
};

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [connected, setConnected] = useState(false);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated || !user) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
        setConnected(false);
      }
      return;
    }

    const accessToken = localStorage.getItem('accessToken');
    if (!accessToken) return;

    const newSocket = io(SOCKET_URL, {
      query: { token: accessToken },
      auth: { token: accessToken },
      transports: ['websocket', 'polling'],
    });

    newSocket.on('connect', () => {
      console.log('Socket connected');
      setConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('Socket disconnected');
      setConnected(false);
    });

    newSocket.on('connect_error', (error) => {
      // Silently log - don't show errors for unauthenticated users
      if (isAuthenticated) {
        console.error('Socket connection error:', error);
      }
      setConnected(false);
    });

    // Listen for new drives
    newSocket.on('drive:new', (data) => {
      toast.success(`New placement drive: ${data.drive.companyName}`, {
        duration: 5000,
      });
    });

    // Listen for application status changes
    newSocket.on('application:status', (data) => {
      toast(
        `${data.companyName}: Your application status is now ${data.status}`,
        {
          icon: data.status === 'selected' ? '🎉' : '📢',
          duration: 6000,
        }
      );
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, [isAuthenticated, user]);

  const joinDriveRoom = (driveId) => {
    if (socket && connected) {
      socket.emit('join:drive', { driveId });
    }
  };

  const leaveDriveRoom = (driveId) => {
    if (socket && connected) {
      socket.emit('leave:drive', { driveId });
    }
  };

  const value = {
    socket,
    connected,
    joinDriveRoom,
    leaveDriveRoom,
  };

  return <SocketContext.Provider value={value}>{children}</SocketContext.Provider>;
};
