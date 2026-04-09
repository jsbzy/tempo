"use client";

import { useState, useEffect, useCallback } from "react";
import { storage } from "@/lib/storage";
import { STORAGE_KEYS } from "@/lib/constants";
import type { Location } from "@/lib/types";

const DEFAULT_LOCATION: Location = {
  lat: 40.7128,
  lng: -74.006,
  city: "New York",
  source: "manual",
};

export function useLocation() {
  const [location, setLocation] = useState<Location>(() => {
    return storage.get<Location>(STORAGE_KEYS.location) || DEFAULT_LOCATION;
  });

  useEffect(() => {
    const saved = storage.get<Location>(STORAGE_KEYS.location);
    if (saved) {
      setLocation(saved);
      return;
    }

    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc: Location = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          source: "auto",
        };
        storage.set(STORAGE_KEYS.location, loc);
        setLocation(loc);
      },
      () => {
        // Geolocation denied — keep default
      }
    );
  }, []);

  const setManualLocation = useCallback((lat: number, lng: number, city: string) => {
    const loc: Location = { lat, lng, city, source: "manual" };
    storage.set(STORAGE_KEYS.location, loc);
    setLocation(loc);
  }, []);

  const resetToAuto = useCallback(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      const loc: Location = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        source: "auto",
      };
      storage.set(STORAGE_KEYS.location, loc);
      setLocation(loc);
    });
  }, []);

  return { location, setManualLocation, resetToAuto };
}
