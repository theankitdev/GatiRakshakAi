import React, { createContext, useContext, useState } from "react";
import { zones as seed } from "../data/demo";
type Ctx = {
  zones: any[];
  alerts: any[];
  reports: any[];
  speed: number;
  setSpeed: (n: number) => void;
  addReport: (r: any) => void;
  resolve: (id: string) => void;
};
const C = createContext<Ctx | null>(null);
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [zones] = useState(seed);
  const [alerts, setAlerts] = useState([
    {
      id: "a1",
      title: "Overspeeding detected",
      subtitle: "NH-44 · Sample speed 78 km/h (limit 60)",
      time: "2 min ago",
      severity: "High",
      status: "Active",
    },
    {
      id: "a2",
      title: "Risk zone ahead",
      subtitle: "Sharp curve · 500 m",
      time: "5 min ago",
      severity: "Medium",
      status: "Active",
    },
    {
      id: "a3",
      title: "Speed normalized",
      subtitle: "Sample journey · within limit",
      time: "8 min ago",
      severity: "Low",
      status: "Resolved",
    },
  ]);
  const [reports, setReports] = useState<any[]>([]);
  const [speed, setSpeed] = useState(52);
  const value = {
    zones,
    alerts,
    reports,
    speed,
    setSpeed,
    addReport: (r: any) => {
      setReports((p) => [r, ...p]);
      setAlerts((p) => [
        {
          id: r.id,
          title: "New road hazard report",
          subtitle: r.category + " · " + r.location,
          time: "Just now",
          severity: "Medium",
          status: "Active",
        },
        ...p,
      ]);
    },
    resolve: (id: string) =>
      setAlerts((p) =>
        p.map((a) => (a.id === id ? { ...a, status: "Resolved" } : a)),
      ),
  };
  return <C.Provider value={value}>{children}</C.Provider>;
}
export function useApp() {
  const v = useContext(C);
  if (!v) throw Error("AppProvider missing");
  return v;
}
