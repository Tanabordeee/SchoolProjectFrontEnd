import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type RegisterData = {
  email: string;
  password: string;
  role: string;
};

type RegisterContextType = {
  data: RegisterData;
  setData: React.Dispatch<React.SetStateAction<RegisterData>>;
};

const RegisterContext = createContext<RegisterContextType | undefined>(undefined);

export const RegisterProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<RegisterData>({
    email: "",
    password: "",
    role: "",
  });

  return (
    <RegisterContext.Provider value={{ data, setData}}>
      {children}
    </RegisterContext.Provider>
  );
};

export const useRegister = () => {
  const context = useContext(RegisterContext);
  if (!context) throw new Error("useRegister must be used within RegisterProvider");
  return context;
};