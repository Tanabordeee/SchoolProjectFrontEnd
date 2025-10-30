import axios from "axios";
export async function CheckRole() {
    try{
        const res = await axios.get(`${import.meta.env.VITE_API_KEY}/me` , { withCredentials: true });
        if(res.status == 401) return false;
        else return true;
    }catch(err){
      if (axios.isAxiosError(err)) {
      const message = err.response?.data?.message || err.message || "Unknown error";
      throw new Error(message);
    }

    throw new Error("Unexpected error occurred");
    }
}