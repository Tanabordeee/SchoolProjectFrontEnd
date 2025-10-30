import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useCheckRole } from "../auth/useCheckRole";
import { GetStudent } from "../api/getstudent";
import { useMutation } from "@tanstack/react-query";
import FloatingButtons from "../components/FloatIcon";
import MapComponent from "./mapStudent";
import alert from "../sound/alert.mp3"
const socket = io(`${import.meta.env.VITE_SOCKET}`);

export default function StudentMap() {
  const { loading, authorized } = useCheckRole(["student"]);
  const [parentStatus, setParentStatus] = useState("รอสถานะผู้ปกครอง...");
  const [userInfo, setUserInfo] = useState<null | {
    id: string;
    role: string;
    nickname: string;
  }>(null);
  const [joined, setJoined] = useState<boolean>(false);
  const alertSound = new Audio(alert);
  const mutation = useMutation({
    mutationFn: GetStudent,
    onSuccess: (data) => {
      if (!data) return;
      const studentInfo = {
        id: data.data.id.toString(),
        role: "student",
        nickname: data.data.nickname.toString(),
      };
      setUserInfo(studentInfo);
    },
  });

  useEffect(() => {
    mutation.mutate();
  }, []);

  // join socket
  useEffect(() => {
    if (!userInfo) return;
    socket.emit("join", userInfo);
    socket.on("joined_ack", () => {
      setJoined(true);
    });

    socket.on("parent_location_update", (data) => {
      if (data.message === "คุณเข้ามาในรัศมีแล้ว"){
        setParentStatus("เข้ามาในรัศมีแล้ว");
        alertSound.play()
      }
      else setParentStatus("อยู่นอกรัศมี");
    });

    return () => {
      socket.off("joined_ack");
      socket.off("parent_location_update");
    };
  }, [userInfo]);

  if (loading) return <p>Loading...</p>;
  if (!authorized) return null;

  return (
    <div className="mt-15">
      <div className="bg-[#FDF8E2] rounded-r-full w-[80%]">
        <h1 className="text-5xl text-[#504E76] text-center p-5 ">นักเรียน</h1>
      </div>

      <div className="flex justify-center items-center text-center p-5">
        <h2 className="text-left text-2xl text-[#504E76]">Student</h2>
      </div>

      <div className="flex flex-col justify-center items-center mt-10">
        <p className="text-2xl">สถานะของผู้ปกครอง</p>
        <p className="text-3xl text-[#FF0000] mt-4">{parentStatus}</p>
        <div className="flex gap-2 text-xl mt-5">
          <span>สถานะของคุณ : </span>
          <span className="text-[#A3B565]"> โปรดเลือก</span>
        </div>
        <div className="flex gap-5 mt-5">
          <button
            className="bg-[#504E76] text-white p-5 px-10 rounded-xl"
            onClick={() => {
              socket.emit("student_status", { admit: true });
            }}
          >
            พร้อม
          </button>{" "}
          <button
            onClick={() => {
              socket.emit("student_status", { admit: false });
            }}
            className="bg-[#F1642E] text-white p-5 px-10  rounded-xl"
          >
            ไม่พร้อม
          </button>
        </div>
      </div>
      <FloatingButtons />
      <div className="ml-10 my-10 flex flex-col justify-center items-center rounded-lg border w-[80%]">
        {joined ? (
          <MapComponent socket={socket} />
        ) : (
          <p className="text-center text-gray-500 mt-4">
            ⏳ Waiting to join...
          </p>
        )}
      </div>
    </div>
  );
}
