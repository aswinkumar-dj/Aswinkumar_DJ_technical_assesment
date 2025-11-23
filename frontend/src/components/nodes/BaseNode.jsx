import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Handle } from "reactflow";
const BaseNode = ({ title, children, handles, description }) => {
  return (
    <Card className="w-70 rounded-md shadow-xl bg-white text-black border-blue-300 ">
      <CardHeader className="bg-gray-200 rounded-sm px-4 py-2 mx-2">
        <CardTitle className="text-xl font-bold">
          {title.toUpperCase()}
        </CardTitle>
        <CardDescription className="text-sm">{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
      {handles?.map((h) => (
        <Handle key={h.id} {...h} />
      ))}
    </Card>
  );
};
export default BaseNode;
