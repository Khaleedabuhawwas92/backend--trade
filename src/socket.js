import jwt from 'jsonwebtoken';

export function initSocket(io) {
  io.use((socket, next) => {
    try {
      const hdr = socket.handshake.headers?.authorization || '';
      const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : '';
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      socket.data.subscriberId = payload.sub;
      next();
    } catch (e) {
      next(new Error('unauthorized'));
    }
  });

  io.on('connection', (socket) => {
    const sid = socket.data.subscriberId;
    socket.join(`subscriber:${sid}`);
    socket.emit('ready', { ok: true, subscriberId: sid });
  });
}
