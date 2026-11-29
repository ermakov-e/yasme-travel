import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import styled from "styled-components";
import { Skeleton } from "@mui/material";
import { MapOutlined as MapIcon } from "@mui/icons-material";

// @spec groups-003

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  label?: string;
  /** primary — основная точка (группа), secondary — дополнительные (альбомы). */
  variant?: "primary" | "secondary";
}

export interface MapViewProps {
  readonly markers: MapMarker[];
  /** false — статичная карта-превью без жестов и контролов. */
  readonly interactive?: boolean;
  readonly className?: string;
}

const MARKER_CLASS = "map-view-marker";
const FIT_PADDING: [number, number] = [40, 40];
const SINGLE_MARKER_ZOOM = 12;
const FALLBACK_CENTER: [number, number] = [55.7558, 37.6173];

const icons = {
  primary: L.divIcon({
    className: `${MARKER_CLASS} ${MARKER_CLASS}--primary`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    popupAnchor: [0, -11],
  }),
  secondary: L.divIcon({
    className: `${MARKER_CLASS} ${MARKER_CLASS}--secondary`,
    iconSize: [16, 16],
    iconAnchor: [8, 8],
    popupAnchor: [0, -8],
  }),
};

const Wrapper = styled.div`
  position: relative;
  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.grey[100]};

  .leaflet-container {
    width: 100%;
    height: 100%;
    background-color: ${({ theme }) => theme.colors.grey[100]};
    font-family: ${({ theme }) => theme.typography.fontFamily};
  }

  .${MARKER_CLASS} {
    border-radius: ${({ theme }) => theme.borderRadius.full};
    border: 3px solid ${({ theme }) => theme.colors.background.paper};
    box-shadow: ${({ theme }) => theme.shadows.md};
  }

  .${MARKER_CLASS}--primary {
    background-color: ${({ theme }) => theme.colors.primary};
  }

  .${MARKER_CLASS}--secondary {
    background-color: ${({ theme }) => theme.colors.secondaryDark};
  }
`;

const Placeholder = styled.div`
  position: absolute;
  inset: 0;
  z-index: ${({ theme }) => theme.zIndex.dropdown};
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
`;

const PlaceholderSkeleton = styled(Skeleton)`
  && {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: none;
    border-radius: 0;
  }
`;

const PlaceholderIcon = styled(MapIcon)`
  && {
    position: relative;
    font-size: 2.5rem;
    color: ${({ theme }) => theme.colors.grey[400]};
  }
`;

const isValid = (m: MapMarker) => Number.isFinite(m.lat) && Number.isFinite(m.lng);

const FitToMarkers = ({ markers }: { markers: MapMarker[] }) => {
  const map = useMap();

  useEffect(() => {
    if (markers.length === 0) return;
    if (markers.length === 1) {
      map.setView([markers[0].lat, markers[0].lng], SINGLE_MARKER_ZOOM);
      return;
    }
    const bounds = L.latLngBounds(markers.map((m) => [m.lat, m.lng] as [number, number]));
    map.fitBounds(bounds, { padding: FIT_PADDING, maxZoom: 14 });
  }, [map, markers]);

  return null;
};

/** Пересчитывает размер карты при изменении контейнера (диалог, поворот экрана). */
const AutoResize = () => {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(container);
    return () => observer.disconnect();
  }, [map]);

  return null;
};

export const MapView = ({ markers, interactive = true, className }: MapViewProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const validMarkers = useMemo(() => markers.filter(isValid), [markers]);
  const initialCenter: [number, number] = validMarkers[0]
    ? [validMarkers[0].lat, validMarkers[0].lng]
    : FALLBACK_CENTER;

  return (
    <Wrapper className={className}>
      <MapContainer
        center={initialCenter}
        zoom={SINGLE_MARKER_ZOOM}
        zoomControl={interactive}
        dragging={interactive}
        touchZoom={interactive}
        doubleClickZoom={interactive}
        scrollWheelZoom={interactive}
        boxZoom={interactive}
        keyboard={interactive}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          eventHandlers={{ load: () => setIsLoaded(true) }}
        />
        <FitToMarkers markers={validMarkers} />
        <AutoResize />
        {validMarkers.map((marker) => (
          <Marker
            key={marker.id}
            position={[marker.lat, marker.lng]}
            icon={icons[marker.variant ?? "primary"]}
            interactive={interactive}
            zIndexOffset={marker.variant === "secondary" ? 0 : 1000}
          >
            {interactive && marker.label && <Popup>{marker.label}</Popup>}
          </Marker>
        ))}
      </MapContainer>

      {!isLoaded && (
        <Placeholder aria-label="Карта загружается">
          <PlaceholderSkeleton variant="rectangular" animation="wave" />
          <PlaceholderIcon />
        </Placeholder>
      )}
    </Wrapper>
  );
};
