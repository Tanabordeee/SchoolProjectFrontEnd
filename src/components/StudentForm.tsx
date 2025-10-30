// StudentForm.tsx
import type { Dispatch, SetStateAction } from "react";

export type Student = {
  prefix: string;
  firstname: string;
  lastname: string;
  nickname: string;
  student_id: string;
  grade: string;
  telephone: string;
  language: string;
  email:string;
  password:string;
};

type StudentFormProps = {
  student: Student;
  index?:number
  handleStudentChange?: (index: number, field: keyof Student, value: string) => void;
  setStudent?: Dispatch<SetStateAction<Student>>;
};

export default function StudentForm({ student , index, handleStudentChange, setStudent }: StudentFormProps) {
   const onChange = (field: keyof Student, value: string) => {
      if (handleStudentChange && index !== undefined) {
        handleStudentChange(index, field, value);
      } else if (setStudent) {
        setStudent((prev) => ({ ...prev, [field]: value }));
      }
    };

  return (
    <div className="mt-5">
      <div className="flex flex-wrap justify-center gap-5 mt-5 mb-2">
        {["เด็กหญิง", "เด็กชาย", "นางสาว", "นาย"].map((p) => (
          <label key={p} className="flex flex-col items-center">
            <input
              type="radio"
              value={p}
              checked={student.prefix === p}
              onChange={(e) => onChange("prefix", e.target.value)}
              className="w-6 h-6 accent-[#A3B565] mb-2"
            />
            {p}
          </label>
        ))}
      </div>

      <h3 className="mt-5">โปรแกรม :</h3>
      <div className="flex flex-col justify-center mt-5 gap-5">
        {["โปรแกรมภาษาไทย", "English Program"].map((p) => (
          <label key={p} className="flex items-center">
            <input
              type="radio"
              value={p}
              checked={student.language === p}
              onChange={(e) => onChange("language", e.target.value)}
              className="w-5 h-5 accent-[#A3B565] mr-5"
            />
            {p}
          </label>
        ))}
      </div>

      <div className="flex mt-5 gap-2">
        <input
          placeholder="ชื่อ"
          value={student.firstname}
          onChange={(e) => onChange("firstname", e.target.value)}
          className="border p-2 rounded-xl w-full"
        />
        <input
          placeholder="นามสกุล"
          value={student.lastname}
          onChange={(e) => onChange("lastname", e.target.value)}
          className="border p-2 rounded-xl w-full"
        />
      </div>
      <div className="flex mt-2 gap-2">
        <input
          placeholder="ชื่อเล่น"
          value={student.nickname}
          onChange={(e) => onChange("nickname", e.target.value)}
          className="border p-2 rounded-xl w-full"
        />
        <input
          placeholder="รหัสประจำตัวนักเรียน"
          value={student. student_id}
          onChange={(e) => onChange("student_id", e.target.value)}
          className="border p-2 rounded-xl w-full"
        />
      </div>
      <div className="flex mt-2 gap-2">
        <input
          placeholder="ระดับชั้น/ห้อง"
          value={student.grade}
          onChange={(e) => onChange("grade", e.target.value)}
          className="border p-2 rounded-xl w-full"
        />
        <input
          placeholder="เบอร์โทร"
          value={student.telephone}
          onChange={(e) => onChange("telephone", e.target.value)}
          className="border p-2 rounded-xl w-full"
        />
      </div>
              <input
          type="text"
          value={student.email}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="Email นักเรียน"
          className="border rounded-lg p-2 w-[100%] mt-2"
        />
    </div>
  );
}
