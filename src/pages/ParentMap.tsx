import { useMutation } from "@tanstack/react-query";
import { useCheckRole } from "../auth/useCheckRole";
import MapComponent from "./mapParent";
import { GetParent } from "../api/getparent";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import   FloatingButtons from "../components/FloatIcon"
const socket = io(`${import.meta.env.VITE_SOCKET}`);

export default function ParentMap() {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState<null | {
    id: string;
    role: string;
    studentIds: string[];
  }>(null);
  const [joined, setJoined] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [insideZone, setInsideZone] = useState(false);
  const [Student, setStudent] = useState<
    {
      id: string;
      nickname: string;
      lat: number;
      lng: number;
      admit: boolean;
    }[]
  >([]);


  const [timer, setTimer] = useState(0);
  const [status, setStatus] = useState<"idle" | "counting" | "done" | "recount">("counting");

  const { loading, authorized } = useCheckRole(["parent"]);


  const mutation = useMutation({
    mutationFn: GetParent,
    onSuccess: (data) => {
      if (!data) return;
      const studentIds = data.data.relationships.flatMap((r: any) =>
        Array.isArray(r.students)
          ? r.students.map((s: any) => s.id.toString())
          : [r.students.id.toString()]
      );
      const userInfo = {
        id: data.data.id.toString(),
        role: "parent",
        studentIds,
      };
      setUserInfo(userInfo);
    },
  });

  useEffect(() => {
    mutation.mutate();
  }, []);


  useEffect(() => {
    if (!userInfo) return;
    socket.emit("join", userInfo);
    socket.on("joined_ack", () => {
      setJoined(true);
    });
    return () => {
      socket.off("joined_ack");
    };
  }, [userInfo]);


  useEffect(() => {
    if (!joined) return;

    socket.on("parent_location_update", (data) => {
      setStatusMessage(data.message);
      setInsideZone(data.insideZone);
    });

    socket.on("student_location_update", (data) => {
      setStudent((prev) => {
        const exists = prev.find((s) => s.id === data.studentID);
        if (exists) {
          return prev.map((s) =>
            s.id === data.studentID
              ? {
                  id: data.studentID,
                  nickname: data.nickname,
                  lat: data.lat,
                  lng: data.lng,
                  admit: data.admit,
                }
              : s
          );
        } else {
          return [
            ...prev,
            {
              id: data.studentID,
              nickname: data.nickname,
              lat: data.lat,
              lng: data.lng,
              admit: data.admit,
            },
          ];
        }
      });
    });

    return () => {
      socket.off("parent_location_update");
      socket.off("student_location_update");
    };
  }, [joined]);


  useEffect(() => {
    if (status === "idle") return;

    const interval = setInterval(() => {
      setTimer((t) => t + 1);
    }, 1000);

 
    if (timer >= 20) {
      if (status === "counting") {
        setStatus("done"); 
        setTimer(0);
      } else if (status === "recount") {
        if (insideZone) {
          setStatus("counting");
          setTimer(0);
        }else{
          navigate("/home");
        }
      }
    }

    return () => clearInterval(interval);
  }, [status, timer, insideZone]);


  const handleFinish = () => {
    Swal.fire({
      title: "เสร็จสิ้นเรียบร้อย",
      text: "ระบบจะพาคุณกลับไปหน้าแรก",
      icon: "success",
      timer: 2000,
      showConfirmButton: false,
    }).then(() => {
      navigate("/home");
    });
  };

  useEffect(() => {
    if (status === "done") {
      setStatus("recount");
      setTimer(0);
    }
  }, [status]);

  if (loading) return <p>Loading ...</p>;
  if (!authorized) return null;

  return (
    <div className="mt-15">
      <div className="bg-[#C4C3E3] rounded-r-full w-[80%]">
        <h1 className="text-white text-5xl text-[#504E76] text-center p-5 ">
          ผู้ปกครอง
        </h1>
      </div>

      <div className="flex justify-center items-center text-center p-5">
        <h2 className="text-left text-2xl text-[#504E76]">parent</h2>
      </div>

      <div className="flex flex-col justify-center items-center gap-5">
        <p className="text-2xl">สถานะของคุณ :</p>
        <p className="text-3xl text-[#FF0000]">{statusMessage}</p>

        <p className="text-2xl">สถานะของนักเรียน</p>
        {Student.map((student) => (
          <div key={student.id}>
            <div className="flex gap-15 items-center mt-5">
              <p className="text-2xl text-[#504E76]">{student.nickname}</p>
              <p className="text-2xl bg-[#504E76] text-white px-4 rounded-xl py-2">
                {student.admit ? "พร้อม" : "ไม่พร้อม"}
              </p>
            </div>
          </div>
        ))}

        <div className="my-10 flex justify-center items-center rounded-lg border w-[80%]">
          {joined ? (
            <MapComponent socket={socket} students={Student}/>
          ) : (
            <p className="text-center text-gray-500 mt-4">
               Waiting to join...
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-col justify-center items-center gap-3 mb-25 w-full p-5">
        <div className="flex justify-center items-center gap-10 w-full">
          <button
            onClick={handleFinish}
            disabled={status === "done" || status === "recount"}
            className={`p-2 border rounded-xl px-4 py-2 w-full ${
              status === "done" || status === "recount"
                ? "bg-[#F1642E]"
                : "bg-[#A3B565]"
            } text-white`}
          >
            {status === "done" || status === "recount"
              ? "กรุณาวนรถ"
              : "เสร็จสิ้น"}
          </button>
        </div>
        <div className="flex justify-center w-full">
          {status === "counting" || status === "recount" ? (
            <p className="text-xl text-gray-600 mt-2">{timer} วิ</p>
          ) : null}
        </div>
      </div>

      < FloatingButtons />
    </div>
  );
}
