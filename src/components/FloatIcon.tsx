import { TiHome } from "react-icons/ti";
import { FaUserLarge } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useMutation } from "@tanstack/react-query";
import { changePassword } from "../api/password";

export default function FloatingButtons() {
  const navigation = useNavigate();

  const mutation = useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      Swal.fire({
        icon: "success",
        title: "Password updated successfully",
      });
    },
    onError: (error: any) => {
      Swal.fire({
        icon: "error",
        title: "Failed to update password",
        text: error.message || "Something went wrong",
      });
    },
  });

  const ChangePassword = () => {
    Swal.fire({
      title: "Submit your new password",
      input: "password",
      inputAttributes: {
        autocapitalize: "off",
        placeholder: "Enter new password",
      },
      showCancelButton: true,
      confirmButtonText: "Confirm",
      showLoaderOnConfirm: true,
      preConfirm: async (password) => {
        if (!password) {
          Swal.showValidationMessage("Password cannot be empty");
          return;
        }

        try {
          await mutation.mutateAsync(password);
        } catch (err: any) {
          Swal.showValidationMessage(err.message || "Request failed");
        }
      },
      allowOutsideClick: () => !Swal.isLoading(),
    });
  };

  return (
    <div className="fixed bottom-6 right-6 flex gap-3 z-[1000]">
      <button
        className="bg-[#504E76] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
        title="Home"
        onClick={() => navigation("/home")}
      >
        <TiHome size={20} />
      </button>
      <button
        className="bg-[#A3B565] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
        title="Change Password"
        onClick={ChangePassword}
      >
        <FaUserLarge size={20} />
      </button>
    </div>
  );
}
