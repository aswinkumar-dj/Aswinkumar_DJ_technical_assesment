import DraggableNode from "./DraggableNode";
import { toolData } from "./toolData.js";

const PipelineToolbar = () => {
  return (
    <div className="p-1">
      <div className="flex flex-wrap gap-3">
        {toolData.map((tool) => (
          <DraggableNode
            key={tool.id}
            type={tool.type}
            label={tool.label}
            Icon={tool.icon}
          />
        ))}
      </div>
    </div>
  );
};
export default PipelineToolbar;
