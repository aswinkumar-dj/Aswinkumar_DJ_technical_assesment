import { useState, useRef, useEffect } from "react";
import BaseNode from "./BaseNode";
import { Label } from "@/components/ui/label";
import { Position } from "reactflow";
import { useStore } from "../../store/pipelineStore";

const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const textareaRef = useRef(null);

  const nodes = useStore((state) => state.nodes);
  const updateNodeField = useStore((state) => state.updateNodeField);
  const addManualEdge = useStore((state) => state.addManualEdge);

  const resizeTextarea = () => {
    if (!textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
  };

  useEffect(() => {
    resizeTextarea();
  }, []);

  const handleSelectVariable = (node) => {
    const newText = currText.replace(/{{$|{{\s*$/, `{{ ${node.id} }}`);
    setCurrText(newText);
    updateNodeField(id, "text", newText);
    setShowSuggestions(false);

    // correct edge creation
    addManualEdge(node.id, id, `${node.id}-output`, `${id}-input`);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setCurrText(value);
    updateNodeField(id, "text", value);
    resizeTextarea();

    if (value.endsWith("{{")) setShowSuggestions(true);
    else if (!value.includes("{{")) setShowSuggestions(false);
  };

  return (
    <BaseNode
      title="Text Node"
      description="Stores text & allows {{variable}} linking"
      handles={[
        { type: "target", position: Position.Left, id: `${id}-input` },
        { type: "source", position: Position.Right, id: `${id}-output` },
      ]}
    >
      <Label>Text</Label>

      <div className="relative">
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleChange}
          rows={1}
          className="w-full border rounded p-2 resize-none overflow-hidden border-gray-400"
          placeholder="Type text... Type {{ to insert another node"
        />

        {showSuggestions && (
          <div className="absolute left-0 mt-1 w-full bg-white border border-gray-300 rounded shadow-md z-50">
            {nodes
              .filter((n) => n.id !== id)
              .map((node) => (
                <div
                  key={node.id}
                  onClick={() => handleSelectVariable(node)}
                  className="px-2 py-1 cursor-pointer hover:bg-gray-200"
                >
                  {node.data.label || node.id}
                </div>
              ))}

            {nodes.length === 1 && (
              <div className="px-2 py-1 text-gray-400 text-sm">
                No other nodes
              </div>
            )}
          </div>
        )}
      </div>
    </BaseNode>
  );
};

export default TextNode;
