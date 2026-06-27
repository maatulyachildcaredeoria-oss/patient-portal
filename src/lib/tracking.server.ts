import { fetchTracking, TrackingApiError } from "@/lib/api";

export async function getInitialTrackingState(token: string) {
  try {
    const data = await fetchTracking(token);
    return { data, error: null, status: 200 as const };
  } catch (error) {
    if (error instanceof TrackingApiError) {
      return {
        data: null,
        error: error.message,
        status: error.status ?? 500,
      };
    }
    return {
      data: null,
      error: "Unable to load tracking information.",
      status: 500,
    };
  }
}
