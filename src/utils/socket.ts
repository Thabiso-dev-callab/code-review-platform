import { Server as IOServer } from 'socket.io';
let _io: IOServer | null = null;

export function initIo(io: IOServer) {
  _io = io;
}

export const io = {
  to: (room:string) => {
    if (!_io) return { emit: () => {} } as any;
    return _io.to(room);
  }
};
