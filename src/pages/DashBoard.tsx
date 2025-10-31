import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import "leaflet/dist/leaflet.css";
import FloatButtonsTeacher from "../components/FloatIconTeacher";
import { GetStudentID } from "../api/getstudentID";
import { useMutation } from "@tanstack/react-query";
import { GetTeacher } from "../api/getteacher";

const socket = io(`${import.meta.env.VITE_SOCKET}`);
console.log(`${import.meta.env.VITE_SOCKET}`)
interface UserLocation {
  id: string;
  role: string;
  nickname?: string;
  lat: number;
  lng: number;
  insideZone: boolean;
  distance: number;
  students?: string[]; // array ของ student id
}

interface UserRow {
  parentId: string;
  role: string;
  lat: number;
  lng: number;
  insideZone: boolean;
  distance: number;
  nickname: string;
}

export default function DashBoardAllUser() {
  const [rows, setRows] = useState<UserRow[]>([]);
  const [userinfo , setUserInfo] = useState<any>();
    const mutation = useMutation({
    mutationFn: GetTeacher,
    onSuccess: (data) => {
      if (!data) return;
      const userinfo = {
        id: data.data.id.toString(),
        role: "teacher",
      };
      setUserInfo(userinfo);
    },
  });

  useEffect(() => {
    mutation.mutate();
  }, []);
  useEffect(() => {
      if (!userinfo) return; // รอให้มีข้อมูลก่อน
    socket.emit("join", userinfo);

    socket.on("joined_ack", () => console.log("Joined as teacher successfully!"));

    socket.on("user_location", async (data: UserLocation) => {
  if (data.students && data.students.length > 0) {
    for (const studentId of data.students) {
      try {
        const res: any = await GetStudentID(studentId);
        const nickname = res.data.data.nickname;

        setRows((prev) => {
          const exists = prev.some(
            (row) => row.parentId === data.id && row.nickname === nickname
          );

          if (exists) {
            return prev.map((row) =>
              row.parentId === data.id && row.nickname === nickname
                ? { ...row, ...data, nickname } 
                : row
            );
          } else {
            return [
              ...prev,
              {
                parentId: data.id,
                role: data.role,
                lat: data.lat,
                lng: data.lng,
                insideZone: data.insideZone,
                distance: data.distance,
                nickname,
              },
            ];
          }
        });
      } catch (err) {
        console.error("Error fetching student nickname:", err);
      }
    }
  }
});

    return () => {
      socket.off("user_location");
      socket.off("joined_ack");
    };
  }, [userinfo]);

  return (
    <div className="p-4">
      <h1 className="text-xl font-semibold mb-4">ผู้ใช้ทั้งหมด</h1>

      <table className="min-w-full border border-gray-300 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2 text-left">ผู้ปกครองน้อง</th>
            <th className="border p-2 text-left">บทบาท</th>
            <th className="border p-2 text-left">สถานะ</th>
            <th className="border p-2 text-left">ระยะทาง (m)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((user, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className="border p-2">{user.nickname}</td>
              <td className="border p-2 capitalize">{user.role}</td>
              <td className="border p-2">
                {user.insideZone ? (
                  <span className="text-green-600 font-medium">ในเขต</span>
                ) : (
                  <span className="text-red-600 font-medium">นอกเขต</span>
                )}
              </td>
              <td className="border p-2">{user.distance.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <FloatButtonsTeacher />
    </div>
  );
}
