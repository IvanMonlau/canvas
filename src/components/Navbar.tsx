import { Link } from "react-router-dom";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

const Navbar = ({ darkMode, setDarkMode }: NavbarProps) => {
  return (
    <nav className="bg-blue-500 dark:bg-blue-700 p-4 text-white flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">Optimización de Imágenes</h1>
      <div className="flex items-center gap-4">
        <div className="flex gap-4">
          <Link className="hover:text-blue-200 transition-colors" to="/">Inicio</Link>
          <Link className="hover:text-blue-200 transition-colors" to="/ejercicio1">Ejercicio 1</Link>
          <Link className="hover:text-blue-200 transition-colors" to="/ejercicio2">Ejercicio 2</Link>
          <Link className="hover:text-blue-200 transition-colors" to="/ejercicio3">Ejercicio 3</Link>
          <Link className="hover:text-blue-200 transition-colors" to="/ejercicio4">Ejercicio 4</Link>
          <Link className="hover:text-blue-200 transition-colors" to="/ejercicio5">Ejercicio 5</Link>
        </div>
        <button
          className="p-2 bg-blue-600 dark:bg-blue-800 rounded-full hover:bg-blue-700 transition-colors"
          onClick={() => setDarkMode(!darkMode)}
          title={darkMode ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
