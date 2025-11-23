import BaseNode from "./BaseNode";
import { Position } from "reactflow";

const LLMNode = ({ id }) => {
  return (
    <BaseNode
      title="LLM"
      handles={[
        {
          type: "target",
          position: Position.Left,
          id: `${id}-system`,
          style: { top: "30%" },
        },
        {
          type: "target",
          position: Position.Left,
          id: `${id}-prompt`,
          style: { top: "60%" },
        },
        { type: "source", position: Position.Right, id: `${id}-response` },
      ]}
      description="Processes input using a large language model to generate intelligent responses"
    >
      <p className="text-xs opacity-70">Large Language Model</p>
    </BaseNode>
  );
};
export default LLMNode;
