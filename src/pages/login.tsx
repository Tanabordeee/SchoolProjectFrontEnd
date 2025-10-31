import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { LoginUser } from "../api/auth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
export default function LoginComponent() {
  const navigation = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const mutation = useMutation({
    mutationFn: LoginUser,
    onSuccess: (data) => {
      if (data?.token) {
        localStorage.setItem("token", data.token);
      }
      Swal.fire({ title: "Login สำเร็จ", icon: "success" })
      if (data.role === "teacher") navigation("/teacher");
      else if (data.role === "student" || data.role === "parent") navigation("/home");
      else navigation("/");
  },
    onError: (err: any) =>
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `Login didn't Success ${err}`,
      }),
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({email, password});
  };
  return (
    <>
      <div className="mt-15">
        <div className="bg-[#FCDD9D] rounded-r-full w-[80%]">
          <h1 className="text-[#F1642D] text-5xl  text-center p-5 ">
            ลงทะเบียน
          </h1>
        </div>
        <div className="flex justify-center items-center text-center p-5">
          <h2 className="text-left text-2xl text-[#F1642D]">Login Account</h2>
        </div>
      </div>
      <div className="flex flex-col justify-center m-5">
        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <p className="text-[#A3A3A3]">use your email for Login</p>
          <input
            type="text"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            className="text-[#A3A3A3] border w-full p-2 rounded-lg"
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            className="text-[#A3A3A3] border w-full p-2 rounded-lg"
          />
          <div className="flex justify-center gap-5">
            <button className="w-[90%] p-2 py-3 border rounded-lg bg-[#FCDD9D] text-[#F1642D]" type="button" onClick={()=>navigation("/")}>
              Back
            </button>
            <button className="w-[90%] p-2  border rounded-lg text-[#F1642E]" type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "กำลัง Login..." : "Login"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
