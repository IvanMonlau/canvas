import { useState } from "react";

const Ejercicio4 = () => {
  const [showTest, setShowTest] = useState(false);
  
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Ejercicio 4: Integración de Figma en React</h1>
      <p className="mb-4">
        Figma es una herramienta de diseño que permite crear interfaces y gráficos para la web.
        En este ejercicio aprenderás a exportar diseños desde Figma y usarlos en React.
      </p>
      
      <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg mb-6">
        <h2 className="text-xl font-bold mb-2">Teoría: Figma y React</h2>
        <p className="mb-2">
          Figma permite diseñar interfaces que se pueden exportar a diferentes formatos:
        </p>
        <ul className="list-disc pl-6 mb-2">
          <li><strong>SVG</strong> - Para iconos y gráficos escalables</li>
          <li><strong>PNG/WebP</strong> - Para imágenes estáticas optimizadas</li>
          <li><strong>JSX</strong> - Componentes React con plugins como Anima</li>
          <li><strong>Tailwind CSS</strong> - Código Tailwind con plugins</li>
        </ul>
        <p className="mb-2">
          <strong>Plugins recomendados:</strong>
        </p>
        <ul className="list-disc pl-6">
          <li>Figma to Code - Convierte a HTML/React</li>
          <li>Anima - Genera código automáticamente</li>
          <li>SVG Export - Exporta SVGs optimizados</li>
          <li>Tailwind CSS - Transforma a clases Tailwind</li>
        </ul>
      </div>
      
      <h2 className="text-2xl font-bold mb-4">Componente Exportado desde Figma</h2>
      <p className="mb-4">A continuación se muestra un ejemplo de un componente diseñado en Figma 
      y exportado a React:</p>
      
      <FigmaComponent />
      
      <div className="mt-8">
        <button 
          onClick={() => setShowTest(!showTest)}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
        >
          {showTest ? "Ocultar Test" : "Realizar Test"}
        </button>
        
        {showTest && <TestEjercicio4 />}
      </div>
    </div>
  );
};

// FigmaComponent - Simulated export from Figma
const FigmaComponent = () => {
  const [likes, setLikes] = useState(0);
  
  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-xl shadow-lg max-w-md mx-auto">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
          F
        </div>
        <div>
          <h3 className="font-bold text-lg">Diseño de Figma</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Exportado a React</p>
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg p-8 mb-4 flex items-center justify-center">
        <span className="text-6xl">🎨</span>
      </div>
      
      <p className="text-gray-600 dark:text-gray-300 mb-4">
        Este componente fue diseñado en Figma y convertido en código React con Tailwind CSS.
      </p>
      
      <div className="flex gap-3">
        <button 
          onClick={() => setLikes(likes + 1)}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          👍 Me gusta ({likes})
        </button>
        <button className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 px-4 py-2 rounded-lg font-medium transition-colors">
          💬 Comentar
        </button>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>📤 Exportado desde Figma</span>
          <span>•</span>
          <span>🖥️ Componente React</span>
        </div>
      </div>
    </div>
  );
};

// Test Component
const TestEjercicio4 = () => {
  const questions = [
    {
      question: "¿Qué formato es ideal para exportar iconos desde Figma?",
      options: ["JPEG", "PNG", "SVG", "BMP"],
      answer: "SVG",
    },
    {
      question: "¿Qué plugin permite exportar código JSX desde Figma?",
      options: ["Tailwind CSS for Figma", "Anima for Figma", "SVG Export", "Figma Icons"],
      answer: "Anima for Figma",
    },
    {
      question: "¿Qué tipo de gráficos son los SVGs?",
      options: ["Mapas de bits", "Vectoriales", "Animados", "Tridimensionales"],
      answer: "Vectoriales",
    },
    {
      question: "¿Cuál es una ventaja de usar Figma con React?",
      options: [
        "Las imágenes siempre son de alta calidad",
        "Se pueden exportar componentes directamente",
        "No necesita Internet",
        "Genera archivos más pequeños",
      ],
      answer: "Se pueden exportar componentes directamente",
    },
    {
      question: "¿Qué herramienta de Figma genera código Tailwind automáticamente?",
      options: ["SVG Export", "Figma to Code", "Anima", "Color Palettes"],
      answer: "Anima",
    },
  ];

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
      <h2 className="text-2xl font-bold mb-4">Test sobre Figma y React</h2>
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

export default Ejercicio4;
