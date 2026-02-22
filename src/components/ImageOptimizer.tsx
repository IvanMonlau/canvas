import { useState, useRef } from "react";

interface OptimizedImage {
  format: string;
  url: string;
  size: number;
}

const ImageOptimizer = () => {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string>("");
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [optimizedImages, setOptimizedImages] = useState<OptimizedImage[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setOriginalFile(file);
      setOriginalSize(file.size);
      const url = URL.createObjectURL(file);
      setOriginalUrl(url);
      generateOptimizedImages(file);
    }
  };

  const generateOptimizedImages = async (file: File) => {
    const formats = ["image/webp", "image/avif"];
    const optimized: OptimizedImage[] = [];

    for (const format of formats) {
      try {
        const blob = await convertToFormat(file, format);
        const url = URL.createObjectURL(blob);
        optimized.push({
          format,
          url,
          size: blob.size,
        });
      } catch (error) {
        console.error(`Error converting to ${format}:`, error);
      }
    }

    setOptimizedImages(optimized);
  };

  const convertToFormat = (file: File, format: string): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("No se pudo obtener el contexto del canvas"));
          return;
        }
        
        ctx.drawImage(img, 0, 0);
        
        canvas.toBlob(
          (blob) => {
            URL.revokeObjectURL(url);
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error("No se pudo convertir la imagen"));
            }
          },
          format,
          0.8
        );
      };
      
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Error al cargar la imagen"));
      };
      
      img.src = url;
    });
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const calculateReduction = (original: number, optimized: number): string => {
    const reduction = ((original - optimized) / original) * 100;
    return reduction.toFixed(1) + "%";
  };

  return (
    <div className="flex flex-col items-center">
      <input 
        type="file" 
        accept="image/*"
        onChange={handleFileChange} 
        className="mb-4 p-2 border rounded"
      />
      
      {originalFile && (
        <div className="w-full mb-6">
          <h2 className="text-xl font-bold mt-4 mb-2">Imagen Original</h2>
          <div className="flex flex-col md:flex-row gap-4 items-start">
            <img 
              src={originalUrl} 
              alt="Original" 
              className="max-w-xs rounded shadow-lg" 
            />
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded">
              <p><strong>Nombre:</strong> {originalFile.name}</p>
              <p><strong>Tamaño:</strong> {formatFileSize(originalSize)}</p>
              <p><strong>Tipo:</strong> {originalFile.type}</p>
            </div>
          </div>
        </div>
      )}
      
      {optimizedImages.length > 0 && (
        <div className="mt-6 w-full">
          <h2 className="text-xl font-bold mb-4">Imágenes Optimizadas</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <th className="border border-gray-300 p-2">Formato</th>
                  <th className="border border-gray-300 p-2">Vista Previa</th>
                  <th className="border border-gray-300 p-2">Tamaño</th>
                  <th className="border border-gray-300 p-2">Reducción</th>
                </tr>
              </thead>
              <tbody>
                {optimizedImages.map((img, index) => (
                  <tr key={index} className="border border-gray-300">
                    <td className="border border-gray-300 p-2 font-bold">{img.format}</td>
                    <td className="border border-gray-300 p-2">
                      <img src={img.url} alt={img.format} className="max-w-40 mx-auto" />
                    </td>
                    <td className="border border-gray-300 p-2">{formatFileSize(img.size)}</td>
                    <td className="border border-gray-300 p-2 text-green-600 font-bold">
                      -{calculateReduction(originalSize, img.size)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

export default ImageOptimizer;
