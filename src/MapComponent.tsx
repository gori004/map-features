import { useEffect, useRef } from "react";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import TileWMS from "ol/source/TileWMS";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import Draw from "ol/interaction/Draw";
import { fromLonLat } from "ol/proj";
import { Fill, Stroke, Style } from "ol/style";
import { createBox } from "ol/interaction/Draw";
import "ol/ol.css";

export default function MapComponent({
  wmsVisible,
  drawType,
}: {
  wmsVisible: boolean;
  drawType: string;
}) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapObj = useRef<any>(null);
  const wmsLayerRef = useRef<any>(null);
  const drawLayerRef = useRef<any>(null);
  const drawInteraction = useRef<any>(null);

  // INIT MAP
  useEffect(() => {
    if (!mapRef.current) return;

    wmsLayerRef.current = new TileLayer({
      visible: wmsVisible,
      source: new TileWMS({
        url: "https://www.wms.nrw.de/geobasis/wms_nw_dop",
        params: {
          LAYERS: "nw_dop_rgb",
          FORMAT: "image/png",
        },
      }),
    });

    drawLayerRef.current = new VectorLayer({
      source: new VectorSource(),
      style: new Style({
        stroke: new Stroke({ color: "red", width: 2 }),
        fill: new Fill({ color: "rgba(255,0,0,0.2)" }),
      }),
    });

    mapObj.current = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({ source: new OSM() }),
        wmsLayerRef.current,
        drawLayerRef.current,
      ],
      view: new View({
        center: fromLonLat([7.09, 50.73]),
        zoom: 8,
      }),
    });

    return () => mapObj.current?.setTarget(null);
  }, []);

  // TOGGLE WMS
  useEffect(() => {
    if (wmsLayerRef.current) {
      wmsLayerRef.current.setVisible(wmsVisible);
    }
  }, [wmsVisible]);

  // DRAW INTERACTIONS
  useEffect(() => {
    if (!mapObj.current || !drawLayerRef.current) return;

    if (drawInteraction.current) {
      mapObj.current.removeInteraction(drawInteraction.current);
      drawInteraction.current = null;
    }

    if (!drawType) return;

    if (drawType === "Box") {
      drawInteraction.current = new Draw({
        source: drawLayerRef.current.getSource(),
        type: "Circle",
        geometryFunction: createBox(),
      });
    } else {
      drawInteraction.current = new Draw({
        source: drawLayerRef.current.getSource(),
        type: drawType as any,
      });
    }

    mapObj.current.addInteraction(drawInteraction.current);
  }, [drawType]);

  return (
    <div
      ref={mapRef}
      style={{
        width: "100%",
        height: "100vh",
        background: "#ddd",
      }}
    />
  );
}
