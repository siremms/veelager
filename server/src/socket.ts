import { Server } from "socket.io";
import { verifyToken } from "./lib/jwt";

export let io: Server;

export function initSocket(httpServer: any) {
  io = new Server(httpServer, { cors: { origin: process.env.CLIENT_URL, credentials: true } });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      const payload = verifyToken(token);
      (socket as any).userId = payload.userId;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", (socket) => {
    const userId = (socket as any).userId;
    socket.join(`user:${userId}`);

    socket.on("thread:join", (threadId: string) => socket.join(`thread:${threadId}`));
    socket.on("thread:leave", (threadId: string) => socket.leave(`thread:${threadId}`));
    socket.on("typing", ({ threadId }) => {
      socket.to(`thread:${threadId}`).emit("typing", { userId, threadId });
    });
  });
}