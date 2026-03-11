import { useState } from "react";

const ComponentList = ({ components }) => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="p-4 border rounded-lg bg-white shadow-lg">
      <h2 className="font-bold mb-2">Components</h2>

      {components.map((comp) => (
        <div
          key={comp.id}
          onClick={() => setSelected(comp.id)}
          className={`p-2 cursor-pointer ${
            selected === comp.id ? "bg-blue-200" : ""
          }`}
        >
          {comp.name}
        </div>
      ))}
    </div>
  );
};

export default ComponentList;