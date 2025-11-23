import { useState, useRef, useCallback } from "react";
import ReactFlow, { Controls, Background, MiniMap } from "reactflow";
import "reactflow/dist/style.css";
import { useStore } from "@/store/pipelineStore";

import InputNode from "../nodes/InputNode";
import LLMNode from "../nodes/LlmNode";
import OutputNode from "../nodes/OutputNode";
import TextNode from "../nodes/TextNode";
import KbReaderNode from "../nodes/KbReaderNode";

const gridSize = 20;
const proOptions = { hideAttribution: true };

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  kbReader: KbReaderNode,
};

const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const getNodeID = useStore((state) => state.getNodeID);
  const addNode = useStore((state) => state.addNode);
  const onNodesChange = useStore((state) => state.onNodesChange);
  const onEdgesChange = useStore((state) => state.onEdgesChange);
  const onConnect = useStore((state) => state.onConnect);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      if (!reactFlowInstance) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();
      const appData = JSON.parse(
        event.dataTransfer.getData("application/reactflow")
      );

      const type = appData?.nodeType;
      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const nodeID = getNodeID(type);

      addNode({
        id: nodeID,
        type,
        position,
        data: { id: nodeID, nodeType: type },
      });
    },
    [reactFlowInstance]
  );

  return (
    <div>
      <div
        ref={reactFlowWrapper}
        className="w-full h-[560px] bg-gray-100 rounded-md overflow-auto"
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={(e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = "move";
          }}
          onInit={setReactFlowInstance}
          snapGrid={[gridSize, gridSize]}
          connectionLineType="smoothstep"
          defaultViewport={{ x: 0, y: 0, zoom: 0.75 }}
          proOptions={proOptions}
          className="border border-gray-300 cursor-crosshair"
        >
          <Background color="#444" gap={gridSize} />
          <Controls />
          <MiniMap
            nodeStrokeColor={() => "#9f7aea"}
            nodeColor={() => "#60a5fa"}
            nodeBorderRadius={4}
          />
        </ReactFlow>
      </div>
    </div>
  );
};

export default PipelineUI;
