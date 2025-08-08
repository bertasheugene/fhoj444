import React, { useState, useRef, useCallback } from "react";
import { MapContainer, TileLayer, Polygon, useMapEvents } from "react-leaflet";
import L from "leaflet";
import Modal from "react-modal";
import CoordinatesModal from "./CoordinatesModal";

Modal.setAppElement("#root");

const MapSelector: React.FC = () => {
  const [polygonCoords, setPolygonCoords] = useState<PolygonCoords>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const mapRef = useRef<L.Map>(null);

  const MapEvents = () => {
    useMapEvents({
      click: (e) => {
        if (isDrawing) {
          setPolygonCoords((prev) => [...prev, [e.latlng.lat, e.latlng.lng]]);
        }
      },
    });
    return null;
  };

  const startDrawing = () => {
    setPolygonCoords([]);
    setIsDrawing(true);
  };

  const finishDrawing = () => {
    if (polygonCoords.length > 2) {
      setIsDrawing(false);
      setModalIsOpen(true);
    } else {
      alert("Нужно минимум 3 точки");
      setIsDrawing(false);
    }
  };

  const closeModal = useCallback(() => {
    setModalIsOpen(false);
  }, []);

  return (
    <div className="map">
      <MapContainer
        center={[51.505, -0.09]}
        zoom={10}
        style={{ height: "500px", width: "100%" }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {polygonCoords.length > 0 && (
          <Polygon
            positions={
              polygonCoords.length > 2
                ? [...polygonCoords, polygonCoords[0]]
                : polygonCoords
            }
            color="blue"
          />
        )}
        <MapEvents />
      </MapContainer>

      <div className="map-controls">
        {isDrawing ? (
          <button onClick={finishDrawing}>Завершить рисование</button>
        ) : (
          <button onClick={startDrawing}>Начать рисование полигона</button>
        )}
      </div>

      <CoordinatesModal
        isOpen={modalIsOpen}
        onClose={closeModal}
        coordinates={polygonCoords}
      />
    </div>
  );
};

export default MapSelector;
