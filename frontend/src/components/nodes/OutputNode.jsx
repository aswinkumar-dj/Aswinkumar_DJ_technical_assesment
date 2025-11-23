import { useState } from "react";
import BaseNode from "./BaseNode";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "@/components/ui/select";
import { Position } from "reactflow";

const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );
  const [outputType, setOutputType] = useState(data.outputType || "Text");

  return (
    <BaseNode
      title="Output"
      handles={[{ type: "target", position: Position.Left, id: `${id}-value` }]}
      description="Displays or delivers the final result produced by the workflow"
    >
      <Label>Name</Label>
      <Input
        value={currName}
        onChange={(e) => setCurrName(e.target.value)}
        className="border border-gray-400"
      />

      <Label>Type</Label>
      <Select value={outputType} onValueChange={setOutputType}>
        <SelectTrigger className="border border-gray-400">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Text">Text</SelectItem>
          <SelectItem value="File">Image</SelectItem>
        </SelectContent>
      </Select>
    </BaseNode>
  );
};
export default OutputNode;
