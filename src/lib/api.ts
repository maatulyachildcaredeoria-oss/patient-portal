import axios, { AxiosError } from "axios";

import { API_BASE_URL } from "@/lib/constants";
import { normalizeTokenInput } from "@/lib/utils";
import type { ApiErrorBody, ApiSuccessResponse, TrackingInfo } from "@/types/tracking";

export class TrackingApiError extends Error {
  code?: string;
  status?: number;

  constructor(message: string, code?: string, status?: number) {
    super(message);
    this.name = "TrackingApiError";
    this.code = code;
    this.status = status;
  }
}

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    Accept: "application/json",
  },
});

export async function fetchTracking(token: string): Promise<TrackingInfo> {
  const normalized = normalizeTokenInput(token);

  try {
    const response = await client.get<ApiSuccessResponse<TrackingInfo>>(
      `/track/${encodeURIComponent(normalized)}`,
    );
    return response.data.data;
  } catch (error) {
    throw mapTrackingError(error);
  }
}

function mapTrackingError(error: unknown): TrackingApiError {
  if (!axios.isAxiosError(error)) {
    return new TrackingApiError("Unable to reach the hospital server.");
  }

  const axiosError = error as AxiosError<ApiErrorBody>;
  const status = axiosError.response?.status;
  const payload = axiosError.response?.data;
  const message =
    payload?.error?.message ??
    payload?.message ??
    (status === 404
      ? "Token not found. Please check your token number."
      : "Something went wrong while fetching your queue status.");

  return new TrackingApiError(message, payload?.error?.code, status);
}
