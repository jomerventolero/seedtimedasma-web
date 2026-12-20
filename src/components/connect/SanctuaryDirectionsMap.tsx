"use client";

import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const CHURCH_COORDS: [number, number] = [14.3162976, 120.9683693];

export interface MapOrigin {
  lat: number;
  lng: number;
  label: string;
}

interface SanctuaryDirectionsMapProps {
  origin: MapOrigin | null;
  routeCoordinates: Array<[number, number]>;
  isFallbackRoute?: boolean;
}

export default function SanctuaryDirectionsMap({
  origin,
  routeCoordinates,
  isFallbackRoute = false,
}: SanctuaryDirectionsMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: CHURCH_COORDS,
      zoom: 15,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);

    mapRef.current = map;
    layerGroupRef.current = group;

    return () => {
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    const churchIcon = L.divIcon({
      className: "",
      iconSize: [34, 34],
      iconAnchor: [17, 17],
      html: `<div style="position:relative;width:34px;height:34px;display:flex;align-items:center;justify-content:center;">
        <span style="position:absolute;inset:0;border-radius:9999px;background:rgba(200,106,43,0.28);"></span>
        <span style="position:relative;width:16px;height:16px;border-radius:9999px;background:#C86A2B;border:2.5px solid #FAF7F2;box-shadow:0 4px 12px rgba(18,16,14,0.35);"></span>
      </div>`,
    });

    const churchMarker = L.marker(CHURCH_COORDS, { icon: churchIcon }).addTo(group);
    churchMarker.bindPopup(
      `<div style="font-family:var(--font-plus-jakarta),sans-serif;padding:2px 4px;">
        <p style="font-weight:700;font-size:13px;margin:0 0 2px;color:#F7F3EC;">Seedtime &amp; Harvest Church International</p>
        <p style="font-size:11px;margin:0;color:#B5ACA0;">BLK F15 Lot 1, Brgy. San Nicolas II, Dasmariñas</p>
      </div>`
    );

    if (routeCoordinates.length >= 2) {
      L.polyline(routeCoordinates, {
        color: "#C86A2B",
        weight: 4.5,
        opacity: 0.9,
        dashArray: isFallbackRoute ? "8 8" : undefined,
      }).addTo(group);
    }

    if (origin) {
      const originIcon = L.divIcon({
        className: "",
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        html: `<div style="position:relative;width:28px;height:28px;display:flex;align-items:center;justify-content:center;">
          <span style="position:absolute;inset:0;border-radius:9999px;background:rgba(62,86,65,0.28);"></span>
          <span style="position:relative;width:14px;height:14px;border-radius:9999px;background:#3E5641;border:2.5px solid #FAF7F2;box-shadow:0 3px 10px rgba(18,16,14,0.3);"></span>
        </div>`,
      });

      const originMarker = L.marker([origin.lat, origin.lng], {
        icon: originIcon,
      }).addTo(group);

      const popupContainer = document.createElement("div");
      popupContainer.style.fontFamily = "var(--font-plus-jakarta), sans-serif";
      popupContainer.style.padding = "2px 4px";

      const popupHeading = document.createElement("p");
      popupHeading.style.fontWeight = "700";
      popupHeading.style.fontSize = "12px";
      popupHeading.style.margin = "0 0 2px";
      popupHeading.style.color = "#E2A25E";
      popupHeading.textContent = "Starting Point";

      const popupText = document.createElement("p");
      popupText.style.fontSize = "11px";
      popupText.style.margin = "0";
      popupText.style.color = "#F7F3EC";
      popupText.textContent = origin.label;

      popupContainer.appendChild(popupHeading);
      popupContainer.appendChild(popupText);
      originMarker.bindPopup(popupContainer);

      const boundsPoints: Array<[number, number]> =
        routeCoordinates.length >= 2
          ? routeCoordinates
          : [
              [origin.lat, origin.lng],
              CHURCH_COORDS,
            ];
      map.fitBounds(L.latLngBounds(boundsPoints), {
        padding: [42, 42],
        maxZoom: 16,
      });
    } else {
      map.setView(CHURCH_COORDS, 16);
      churchMarker.openPopup();
    }
  }, [origin, routeCoordinates, isFallbackRoute]);

  return (
    <div
      ref={containerRef}
      className="sanctuary-osm-map relative isolate z-0 h-[320px] w-full rounded-2xl bg-[#EAE2D6] sm:h-[360px]"
    />
  );
}
