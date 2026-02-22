import { useState } from "react";
import ImageOptimizer from "./ImageOptimizer";

const Ejercicio1 = () => {
  const [showTest, setShowTest] = useState(false);
  
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Ejercicio 1: Optimización de Imágenes</h1>
      <p className="mb-4">
        En este ejercicio aprenderás sobre los diferentes formatos de imagen, su optimización
        y conversión entre formatos para la web.
      </p>
      
      <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg mb-6">
        <h2 className="text-xl font-bold mb-2">Teoría: Formatos de Imagen</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700">
                <th className="border border-gray-300 p-2">Formato</th>
                <th className="border border-gray-300 p-2">Características</th>
                <th className="border border-gray-300 p-2">Mejor uso</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 p-2 font-bold">JPEG</td>
                <td className="border border-gray-300 p-2">Compresión con pérdida, millones de colores</td>
                <td className="border border-gray-300 p-2">Fotografías</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 font-bold">PNG</td>
                <td className="border border-gray-300 p-2">Compresión sin pérdida, transparencia</td>
                <td className="border border-gray-300 p-2">Gráficos, iconos, logos</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 font-bold">WebP</td>
                <td className="border border-gray-300 p-2">Excelente compresión, transparencia</td>
                <td className="border border-gray-300 p-2">Web moderna</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 font-bold">AVIF</td>
                <td className="border border-gray-300 p-2">Mejor compresión, HDR</td>
                <td className="border border-gray-300 p-2">Web de alto rendimiento</td>
              </tr>
              <tr>
                <td className="border border-gray-300 p-2 font-bold">SVG</td>
                <td className="border border-gray-300 p-2">Vectorial, escalable</td>
                <td className="border border-gray-300 p-2">Iconos, diagramas</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <h2 className="text-2xl font-bold mb-4">Herramienta de Optimización</h2>
      <ImageOptimizer />
      
      <div className="mt-8">
        <button 
          onClick={() => setShowTest(!showTest)}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
        >
          {showTest ? "Ocultar Test" : "Realizar Test"}
        </button>
        
        {showTest && <TestEjercicio1 />}
      </div>
    </div>
  );
};

// Test Component
const questions = [
  {
    question: "¿Cuál de estos formatos soporta transparencia?",
    options: ["JPEG", "PNG", "WebP", "AVIF"],
    answer: "PNG",
  },
  {
    question: "¿Qué formato es más eficiente en la web moderna?",
    options: ["PNG", "JPEG", "WebP", "BMP"],
    answer: "WebP",
  },
  {
    question: "¿Qué tipo de compresión usa JPEG?",
    options: ["Sin pérdida", "Con pérdida", "Ninguna", "Variable"],
    answer: "Con pérdida",
  },
  {
    question: "¿Qué formato es ideal para gráficos vectoriales?",
    options: ["JPEG", "PNG", "SVG", "TIFF"],
    answer: "SVG",
  },
  {
    question: "¿Qué formato ofrece mejor compresión actual?",
    options: ["JPEG", "PNG", "WebP", "AVIF"],
    answer: "AVIF",
  },
  {
    question: "¿Qué herramienta online es recomendada para comprimir PNG?",
    options: ["Photoshop", "TinyPNG", "GIMP", "Paint"],
    answer: "TinyPNG",
  },
  {
    question: "¿El formato WebP soporta animación?",
    options: ["No", "Sí", "Solo en Firefox", "Solo en Chrome"],
    answer: "Sí",
  },
  {
    question: "¿Qué formato es mejor para fotografías?",
    options: ["PNG", "WebP", "JPEG", "GIF"],
    answer: "JPEG",
  },
  {
    question: "¿Qué herramienta es recomendada para comparar calidades de imagen?",
    options: ["Photoshop", "Squoosh", "GIMP", "Illustrator"],
    answer: "Squoosh",
  },
  {
    question: "¿Qué significa comprimir una imagen?",
    options: ["Aumentar resolución", "Reducir tamaño de archivo", "Cambiar formato", "Rotar imagen"],
    answer: "Reducir tamaño de archivo",
  },
];

const TestEjercicio1 = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>(Array(questions.length).fill(""));
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (index: number, option: string) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[index] = option;
    setSelectedAnswers(newAnswers);
    setShowResult(false);
  };

  const checkAnswers = () => {
    const correct = selectedAnswers.filter((ans, i) => ans === questions[i].answer).length;
    setShowResult(true);
    alert(`Has respondido correctamente ${correct} de ${questions.length}`);
  };

  return (
    <div className="mt-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Test de Conocimientos</h2>
      {questions.map((q, i) => (
        <div key={i} className="mb-4">
          <p className="font-semibold mb-2">{i + 1}. {q.question}</p>
          <div className="flex flex-wrap gap-2">
            {q.options.map((opt) => (
              <button
                key={opt}
                className={`px-4 py-2 rounded transition-colors ${
                  selectedAnswers[i] === opt 
                    ? "bg-blue-500 text-white" 
                    : "bg-gray-200 dark:bg-gray-600 hover:bg-gray-300"
                }`}
                onClick={() => handleSelect(i, opt)}
              >
                {opt}
              </button>
            ))}
          </div>
          {showResult && selectedAnswers[i] && (
            <p className={`mt-1 ${selectedAnswers[i] === q.answer ? 'text-green-600' : 'text-red-600'}`}>
              {selectedAnswers[i] === q.answer ? "✓ Correcto" : `✗ La respuesta correcta es: ${q.answer}`}
            </p>
          )}
        </div>
      ))}
      <button 
        onClick={checkAnswers} 
        className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 mt-4 rounded"
      >
        Verificar respuestas
      </button>
    </div>
  );
};

export default Ejercicio1;
