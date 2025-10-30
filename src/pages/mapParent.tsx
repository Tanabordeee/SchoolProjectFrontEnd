import { useEffect, useRef, useState } from "react";
import L, { Map as LeafletMap} from "leaflet";
import "leaflet/dist/leaflet.css";
import { Marker } from "leaflet";
import { Socket } from "socket.io-client";
interface Student {
  id: string;
  nickname: string;
  lat: number;
  lng: number;
  admit?: boolean;
}
export default function MapComponent({socket , students = []}: {socket: Socket; students?:Student[];} ) {
  const mapRef = useRef<LeafletMap | null>(null);
  const [myMarker, setmyMarker] = useState<Marker | null>(null);
  const [studentMarkers, setStudentMarkers] = useState<Record<string, Marker>>(
    {}
  );
  const [isMapReady, setIsMapReady] = useState(false);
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
    if (!mapRef.current) return;

    students.forEach((student) => {
      const { id, lat, lng } = student;
      if (studentMarkers[id]) {
        studentMarkers[id].setLatLng([lat, lng]);
      } else {
        const marker = L.marker([lat, lng]).addTo(mapRef.current!);
        marker.bindPopup(`<b>${student.nickname}</b>`).openPopup();;
        setStudentMarkers((prev) => ({ ...prev, [id]: marker }));
      }
    });
  }, [students, studentMarkers]);
  return (
    <>
      <div id="map" style={{ height: "50vh", width: "100%" }}></div>
    </>
  );
}
