 import React from "react";

interface Props {
  wmsVisible: boolean;
  setWmsVisible: (v: boolean) => void;
  drawType: string;
  setDrawType: (v: string) => void;
}

export default function Sidebar({ wmsVisible, setWmsVisible, drawType, setDrawType }: Props) {
  return (
    <div className="w-64 bg-gray-100 border-r h-full p-4 flex flex-col">
      <h2 className="text-xl font-semibold mb-4">Controls</h2>

      {/* WMS Layer */}
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-2">Layers</h3>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={wmsVisible}
            onChange={(e) => setWmsVisible(e.target.checked)}
            className="w-4 h-4"
          />
          NRW Orthophoto (WMS)
        </label>
      </div>

      {/* Drawing Tools */}
      <div className="mb-6">
        <h3 className="text-lg font-medium mb-2">Drawing Tools</h3>

        <select
          className="border p-2 rounded w-full"
          value={drawType}
          onChange={(e) => setDrawType(e.target.value)}
        >
          <option value="">None</option>
          <option value="Point">Point</option>
          <option value="LineString">Line</option>
          <option value="Polygon">Polygon</option>
          <option value="Circle">Circle</option>
          <option value="Box">Rectangle</option>
        </select>
      </div>
    </div>
  );
}
