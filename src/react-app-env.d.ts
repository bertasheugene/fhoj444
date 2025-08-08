import "leaflet";

declare global {
  type LatLng = [number, number];

  type PolygonCoords = LatLng[];

  module "react-leaflet" {
    export function useMap(): L.Map;
    export function useMapEvents(): L.Map;
  }
}
