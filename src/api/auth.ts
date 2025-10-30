import axios from "axios";

export async function LoginUser(data: {
  email: string;
  password: string;
}) {
  try {
    const res = await axios.post(`${import.meta.env.VITE_API_KEY}/login`, data, { withCredentials: true });
    return res.data; 
  } catch (err: any) {
    if (axios.isAxiosError(err)) {
      const message = err.response?.data?.message || err.message || "Unknown error";
      throw new Error(message);
    }

    throw new Error("Unexpected error occurred");
  }
}
