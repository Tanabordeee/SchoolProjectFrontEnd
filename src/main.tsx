import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Index from "./pages/index.tsx";
import LoginComponent from "./pages/login.tsx";
import Home from "./pages/home.tsx";
import Teacher from "./pages/teacher.tsx";
import ParentMap from "./pages/ParentMap.tsx";
import StudentMap from "./pages/StudentMap.tsx";
import DashBoard from "./pages/DashBoard.tsx";
const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<LoginComponent />} />
            <Route path="/home" element={<Home/>}/>
            <Route path="/parent" element={<ParentMap/>} />
            <Route path="/teacher" element={<Teacher/>} />
            <Route path="/student" element={<StudentMap/>} />
            <Route path="/dashboard" element={<DashBoard/>} />
          </Routes>
        </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);
