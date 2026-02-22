import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";

const Ejercicio5 = () => {
  const [showTest, setShowTest] = useState(false);
  
  const ejercicios = [
    { id: 1, title: "Optimización de Imágenes", path: "/ejercicio1", description: "Aprende sobre formatos y conversión" },
    { id: 2, title: "Lazy Loading", path: "/ejercicio2", description: "Implementa carga diferida" },
    { id: 3, title: "Manipulación con Canvas", path: "/ejercicio3", description: "Aplica filtros a imágenes" },
    { id: 4, title: "Figma a React", path: "/ejercicio4", description: "Exporta diseños de Figma" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Ejercicio 5: Tutorial Interactivo</h1>
      <p className="mb-4">
        En este ejercicio crearás un tutorial interactivo donde documentarás todos los ejercicios realizados.
        Podrás escribir tus notas, subir imágenes y guardar tu progreso.
      </p>
      
      <h2 className="text-2xl font-bold mb-4">Resumen de Ejercicios</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {ejercicios.map((ejercicio) => (
          <div key={ejercicio.id} className="p-4 border rounded-lg shadow-md bg-gray-50 dark:bg-gray-800">
            <h3 className="text-xl font-semibold mb-2">{ejercicio.id}. {ejercicio.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-3">{ejercicio.description}</p>
            <Link to={ejercicio.path} className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Ver Ejercicio
            </Link>
          </div>
        ))}
      </div>
      
      <h2 className="text-2xl font-bold mb-4">Notas del Estudiante</h2>
      <MarkdownEditor />
      
      <div className="mt-8">
        <button 
          onClick={() => setShowTest(!showTest)}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
        >
          {showTest ? "Ocultar Test Final" : "Realizar Test Final"}
        </button>
        
        {showTest && <TestFinal />}
      </div>
    </div>
  );
};

// MarkdownEditor Component
const MarkdownEditor = () => {
  const [text, setText] = useState<string>(() => {
    return localStorage.getItem("tutorialContent") || `# Mi Tutorial de Optimización de Imágenes

## Ejercicio 1: Optimización de Imágenes
He aprendido sobre los diferentes formatos de imagen:
- **JPEG**: Ideal para fotografías
- **PNG**: Para gráficos con transparencia
- **WebP**: Formato moderno con buena compresión
- **AVIF**: Mejor compresión actual

## Ejercicio 2: Lazy Loading
La carga diferida mejora el rendimiento de la página.

## Ejercicio 3: Canvas
Puedo aplicar filtros como escala de grises, inverso y sepia.

## Ejercicio 4: Figma
Exportar diseños de Figma a React es muy útil.

## Mis Conclusiones
Escribe aquí tus conclusiones y aprendizajes...
`;
  });
  const [showPreview, setShowPreview] = useState(true);

  useEffect(() => {
    localStorage.setItem("tutorialContent", text);
  }, [text]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setText((prev) => prev + `\n\n![Imagen subida](${reader.result})\n\n`);
      };
      reader.readAsDataURL(file);
    }
  };

  const exportToPDF = () => {
    // Simple text export since jsPDF might not be available
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tutorial-notas.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearNotes = () => {
    if (confirm("¿Estás seguro de que quieres borrar todas las notas?")) {
      setText("");
    }
  };

  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-2 mb-4">
        <input 
          type="file" 
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
          id="image-upload"
        />
        <label 
          htmlFor="image-upload"
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded cursor-pointer"
        >
          📷 Subir Imagen
        </label>
        <button 
          onClick={exportToPDF}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
        >
          📥 Exportar Notas
        </button>
        <button 
          onClick={clearNotes}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          🗑️ Borrar Notas
        </button>
        <button 
          onClick={() => setShowPreview(!showPreview)}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
        >
          {showPreview ? "👁️ Ocultar Vista Previa" : "👁️ Mostrar Vista Previa"}
        </button>
      </div>
      
      <textarea
        className="w-full h-64 border p-4 rounded-lg dark:bg-gray-700 dark:border-gray-600"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Escribe tus notas aquí usando Markdown..."
      />
      
      {showPreview && (
        <div className="mt-4 p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
          <h3 className="text-lg font-bold mb-2">Vista Previa</h3>
          <div className="prose dark:prose-invert max-w-none">
            <ReactMarkdown>{text}</ReactMarkdown>
          </div>
        </div>
      )}
    </div>
  );
};

// Test Final Component
const TestFinal = () => {
  const allQuestions = [
    {
      question: "¿Cuál es el formato más eficiente para imágenes en la web?",
      options: ["JPEG", "PNG", "WebP", "AVIF"],
      answer: "AVIF",
    },
    {
      question: "¿Qué herramienta permite diseñar interfaces web?",
      options: ["Photoshop", "Figma", "GIMP", "Paint"],
      answer: "Figma",
    },
    {
      question: "¿Qué técnica permite cargar imágenes solo cuando son visibles?",
      options: ["Preloading", "Lazy Loading", "Caching", "Compression"],
      answer: "Lazy Loading",
    },
    {
      question: "¿Qué API se usa para manipular imágenes píxel a píxel?",
      options: ["Fetch API", "Canvas API", "WebGL", "File API"],
      answer: "Canvas API",
    },
    {
      question: "¿Qué formato de imagen soporta transparencia y tiene buena compresión?",
      options: ["JPEG", "BMP", "WebP", "TIFF"],
      answer: "WebP",
    },
    {
      question: "¿Qué método de Canvas obtiene los datos de píxeles?",
      options: ["getContext()", "getImageData()", "putImageData()", "drawImage()"],
      answer: "getImageData()",
    },
    {
      question: "¿Qué tipo de gráficos son los SVGs?",
      options: ["Mapas de bits", "Vectoriales", "Animados", "Tridimensionales"],
      answer: "Vectoriales",
    },
    {
      question: "¿Dónde se guardan las notas del tutorial?",
      options: ["Servidor", "localStorage", "Cookies", "SessionStorage"],
      answer: "localStorage",
    },
  ];

  // Shuffle and select 5 random questions
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
  const questions = shuffled.slice(0, 5);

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
    <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 rounded-lg">
      <h2 className="text-2xl font-bold mb-4">🎯 Test Final</h2>
      <p className="mb-4 text-gray-600 dark:text-gray-300">
        Responde estas 5 preguntas aleatorias sobre todo lo aprendido.
      </p>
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
                    : "bg-white dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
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

export default Ejercicio5;
