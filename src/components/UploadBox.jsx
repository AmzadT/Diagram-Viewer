import { useState } from "react";

const UploadBox = ({ setImage }) => {
  const [fileName, setFileName] = useState("");

  const handleUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      setFileName(file.name);
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  return (
    <div className="p-4 border rounded flex justify-between items-center p-6 bg-white shadow-lg">
      <div>
        <input type="file" accept="image/*" onChange={handleUpload} />

      {fileName && (
        <p className="mt-2 text-sm">Uploaded: ➡️ {fileName}</p>
      )}
      </div>

      <div className="flex items-center text-blue-600 font-semibold">
          📊 <span>Diagram Viewer</span>
        </div>

    </div>

    
  );
};

export default UploadBox;