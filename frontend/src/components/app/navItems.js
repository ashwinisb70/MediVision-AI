import { ClipboardList, LayoutDashboard, Settings, Stethoscope, UserRound } from "lucide-react";

export const APP_NAV = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Symptom Checker", to: "/symptom-checker", icon: Stethoscope, also: ["/result"] },
  { label: "History", to: "/history", icon: ClipboardList },
  { label: "Profile", to: "/profile", icon: UserRound },
];

export const SETTINGS_NAV = { label: "Settings", to: "/settings", icon: Settings };

export function isNavActive(item, pathname) {
  return pathname === item.to || (item.also || []).some((p) => pathname.startsWith(p));
}
