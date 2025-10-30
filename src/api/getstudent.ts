import axios from "axios";
export async function GetStudent() {
    try{
        const res = await axios.get(`${import.meta.env.VITE_API_KEY}/student` , { withCredentials: true });
        if(res.status==200) return {data : res.data}
    }catch(err){
      if (axios.isAxiosError(err)) {
      const message = err.response?.data?.message || err.message || "Unknown error";
      throw new Error(message);
    }

    throw new Error("Unexpected error occurred");
    }
}
