import { useState, useRef, useEffect } from "react";

const Ejercicio2 = () => {
  const [showTest, setShowTest] = useState(false);
  
  const images = [
    { src: "https://picsum.photos/600/400?random=1", alt: "Imagen 1" },
    { src: "https://picsum.photos/600/400?random=2", alt: "Imagen 2" },
    { src: "https://picsum.photos/600/400?random=3", alt: "Imagen 3" },
    { src: "https://picsum.photos/600/400?random=4", alt: "Imagen 4" },
    { src: "https://picsum.photos/600/400?random=5", alt: "Imagen 5" },
    { src: "https://picsum.photos/600/400?random=6", alt: "Imagen 6" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Ejercicio 2: Lazy Loading en Imágenes</h1>
      <p className="mb-4">
        Lazy Loading es una técnica que retrasa la carga de imágenes hasta que el usuario 
        las necesita, mejorando el rendimiento de la página web.
      </p>
      
      <div className="bg-blue-50 dark:bg-blue-900 p-4 rounded-lg mb-6">
        <h2 className="text-xl font-bold mb-2">Teoría: ¿Qué es Lazy Loading?</h2>
        <p className="mb-2">
          Cuando una página tiene muchas imágenes, cargarlas todas al mismo tiempo:
        </p>
        <ul className="list-disc pl-6 mb-2">
          <li>Ralentiza la carga inicial de la página</li>
          <li>Consume más ancho de banda</li>
          <li>Empeora la experiencia del usuario</li>
        </ul>
        <p>
          Con Lazy Loading, las imágenes se cargan solo cuando son visibles en pantalla, 
          reduciendo el tiempo de carga inicial.
        </p>
      </div>
      
      <h2 className="text-2xl font-bold mb-4">Ejemplo de Lazy Loading</h2>
      <p className="mb-4">Las siguientes imágenes se cargarán solo cuando sean visibles en pantalla. 
      Haz scroll hacia abajo para ver la diferencia.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {images.map((img, index) => (
          <LazyImage key={index} src={img.src} alt={img.alt} />
        ))}
      </div>
      
      <div className="mt-8">
        <button 
          onClick={() => setShowTest(!showTest)}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded"
        >
          {showTest ? "Ocultar Test" : "Realizar Test"}
        </button>
        
        {showTest && <TestEjercicio2 />}
      </div>
    </div>
  );
};

// LazyImage Component
interface LazyImageProps {
  src: string;
  alt: string;
}

const LazyImage = ({ src, alt }: LazyImageProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative overflow-hidden rounded-lg shadow-md bg-gray-200" style={{ height: "250px" }}>
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-gray-500">Cargando...</div>
        </div>
      )}
      <img
        ref={imgRef}
        src={isVisible ? src : ""}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};


// Test Component
const TestEjercicio2 = () => {
  const questions = [
    {
      question: "¿Qué hace Lazy Loading?",
      options: [
        "Carga todas las imágenes de inmediato",
        "Carga imágenes solo cuando son visibles",
        "Reduce la calidad de las imágenes",
        "Elimina las imágenes duplicadas",
      ],
      answer: "Carga imágenes solo cuando son visibles",
    },
    {
      question: "¿Qué API de JavaScript se usa para Lazy Loading?",
      options: ["Fetch API", "Intersection Observer", "Canvas API", "Web Audio API"],
      answer: "Intersection Observer",
    },
    {
      question: "¿Cuál es el beneficio principal de Lazy Loading?",
      options: [
        "Mejora la calidad de las imágenes",
        "Reduce el tiempo de carga inicial",
        "Aumenta el tamaño de las imágenes",
        "Elimina la necesidad de imágenes",
      ],
      answer: "Reduce el tiempo de carga inicial",
    },
    {
      question: "¿Qué atributo HTML5 permite Lazy Loading nativo?",
      options: ["loading='lazy'", "lazy-load='true'", "data-lazy='yes'", "defer='loading'"],
      answer: "loading='lazy'",
    },
    {
      question: "¿Qué valor de threshold significa que la imagen se carga cuando está 10% visible?",
      options: ["0.01", "0.1", "1.0", "10"],
      answer: "0.1",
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
      <h2 className="text-2xl font-bold mb-4">Test de Lazy Loading</h2>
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

export default Ejercicio2;
