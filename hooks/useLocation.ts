import { useCallback, useEffect, useState } from "react";
import * as Location from "expo-location";
export function useLocation() {
  const [coords, setCoords] = useState<any>(null);
  const [speedKmh, setSpeed] = useState<number | null>(null);
  const [status, setStatus] = useState("idle");
  const refresh = useCallback(async () => {
    setStatus("loading");
    try {
      const p = await Location.requestForegroundPermissionsAsync();
      if (p.status !== "granted") {
        setStatus("denied");
        return;
      }
      const l = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setCoords(l.coords);
      if (l.coords.speed != null && l.coords.speed >= 0)
        setSpeed(l.coords.speed * 3.6);
      setStatus("granted");
    } catch {
      setStatus("error");
    }
  }, []);
  useEffect(() => {
    let sub: any;
    let live = true;
    (async () => {
      try {
        const p = await Location.getForegroundPermissionsAsync();
        if (p.status === "granted")
          sub = await Location.watchPositionAsync(
            {
              accuracy: Location.Accuracy.Balanced,
              timeInterval: 4000,
              distanceInterval: 8,
            },
            (l) => {
              if (live) {
                setCoords(l.coords);
                if (l.coords.speed != null && l.coords.speed >= 0)
                  setSpeed(l.coords.speed * 3.6);
                setStatus("granted");
              }
            },
          );
      } catch {
        if (live) setStatus("error");
      }
    })();
    return () => {
      live = false;
      sub?.remove();
    };
  }, []);
  return { coords, speedKmh, status, refresh };
}
