import { useState } from "react";
import BaseNode from "./BaseNode";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectContent,
  SelectValue,
} from "@/components/ui/select";
import { Position } from "reactflow";

const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [inputType, setInputType] = useState(data.inputType || "Text");

  return (
    <BaseNode
      title="Input"
      handles={[
        { type: "source", position: Position.Right, id: `${id}-value` },
      ]}
      description="Provides the initial data or prompt that starts the workflow"
    >
      <div className="space-y-3 ">
        <Label>Name</Label>
        <Input
          value={currName}
          className="border border-gray-400"
          onChange={(e) => setCurrName(e.target.value)}
        />
      </div>

      <div className="space-y-3">
        <Label>Type</Label>
        <Select value={inputType} onValueChange={setInputType}>
          <SelectTrigger className="border border-gray-400">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Text">Text</SelectItem>
            <SelectItem value="File">File</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </BaseNode>
  );
};
export default InputNode;
