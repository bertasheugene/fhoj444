import React from "react";
import "./App.css";
import "leaflet/dist/leaflet.css";
import MapSelector from "./components/MapSelector";

const App: React.FC = () => {
  return (
    <div className="container">
      <h1>Выделением области</h1>
      <MapSelector />
    </div>
  );
};

export default App;
