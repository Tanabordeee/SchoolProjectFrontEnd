import { useEffect, useRef, useState } from "react";
import L, { Map as LeafletMap} from "leaflet";
import "leaflet/dist/leaflet.css";
import { Marker } from "leaflet";
import { Socket } from "socket.io-client";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
export default function MapComponent({socket}: {socket: Socket}) {
  const mapRef = useRef<LeafletMap | null>(null);
  const [myMarker, setmyMarker] = useState<Marker | null>(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const parentMarkerRef = useRef<Marker | null>(null);
  
  useEffect(() => {
    if (!mapRef.current) {
      mapRef.current = L.map("map").setView(
        [13.913084367975618, 100.55682781173479],
        15
      );
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" , {
            attribution: '© OpenStreetMap contributors'
        }).addTo(mapRef.current);
      let circle = L.circle([13.913084367975618,  100.55682781173479], {
        color: "red",
        fillColor: "#f03",
        fillOpacity: 0.5,
        radius: 300,
      });
      circle.bindPopup(
        "<b> อาณาเขตการแจ้งเตือน </b><br> เมื่อรถเข้าเขตสีแดงจะแจ้งเตือนให้ทางโรงเรียนทราบ"
      );
      circle.addTo(mapRef.current);
      setIsMapReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isMapReady) return;
    const watchPosition = navigator.geolocation.watchPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        
        if (mapRef.current) {
          if (!myMarker) {
            try {
              const marker = L.marker([lat, lng]).addTo(mapRef.current!);
              setmyMarker(marker);
            } catch (error) {
              console.error("Error creating marker:", error);
            }
          } else {
            try {
              myMarker.setLatLng([lat, lng]);
            } catch (error) {
              console.error("Error updating marker:", error);
            }
          }
        }
        socket.emit("update_location", { lat, lng });
      },
      (err) => {
        console.error("Location Error : ", err);
      },
      { enableHighAccuracy: true }
    );

    return () => {
      navigator.geolocation.clearWatch(watchPosition);
    };
  }, [myMarker, isMapReady]);

  useEffect(() => {
    if (!isMapReady) return;
  
    const handleParentUpdate = (data: { lat: number; lng: number; message?: string }) => {
      if (!mapRef.current) return;
      const { lat, lng, message } = data;
      if (!parentMarkerRef.current) {
        const marker = L.marker([lat, lng]).addTo(mapRef.current!);
        marker.bindPopup(`<b>ผู้ปกครอง</b><br>${message || ""}`);
        parentMarkerRef.current = marker;
      } else {
        parentMarkerRef.current.setLatLng([lat, lng]);
        parentMarkerRef.current.setPopupContent(`<b>ผู้ปกครอง</b><br>${message || ""}`);
        parentMarkerRef.current.openPopup();
      }
    };
  
    socket.on("parent_location_update", handleParentUpdate);
  
    return () => {
      socket.off("parent_location_update", handleParentUpdate);
    };
  }, [isMapReady]);
  
  return (
    <>
      <div id="map" style={{ height: "50vh", width: "100%" }}></div>
    </>
  );
}
