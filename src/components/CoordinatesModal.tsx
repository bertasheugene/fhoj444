import React from "react";
import Modal from "react-modal";

type CoordinatesModalProps = {
  isOpen: boolean;
  onClose: () => void;
  coordinates: LatLng[];
};

const CoordinatesModal: React.FC<CoordinatesModalProps> = ({
  isOpen,
  onClose,
  coordinates,
}) => {
  const customStyles = {
    content: {
      top: "50%",
      left: "50%",
      right: "auto",
      bottom: "auto",
      marginRight: "-50%",
      transform: "translate(-50%, -50%)",
      zIndex: 1000,
      maxWidth: "80%",
      maxHeight: "80vh",
      overflow: "auto",
      position: "fixed" as const,
    },
    overlay: {
      zIndex: 999,
      backgroundColor: "rgba(0, 0, 0, 0.75)",
    },
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Координаты"
      ariaHideApp={false}
      style={customStyles}
    >
      <h2>Координаты</h2>
      <div className="coordinates-list">
        {coordinates.map(([lat, lng], index) => (
          <div key={index}>
            Точка {index + 1}: {lat.toFixed(6)}, {lng.toFixed(6)}
          </div>
        ))}
      </div>
      <button onClick={onClose}>Закрыть</button>
    </Modal>
  );
};
export default CoordinatesModal;
