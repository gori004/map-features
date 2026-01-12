import { useState } from "react";
import Sidebar from "./Sidebar";
import MapComponent from "./MapComponent";
import "./index.css";

export default function App() {
  const [wmsVisible, setWmsVisible] = useState(true);
  const [drawType, setDrawType] = useState("");

  return (
    <div className="app-wrapper">
      <Sidebar
        wmsVisible={wmsVisible}
        setWmsVisible={setWmsVisible}
        drawType={drawType}
        setDrawType={setDrawType}
      />

      <div className="map-wrapper">
        <MapComponent
          wmsVisible={wmsVisible}
          drawType={drawType}
        />
      </div>
    </div>
  );
}
