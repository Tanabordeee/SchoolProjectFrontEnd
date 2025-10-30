import L, { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import FloatingButtons from "../components/FloatIcon";
import { useMutation } from "@tanstack/react-query";
import { CheckRedirect } from "../api/checkRedirect";
import { useNavigate } from "react-router-dom";
import { useCheckRole } from "../auth/useCheckRole";
export default function Home() {
  const mapRef = useRef<LeafletMap | null>(null);
  const navigation = useNavigate()
  const mutation = useMutation({
    mutationFn:CheckRedirect,
    onSuccess:(data)=>{
      const role = data.role;
      if(role == null) navigation("/")
      if(role == "parent") navigation("/parent")
      if(role == "student") navigation("/student")
    }
  })
  const { loading, authorized } = useCheckRole(["parent" , "student"]);
  useEffect(() => {
    if (!authorized) return;
    mapRef.current = L.map("map").setView(
      [13.913084367975618, 100.55682781173479],
      15
    );
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(mapRef.current);
    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
    };
  },[authorized]);
  const handleRedirect = ()=>{
    mutation.mutate();
  }
  
    if (loading) return <p>Loading...</p>;
  
    if (!authorized) return null;
  return (
    <>
      <div className="mt-15">
        <div className="bg-[#A3B565] rounded-r-full w-[80%]">
          <h1 className="text-white text-5xl  text-center p-5 ">หน้าหลัก</h1>
        </div>
        <div className="flex justify-center items-center text-center p-5">
          <h2 className="text-left text-2xl text-[#A3B565]">Home</h2>
        </div>
        <div className="flex flex-col justify-center items-center  w-full">
                    <div className="mt-10">
            <button onClick={handleRedirect} className="p-5 rounded-2xl text-white bg-[#504E76] mb-10">แตะเพื่อเริ่มต้น</button>
        </div>
        <div className="flex justify-center items-center rounded-lg border w-[80%]">
            <div id="map" style={{ height: "40vh", width: "100%" }}></div>
        </div>
        </div>
        <FloatingButtons/>
      </div>
    </>
  );
}
