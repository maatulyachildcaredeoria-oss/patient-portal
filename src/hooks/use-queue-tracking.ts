"use client";

import { useEffect, useState } from "react";

import { fetchTracking } from "@/lib/api";
import { joinTrackingRoom } from "@/lib/socket";
import { playTurnNotification } from "@/lib/sounds";
import type { TrackingInfo } from "@/types/tracking";

export function useQueueTracking(initialData: TrackingInfo | null, token: string) {
  const [data, setData] = useState<TrackingInfo | null>(initialData);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(!initialData);

  useEffect(() => {
    setData(initialData);
  }, [initialData]);

  useEffect(() => {
    let active = true;

    async function load() {
      setIsRefreshing(true);
      setError(null);
      try {
        const result = await fetchTracking(token);
        if (active) setData(result);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Unable to load tracking data");
        }
      } finally {
        if (active) setIsRefreshing(false);
      }
    }

    if (!initialData) {
      void load();
    }

    return () => {
      active = false;
    };
  }, [initialData, token]);

  useEffect(() => {
    const trackingCode = data?.token.trackingCode;
    if (!trackingCode) return;

    const cleanup = joinTrackingRoom(
      trackingCode,
      (payload) => {
        setData(payload);
        if (payload.token.status === "running") {
          playTurnNotification(`${trackingCode}-running`);
        }
      },
      (message) => setError(message),
    );

    return cleanup;
  }, [data?.token.trackingCode]);

  useEffect(() => {
    if (data?.token.status === "running" && data.token.trackingCode) {
      playTurnNotification(`${data.token.trackingCode}-running`);
    }
  }, [data?.token.status, data?.token.trackingCode]);

  return { data, error, isRefreshing };
}
