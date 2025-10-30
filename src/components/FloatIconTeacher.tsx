import { useState } from "react";
import { TiHome } from "react-icons/ti";
import { RiParentFill } from "react-icons/ri";
import { MdDashboardCustomize } from "react-icons/md";
import { FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function FloatButtonsTeacher() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);

  const buttons = [
    { icon: <TiHome size={20} />, color: "#504E76", path: "/home", title: "Home" },
    { icon: <RiParentFill size={20} />, color: "#A3B565", path: "/teacher", title: "Teacher" },
    { icon: <MdDashboardCustomize size={20} />, color: "#F1642E", path: "/dashboard", title: "Dashboard" },
  ];

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end gap-3 z-[1000]">
      <AnimatePresence>
        {open &&
          buttons.map((btn, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: i * 0.05, duration: 0.2 }}
              className="text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
              style={{ backgroundColor: btn.color }}
              title={btn.title}
              onClick={() => {
                navigate(btn.path);
                setOpen(false);
              }}
            >
              {btn.icon}
            </motion.button>
          ))}
      </AnimatePresence>

      <motion.button
        onClick={toggleMenu}
        className="bg-[#333] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
        whileTap={{ scale: 0.9 }}
      >
        {open ? <FiX size={22} /> : <FiMenu size={22} />}
      </motion.button>
    </div>
  );
}
