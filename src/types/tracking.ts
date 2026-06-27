export type QueueStatus =
  | "waiting"
  | "running"
  | "completed"
  | "skipped"
  | "cancelled";

export interface TrackingToken {
  displayToken: string;
  trackingCode: string;
  tokenNumber?: number;
  queueDate?: string;
  status: QueueStatus;
  position?: number;
  peopleBefore: number;
  estimatedWaitMinutes: number;
  calledAt?: string;
  completedAt?: string;
}

export interface TrackingPatient {
  _id?: string;
  name: string;
}

export interface TrackingDoctor {
  _id?: string;
  name: string;
  specialization?: string;
}

export interface TrackingHospital {
  name: string;
  code?: string;
  phone?: string;
  email?: string;
  address?: string;
  openingTime?: string;
  closingTime?: string;
}

export interface CurrentTokenInfo {
  displayToken: string;
  status: QueueStatus;
}

export interface TrackingInfo {
  token: TrackingToken;
  patient: TrackingPatient;
  doctor: TrackingDoctor;
  hospital: TrackingHospital | null;
  currentToken: CurrentTokenInfo | null;
  queueStatus?: string;
  lastUpdated?: string;
}

export interface ApiSuccessResponse<T> {
  success: boolean;
  data: T;
}

export interface ApiErrorBody {
  success?: boolean;
  error?: {
    message?: string;
    code?: string;
  };
  message?: string;
}
