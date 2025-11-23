import React, { useState } from "react";
import { Label } from "../ui/label";
import BaseNode from "./BaseNode";
import { Input } from "../ui/input";
import { Position } from "reactflow";

const KbReaderNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "");

  return (
    <BaseNode
      title="Knowledge Base"
      description="Extracts and summarizes information from a knowledge base"
      handles={[
        { type: "target", position: Position.Left, id: `${id}-input` },
        { type: "source", position: Position.Right, id: `${id}-output` },
      ]}
    >
      <Label>Query</Label>
      <Input
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
        placeholder="Search query"
        className="border border-gray-400"
      />
    </BaseNode>
  );
};

export default KbReaderNode;
