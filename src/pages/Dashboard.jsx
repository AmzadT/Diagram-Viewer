import { useEffect, useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { getComponents } from "../services/api";

const Dashboard = () => {
  const [image, setImage] = useState(null);
  const [components, setComponents] = useState([]);

  useEffect(() => {
    getComponents().then((data) => setComponents(data));
  }, []);

  return (
    <div className="p-6">

      <UploadBox setImage={setImage} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">

        <DiagramViewer image={image} />

        <ComponentList components={components} />

      </div>

    </div>
  );
};

export default Dashboard;