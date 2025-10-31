import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export function useCheckRole(requiredRoles: string[]) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let canceled = false; // ป้องกัน state update หลัง unmount

    async function fetchUser() {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${import.meta.env.VITE_API_KEY}/me`, {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });

        const role = res.data?.role;
        if (!canceled) {
          if (requiredRoles.includes(role)) {
            setAuthorized(true);
          } else {
            setAuthorized(false);
            navigate("/"); // redirect ถ้า role ไม่ตรง
          }
        }
      } catch (err) {
        if (!canceled) {
          setAuthorized(false);
          navigate("/login"); // ไม่ login
        }
      } finally {
        if (!canceled) setLoading(false);
      }
    }

    fetchUser();

    return () => { canceled = true; }; // cleanup
  }, [navigate, requiredRoles]);

  return { loading, authorized };
}
