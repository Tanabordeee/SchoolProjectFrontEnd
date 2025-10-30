import type { Dispatch, SetStateAction } from "react";

export type Parent = {
  prefix: string;
  firstname: string;
  lastname: string;
  car_register: string;
  telephone: string;
  email:string;
  password:string;
};

type ParentFormProps = {
  parent: Parent;
  index?: number;
  handleParentChange?: (index: number, field: keyof Parent, value: string) => void;
  setParent?: Dispatch<SetStateAction<Parent>>;
};

export default function ParentForm({ parent, index, handleParentChange, setParent }: ParentFormProps) {
  const onChange = (field: keyof Parent, value: string) => {
    if (handleParentChange && index !== undefined) {
      handleParentChange(index, field, value);
    } else if (setParent) {
      setParent((prev) => ({ ...prev, [field]: value }));
    }
  };

  return (
    <div className="mt-5  p-5 w-[90%] ">
      <div className="flex justify-center gap-5">
        {["นาง", "นางสาว", "นาย"].map((p) => (
          <label key={p} className="flex items-center gap-2">
            <input
              type="radio"
              name={`prefixParent${index ?? 0}`} // fallback 0
              value={p}
              checked={parent.prefix === p}
              onChange={(e) => onChange("prefix", e.target.value)}
              className="w-6 h-6 accent-[#A3B565]"
            />
            {p}
          </label>
        ))}
      </div>

      <div className="flex flex-col justify-center items-center gap-5 mt-5">
        <input
          type="text"
          value={parent.firstname}
          onChange={(e) => onChange("firstname", e.target.value)}
          placeholder="ชื่อผู้ปกครอง"
          className="border rounded-lg p-2 w-[80%]"
        />
        <input
          type="text"
          value={parent.lastname}
          onChange={(e) => onChange("lastname", e.target.value)}
          placeholder="นามสกุลผู้ปกครอง"
          className="border rounded-lg p-2 w-[80%]"
        />
        <input
          type="text"
          value={parent.email}
          onChange={(e) => onChange("email", e.target.value)}
          placeholder="Email ผู้ปกครอง"
          className="border rounded-lg p-2 w-[80%]"
        />
        <div className="flex justify-center gap-5">
          <input
            type="text"
            value={parent.car_register}
            onChange={(e) => onChange("car_register", e.target.value)}
            placeholder="ทะเบียนรถ"
            className="border rounded-lg p-2 w-[38%]"
          />
          <input
            type="text"
            value={parent.telephone}
            onChange={(e) => onChange("telephone", e.target.value)}
            placeholder="เบอร์โทร"
            className="border rounded-lg p-2 w-[38%]"
          />
        </div>
      </div>
    </div>
  );
}
