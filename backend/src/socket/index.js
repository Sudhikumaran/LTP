import { Server } from 'socket.io';
import { verifyAccessToken } from '../utils/jwt.js';
import { logger } from '../utils/logger.js';
import { config } from '../config/env.js';

export const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: config.socket.corsOrigin,
      credentials: true,
    },
  });

  // Authentication middleware
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.query.token;

      if (!token) {
        return next(new Error('Authentication token required'));
      }

      const decoded = verifyAccessToken(token);
      socket.userId = decoded.userId;
      socket.userRole = decoded.role;

      next();
    } catch (error) {
      logger.error('Socket authentication error:', error);
      next(new Error('Invalid or expired token'));
    }
  });

  // Connection handler
  io.on('connection', (socket) => {
    logger.info(`Client connected: ${socket.id} (User: ${socket.userId})`);

    // Join user-specific room
    socket.join(`user:${socket.userId}`);

    // Handle drive room subscription (for applicant boards)
    socket.on('join:drive', (data) => {
      const { driveId } = data;
      if (driveId) {
        socket.join(`drive:${driveId}`);
        logger.info(`User ${socket.userId} joined drive room: ${driveId}`);
      }
    });

    socket.on('leave:drive', (data) => {
      const { driveId } = data;
      if (driveId) {
        socket.leave(`drive:${driveId}`);
        logger.info(`User ${socket.userId} left drive room: ${driveId}`);
      }
    });

    // Handle notification read sync
    socket.on('notifications:read', (data) => {
      const { notificationId } = data;
      logger.info(`Notification ${notificationId} marked as read by user ${socket.userId}`);
      // This event is just for logging; actual marking is done via REST API
    });

    // Disconnect handler
    socket.on('disconnect', () => {
      logger.info(`Client disconnected: ${socket.id} (User: ${socket.userId})`);
    });

    // Error handler
    socket.on('error', (error) => {
      logger.error(`Socket error for ${socket.id}:`, error);
    });
  });

  return io;
};

// Helper function to emit events (can be called from controllers)
export const emitToUser = (io, userId, event, data) => {
  io.to(`user:${userId}`).emit(event, data);
};

export const emitToDrive = (io, driveId, event, data) => {
  io.to(`drive:${driveId}`).emit(event, data);
};
