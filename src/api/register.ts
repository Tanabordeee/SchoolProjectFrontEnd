import axios from "axios";
import type { Parent } from "../components/parentForm";
import type { Student } from "../components/StudentForm";
export async function RegisterParentAndStudent(data: { parent: Parent, students: Student[] }) {
  try {
    const res = await axios.post(
      `${import.meta.env.VITE_API_KEY}/parent/student/register`,
      data,
      { withCredentials: true }
    );
    return res.data;
  } catch (err) {
    if (axios.isAxiosError(err)) {
      const message =
        err.response?.data?.message || err.message || "Unknown error";
      throw new Error(message);
    }

    throw new Error("Unexpected error occurred");
  }
}
