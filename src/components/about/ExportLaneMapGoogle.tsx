"use client";

import { exportLaneMarkerIconUrl } from "@/components/about/export-lane-marker-icon";
import {
  APIProvider,
  Map,
  Marker,
  Polyline,
  useApiIsLoaded,
} from "@vis.gl/react-google-maps";
import {
  exportLaneHubs,
  exportLaneMapView,
} from "@/data/export-lanes";
import { getGoogleMapsApiKey } from "@/lib/google-maps-api";
import { greatCirclePoints } from "@/lib/great-circle";

const india = exportLaneHubs.india;

const lanes = [
  { id: "lane-uk", to: exportLaneHubs.uk },
  { id: "lane-usa", to: exportLaneHubs.usa },
  { id: "lane-uae", to: exportLaneHubs.uae },
] as const;

const hubList = [
  exportLaneHubs.india,
  exportLaneHubs.uk,
  exportLaneHubs.usa,
  exportLaneHubs.uae,
] as const;

const lanePaths = lanes.map((lane) => ({
  id: lane.id,
  destId: lane.to.id,
  path: greatCirclePoints(india, lane.to).map(([lat, lng]) => ({ lat, lng })),
}));

type ExportLaneMapGoogleProps = {
  highlightId: string | null;
  selectedId: string;
  onHubHover: (id: string | null) => void;
  onHubSelect: (id: string) => void;
};

function laneLit(
  highlightId: string | null,
  selectedId: string,
  destId: string,
) {
  const focus = highlightId ?? selectedId;
  return focus === india.id || focus === destId;
}

function ExportLaneMapGoogleMarkers({
  highlightId,
  selectedId,
  onHubHover,
  onHubSelect,
}: ExportLaneMapGoogleProps) {
  const apiReady = useApiIsLoaded();
  if (!apiReady) return null;

  return (
    <>
      {lanePaths.map((lane) => {
        const lit = laneLit(highlightId, selectedId, lane.destId);
        return (
          <Polyline
            key={lane.id}
            path={lane.path}
            geodesic
            strokeColor={lit ? "#e8c882" : "#a87a35"}
            strokeOpacity={lit ? 0.95 : 0.8}
            strokeWeight={lit ? 4 : 3}
            clickable={false}
            zIndex={1}
          />
        );
      })}

      {hubList.map((hub) => {
        const active =
          highlightId === hub.id || selectedId === hub.id;
        return (
          <Marker
            key={hub.id}
            position={{ lat: hub.lat, lng: hub.lng }}
            title={`${hub.label} — ${hub.region}`}
            icon={{
              url: exportLaneMarkerIconUrl(active),
              scaledSize: new google.maps.Size(48, 56),
              anchor: new google.maps.Point(24, 22),
            }}
            label={{
              text: hub.label.toUpperCase(),
              color: "#f8f5f0",
              fontSize: "10px",
              fontWeight: "700",
            }}
            zIndex={active ? 12 : 10}
            onMouseOver={() => onHubHover(hub.id)}
            onMouseOut={() => onHubHover(null)}
            onClick={() => onHubSelect(hub.id)}
          />
        );
      })}
    </>
  );
}

export function ExportLaneMapGoogle({
  highlightId,
  selectedId,
  onHubHover,
  onHubSelect,
}: ExportLaneMapGoogleProps) {
  const apiKey = getGoogleMapsApiKey();
  if (!apiKey) return null;

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        id="hbx-export-lanes"
        className="export-lane-map-surface h-full w-full"
        defaultCenter={exportLaneMapView.center}
        defaultZoom={exportLaneMapView.zoom}
        minZoom={exportLaneMapView.minZoom}
        maxZoom={exportLaneMapView.maxZoom}
        mapTypeId="hybrid"
        gestureHandling="greedy"
        scrollwheel
        streetViewControl={false}
        mapTypeControl={false}
        fullscreenControl
        zoomControl
        clickableIcons={false}
        restriction={{
          latLngBounds: {
            north: exportLaneMapView.restriction.north,
            south: exportLaneMapView.restriction.south,
            west: exportLaneMapView.restriction.west,
            east: exportLaneMapView.restriction.east,
          },
          strictBounds: true,
        }}
        reuseMaps
      >
        <ExportLaneMapGoogleMarkers
          highlightId={highlightId}
          selectedId={selectedId}
          onHubHover={onHubHover}
          onHubSelect={onHubSelect}
        />
      </Map>
    </APIProvider>
  );
}