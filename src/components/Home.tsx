import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="text-center p-6">
      <h1 className="text-3xl font-bold mb-4">Práctica: Optimización y Manipulación de Imágenes</h1>
      <p className="text-lg mb-4">
        En esta práctica aprenderás a optimizar imágenes, implementar carga diferida (Lazy Loading)
        y manipular imágenes con Canvas en React 19.
      </p>
      <p className="mb-6">Selecciona un ejercicio en el menú superior para comenzar.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        <div className="p-6 border rounded-lg shadow-md bg-gray-50 dark:bg-gray-800">
          <h3 className="text-xl font-bold mb-2">Ejercicio 1: Optimización</h3>
          <p className="mb-4">Aprende sobre formatos de imagen y conversión</p>
          <Link to="/ejercicio1" className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Ver Ejercicio
          </Link>
        </div>
        
        <div className="p-6 border rounded-lg shadow-md bg-gray-50 dark:bg-gray-800">
          <h3 className="text-xl font-bold mb-2">Ejercicio 2: Lazy Loading</h3>
          <p className="mb-4">Implementa carga diferida de imágenes</p>
          <Link to="/ejercicio2" className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Ver Ejercicio
          </Link>
        </div>
        
        <div className="p-6 border rounded-lg shadow-md bg-gray-50 dark:bg-gray-800">
          <h3 className="text-xl font-bold mb-2">Ejercicio 3: Canvas</h3>
          <p className="mb-4">Manipula imágenes con la API Canvas</p>
          <Link to="/ejercicio3" className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Ver Ejercicio
          </Link>
        </div>
        
        <div className="p-6 border rounded-lg shadow-md bg-gray-50 dark:bg-gray-800">
          <h3 className="text-xl font-bold mb-2">Ejercicio 4: Figma</h3>
          <p className="mb-4">Integra diseños de Figma en React</p>
          <Link to="/ejercicio4" className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Ver Ejercicio
          </Link>
        </div>
        
        <div className="p-6 border rounded-lg shadow-md bg-gray-50 dark:bg-gray-800">
          <h3 className="text-xl font-bold mb-2">Ejercicio 5: Tutorial</h3>
          <p className="mb-4">Crea un tutorial interactivo</p>
          <Link to="/ejercicio5" className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Ver Ejercicio
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
