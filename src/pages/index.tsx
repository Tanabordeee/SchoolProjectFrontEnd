import { useNavigate } from "react-router-dom";
import Logo from "../assets/stfx.png"
export default function Index() {
  const navigation = useNavigate();
  return (
    <div className="min-h-screen mt-20">
      <div>
        <div className="bg-[#FCDD9D] rounded-r-full w-[80%]">
          <h1 className="text-[#F1642D] text-5xl  text-center p-5 ">
            ยินดีต้อนรับ
          </h1>
        </div>
        <div className="flex justify-center items-center text-center p-5">
          <h2 className="text-left text-2xl text-[#F1642D]">welcome</h2>
        </div>
        <div className="flex flex-col justify-center items-center">
          <p className="text-xl">ระบบแจ้งเตือนการรับ-ส่งนักเรียน</p>
          <img src={Logo} alt="" />
          <button  className="w-[50%] p-2 py-3 border rounded-lg mb-5 bg-[#FCDD9D] text-[#F1642D]" onClick={()=>navigation("/login")}>Login</button>
          <p>*โปรดเลือกขั้นตอนการเข้าสู่ระบบก่อนทำรายการถัดไป</p>
        </div>
      </div>
    </div>
  );
}
