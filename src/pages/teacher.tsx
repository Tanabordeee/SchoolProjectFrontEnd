import { useCheckRole } from "../auth/useCheckRole";
import ParentComponent from "./parent";
import FloatButtonsTeacher from "../components/FloatIconTeacher";
export default function Teacher(){
  const { loading, authorized } = useCheckRole(["teacher"]);

  if (loading) return <p>Loading...</p>;

  if (!authorized) return null;
    return(
        <>
        <ParentComponent/>
        <FloatButtonsTeacher/>
        </>
    )
}