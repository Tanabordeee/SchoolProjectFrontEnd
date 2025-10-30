import { useState } from "react";
import ParentForm from "../components/parentForm";
import StudentForm from "../components/StudentForm";
import type { Student } from "../components/StudentForm";
import { useMutation } from "@tanstack/react-query";
import { RegisterParentAndStudent } from "../api/register";
import Swal from "sweetalert2";
type Parent = {
  prefix: string;
  firstname: string;
  lastname: string;
  car_register: string;
  telephone: string;
  email: string;
  password: string;
};

export default function ParentComponent() {
  const [parent, setParent] = useState<Parent>({
    prefix: "",
    firstname: "",
    lastname: "",
    car_register: "",
    telephone: "",
    email: "",
    password: "",
  });

  const [students, setStudents] = useState<Student[]>([
    {
      prefix: "",
      firstname: "",
      lastname: "",
      nickname: "",
      student_id: "",
      grade: "",
      telephone: "",
      language: "TH",
      email: "",
      password: "",
    },
  ]);

  const handleStudentChange = (
    index: number,
    field: keyof Student,
    value: string
  ) => {
    const newStudents = [...students];
    newStudents[index][field] = value;
    setStudents(newStudents);
  };

  const handleAddStudent = () => {
    setStudents([
      ...students,
      {
        prefix: "",
        firstname: "",
        lastname: "",
        nickname: "",
        student_id: "",
        grade: "",
        telephone: "",
        language: "TH",
        email: "",
        password: "",
      },
    ]);
  };

  const mutation = useMutation({
    mutationFn: () => RegisterParentAndStudent({ parent, students }),
    onSuccess: (res) => {
      const data = res.data;
      const studentPasswords = data.students
        .map(
          (s: any) => `นักเรียน ${s.firstname} ${s.lastname} : ${s.password}`
        )
        .join("<br>"); // ใช้ \n ขึ้นบรรทัดใหม่
      Swal.fire({
        title: "บันทึกข้อมูลสำเร็จ",
        icon: "success",
        html: `ส่ง password นี้ให้ผู้ปกครอง : ${data.parent.password} <br><br>
             ส่ง password นี้ให้ นักเรียน : <br>${studentPasswords}`,
      });
      setParent({
        prefix: "",
        firstname: "",
        lastname: "",
        car_register: "",
        telephone: "",
        email: "",
        password: "",
      });
      setStudents([
        {
          prefix: "",
          firstname: "",
          lastname: "",
          nickname: "",
          student_id: "",
          grade: "",
          telephone: "",
          language: "TH",
          email: "",
          password: "",
        },
      ]);
    },
    onError: (err) => {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `Save didn't Success ${err}`,
      });
    },
  });
  const handleSaveData = () => {
    mutation.mutate();
  };
  const handleRemoveStudent = (index: number) => {
    setStudents((prev) => prev.filter((_, i) => i !== index));
  };
  return (
    <div className="mt-5">
      <span className="text-center flex justify-center text-xl mb-5">
        ผู้ปกครอง
      </span>
      <div>
        <div className="bg-[#FCDD9D] rounded-r-full w-[80%]">
          <h1 className="text-[#F1642D] text-5xl  text-center p-5 ">
            ลงทะเบียน
          </h1>
        </div>
        <div className="flex justify-center items-center text-center p-5">
          <h2 className="text-left text-2xl text-[#F1642D]">Create Account</h2>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <ParentForm parent={parent} setParent={setParent} />
        <div className="flex flex-col mt-5 w-[70%] gap-10">
          {students.map((s, index) => (
            <div className="shadow-xl rounded-xl p-5">
              <div className="flex justify-around text-center items-center mt-10 bg-gray-100 p-2 rounded">
                <h3 className="text-center">นักเรียน คนที่ {index + 1}</h3>
                <button
                  type="button"
                  onClick={() => handleRemoveStudent(index)}
                  className="border rounded bg-red-100 text-red-500 font-bold px-4 py-1"
                >
                  X
                </button>
              </div>
              <StudentForm
                key={index}
                student={s}
                index={index}
                handleStudentChange={handleStudentChange}
              />
            </div>
          ))}
        </div>
        <button
          onClick={handleAddStudent}
          className="bg-[#A3B565] mt-10 text-white px-4 py-2 rounded mb-5"
        >
          เพิ่มรายชิ่อนักเรียน
        </button>
      </div>
      <div className="flex justify-center items-center">
        <button
          onClick={handleSaveData}
          disabled={mutation.isPending}
          className="bg-[#FCDD9D] text-[#F1642D] mt-10 px-4 py-2 rounded mb-5 w-[80%]"
        >
          {mutation.isPending ? "Saving..." : "Save Data"}
        </button>
      </div>
    </div>
  );
}
