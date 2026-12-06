import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ThemeToggleButton = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/90 text-gray-600 shadow-[0_16px_40px_rgba(15,23,42,0.12)] transition-colors duration-300 backdrop-blur-xl hover:bg-gray-100 dark:border-white/10 dark:bg-slate-950/90 dark:text-gray-200 dark:hover:bg-slate-900"
      aria-label="Toggle dark mode"
      type="button"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </motion.button>
  );
};

export default ThemeToggleButton;
