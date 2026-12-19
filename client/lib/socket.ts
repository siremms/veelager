import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket && typeof window !== "undefined") {
    const token = localStorage.getItem("vlg_token");
    socket = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000", {
      auth: { token },
      transports: ["websocket"],
    });
  }
  return socket!;
}

export function disconnectSocket() {
  socket?.disconnect();
  socket = null;
}