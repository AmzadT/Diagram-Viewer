import { useState } from "react";

const DiagramViewer = ({ image }) => {
  const [zoom, setZoom] = useState(1);

  const zoomIn = () =>
    setZoom((prev) => Math.min(prev + 0.2)); 

  const zoomOut = () =>
    setZoom((prev) => Math.max(prev - 0.2, 0.1)); 

  const reset = () => setZoom(1);

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        Diagram Viewer
      </h2>

      <div className="flex flex-wrap gap-3 mb-4">
        <button
          onClick={zoomIn}
          className="px-4 py-2 bg-blue-400 text-white rounded-lg 
          shadow hover:bg-blue-600 hover:shadow-md 
          transition duration-300 font-medium"
        >
          🔍 Zoom In
        </button>

        <button
          onClick={zoomOut}
          className="px-4 py-2 bg-purple-400 text-white rounded-lg 
          shadow hover:bg-purple-600 hover:shadow-md 
          transition duration-300 font-medium"
        >
          🔎 Zoom Out
        </button>

        <button
          onClick={reset}
          className="px-4 py-2 bg-red-400 text-white rounded-lg 
          shadow hover:bg-red-600 hover:shadow-md 
          transition duration-300 font-medium"
        >
          🔄 Reset
        </button>
      </div>

      <div className="flex items-center justify-center border rounded-lg bg-gray-100 p-6 min-h-[250px] overflow-hidden">
        {image ? (
          <img
            src={image}
            alt="diagram"
            style={{ transform: `scale(${zoom})` }}
            className="transition-transform duration-300 max-w-full"
          />
        ) : (
          <p className="text-gray-700">No Diagram/Image Uploaded</p>
        )}
      </div>
    </div>
  );
};

export default DiagramViewer;