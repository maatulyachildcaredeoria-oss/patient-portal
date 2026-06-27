export const APP_NAME = "QueueCare Patient Portal";
export const HOSPITAL_NAME = "Maatulya Child Care";
export const TAGLINE = "Track Your Queue Live";

export const HOSPITAL_DETAILS = {
  name: HOSPITAL_NAME,
  address:
    "1st Floor, Harmony Complex, Opposite Jila Panchayat Gate, Civil Lines Road, Deoria, U.P. - 274001",
  phone: "+91-8882006566",
  email: "maatulyachildcare@gmail.com",
  openingTime: "09:00",
  closingTime: "18:00",
} as const;

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api/v1";

export const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:3000";

export const TOKEN_PATTERN = /^[A-Z]+\d{1,4}$/;

export const COLORS = {
  primary: "#2563EB",
  background: "#F8FAFC",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  text: "#0F172A",
} as const;
