
import { useEffect, useRef } from "react";

import {
  Map,
  NavigationControl,
  setWorkerUrl,
} from "maplibre-gl";

import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";

import "maplibre-gl/dist/maplibre-gl.css";

// Configure MapLibre worker for Vite
setWorkerUrl(workerUrl);

function MapView() {
  const mapContainer = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new Map({
      container: mapContainer.current,

      // Map style
      style: "https://demotiles.maplibre.org/style.json",

      // Centre on Nepal
      center: [84.124, 28.3949],

      // Initial zoom
      zoom: 6,

      // Restrict map movement around Nepal
      maxBounds: [
        [79.5, 25.8],
        [88.5, 31.0],
      ],

      minZoom: 5,
      maxZoom: 14,

      // Avoid repeated world copies
      renderWorldCopies: false,
    });

    // Add zoom controls
    map.addControl(
      new NavigationControl(),
      "top-right"
    );

    return () => {
      map.remove();
    };
  }, []);

  return (
    <div
      ref={mapContainer}
      style={{
        width: "100%",
        height: "100%",
      }}
    />
  );
}

export default MapView;
