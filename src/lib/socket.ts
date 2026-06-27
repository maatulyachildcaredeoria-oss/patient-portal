"use client";

import { io, type Socket } from "socket.io-client";

import { SOCKET_URL } from "@/lib/constants";
import type { TrackingInfo } from "@/types/tracking";

let socket: Socket | null = null;

export function getTrackingSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ["websocket", "polling"],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });
  }

  return socket;
}

export function joinTrackingRoom(
  trackingCode: string,
  onUpdate: (data: TrackingInfo) => void,
  onError?: (message: string, code?: string) => void,
) {
  const instance = getTrackingSocket();

  const handleUpdate = (payload: TrackingInfo) => onUpdate(payload);
  const handleError = (payload: { message?: string; code?: string }) => {
    onError?.(payload.message ?? "Live update failed", payload.code);
  };

  instance.emit("join:track", { trackingCode });
  instance.on("token:update", handleUpdate);
  instance.on("token:error", handleError);

  return () => {
    instance.emit("leave:track", { trackingCode });
    instance.off("token:update", handleUpdate);
    instance.off("token:error", handleError);
  };
}
