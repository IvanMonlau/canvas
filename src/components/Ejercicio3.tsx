import { useState, useRef, useEffect } from "react";

const Ejercicio3 = () => {
  const [showTest, setShowTest] = useState(false);
  
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Ejercicio 3: Manipulación de Imágenes con Canvas</h1>
      <p className="mb-4">
        La API Canvas permite dibujar y manipular imágenes en el navegador mediante JavaScript.
        En este ejercicio aprenderás a aplicar filtros a imágenes en tiempo real.
      </p>
      
      <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg mb-6">
        <h2 className="text-xl font-bold mb-2">Teoría: API Canvas</h2>
        <p className="mb-2">
          La Canvas API permite:
        </p>
        <ul className="list-disc pl-6 mb-2">
          <li>Dibujar gráficos y formas</li>
          <li>Manipular píxeles de imágenes</li>
          <li>Aplicar filtros y efectos</li>
          <li>Crear animaciones</li>
        </ul>
        <p>
          Los métodos principales son: getContext("2d"), getImageData(), y putImageData().
        </p>
      </div>
      
      <h2 className="text-2xl font-bold mb-4">Editor de Imágenes</h2>
      <ImageEditor />
      
      <div className="mt-8">
        <button 
          onClick={() => setShowTest(!showTest)}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
        >
          {showTest ? "Ocultar Test" : "Realizar Test"}
        </button>
        
        {showTest && <TestEjercicio3 />}
      </div>
    </div>
  );
};

// ImageEditor Component
const ImageEditor = () => {
  const [image, setImage] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("none");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result as string);
        setFilter("none");
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (image && canvasRef.current) {
      applyFilter();
    }
  }, [filter, image]);

  const applyFilter = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx || !image) return;

    const img = new Image();
    img.src = image;
    
    img.onload = () => {
      // Scale down for performance
      const maxSize = 500;
      let width = img.width;
      let height = img.height;
      
      if (width > height) {
        if (width > maxSize) {
          height *= maxSize / width;
          width = maxSize;
        }
      } else {
        if (height > maxSize) {
          width *= maxSize / height;
          height = maxSize;
        }
      }
      
      canvas.width = width;
      canvas.height = height;
      
      // Draw original image
      ctx.drawImage(img, 0, 0, width, height);
      
      // Apply filter
      if (filter !== "none") {
        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;
        
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          
          if (filter === "grayscale") {
            const avg = (r + g + b) / 3;
            data[i] = data[i + 1] = data[i + 2] = avg;
          } else if (filter === "invert") {
            data[i] = 255 - r;
            data[i + 1] = 255 - g;
            data[i + 2] = 255 - b;
          } else if (filter === "brightness") {
            data[i] = Math.min(255, r + 50);
            data[i + 1] = Math.min(255, g + 50);
            data[i + 2] = Math.min(255, b + 50);
          } else if (filter === "sepia") {
            data[i] = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189);
            data[i + 1] = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168);
            data[i + 2] = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131);
          }
        }
        
        ctx.putImageData(imageData, 0, 0);
      }
    };
  };

  const handleReset = () => {
    setFilter("none");
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="text-center p-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
      
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        <button 
          onClick={triggerFileInput}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          📁 Subir Imagen
        </button>
        
        <button 
          onClick={() => setFilter("grayscale")}
          className={`px-4 py-2 rounded ${filter === "grayscale" ? "bg-blue-500 text-white" : "bg-gray-300"}`}
        >
          Escala de Grises
        </button>
        
        <button 
          onClick={() => setFilter("invert")}
          className={`px-4 py-2 rounded ${filter === "invert" ? "bg-blue-500 text-white" : "bg-gray-300"}`}
        >
          Invertir Colores
        </button>
        
        <button 
          onClick={() => setFilter("brightness")}
          className={`px-4 py-2 rounded ${filter === "brightness" ? "bg-blue-500 text-white" : "bg-gray-300"}`}
        >
          Aumentar Brillo
        </button>
        
        <button 
          onClick={() => setFilter("sepia")}
          className={`px-4 py-2 rounded ${filter === "sepia" ? "bg-blue-500 text-white" : "bg-gray-300"}`}
        >
          Sepia
        </button>
        
        <button 
          onClick={handleReset}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
        >
          Restablecer
        </button>
      </div>
      
      <div className="flex justify-center">
        <canvas 
          ref={canvasRef} 
          className="border-2 border-gray-300 rounded-lg max-w-full"
        />
      </div>
      
      {!image && (
        <p className="mt-4 text-gray-500">
          Sube una imagen para comenzar a editarla
        </p>
      )}
    </div>
  );
};

// Test Component
const TestEjercicio3 = () => {
  const questions = [
    {
      question: "¿Qué API de JavaScript permite manipular imágenes en un canvas?",
      options: ["WebGL", "Canvas API", "Intersection Observer", "File API"],
      answer: "Canvas API",
    },
    {
      question: "¿Cuál de estos métodos obtiene los datos de píxeles de una imagen en Canvas?",
      options: ["getContext()", "getImageData()", "drawImage()", "putImageData()"],
      answer: "getImageData()",
    },
    {
      question: "¿Qué método se usa para aplicar los datos de píxeles modificados al canvas?",
      options: ["getContext()", "getImageData()", "drawImage()", "putImageData()"],
      answer: "putImageData()",
    },
    {
      question: "¿Qué filtro convierte una imagen a blanco y negro?",
      options: ["invert", "sepia", "grayscale", "brightness"],
      answer: "grayscale",
    },
    {
      question: "¿Qué método se usa para obtener el contexto 2D del canvas?",
      options: ["getCanvas()", "getContext('2d')", "canvas.getContext()", "getDrawingContext()"],
      answer: "getContext('2d')",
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
      <h2 className="text-2xl font-bold mb-4">Test de Manipulación de Imágenes</h2>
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

export default Ejercicio3;
