import { AiFillMacCommand } from "react-icons/ai";
import { GrDocumentStore } from "react-icons/gr";
import { IoDocumentTextOutline } from "react-icons/io5";
import { LuFileInput, LuFileOutput } from "react-icons/lu";

export const toolData = [
  {
    id: 1,
    type: "customInput",
    label: "Input",
    icon: LuFileInput,
  },
  {
    id: 2,
    type: "llm",
    label: "LLM",
    icon: AiFillMacCommand,
  },
  {
    id: 3,
    type: "customOutput",
    label: "Output",
    icon: LuFileOutput,
  },
  {
    id: 4,
    type: "text",
    label: "Text",
    icon: IoDocumentTextOutline,
  },
  {
    id: 5,
    type: "kbReader",
    label: "KB Reader",
    icon: GrDocumentStore,
  },
];
