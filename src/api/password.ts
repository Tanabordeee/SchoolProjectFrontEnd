import axios from "axios";

export async function changePassword(password: string) {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.patch(
      `${import.meta.env.VITE_API_KEY}/changepassword`,
      { password },
      {
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      }
    );

    return response.data;
  } catch (error: any) {
    // Axios error อาจอยู่ใน response.data.message
    const message =
      error.response?.data?.message || error.message || "Failed to update password";
    throw new Error(message);
  }
}
