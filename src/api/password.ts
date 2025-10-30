import axios from "axios";

export async function changePassword(password: string) {
  try {
    const response = await axios.patch(
      `${import.meta.env.VITE_API_KEY}/changepassword`,
      { password },
      { withCredentials: true } // ส่ง cookie ไปด้วย
    );

    return response.data;
  } catch (error: any) {
    // Axios error อาจอยู่ใน response.data.message
    const message =
      error.response?.data?.message || error.message || "Failed to update password";
    throw new Error(message);
  }
}
