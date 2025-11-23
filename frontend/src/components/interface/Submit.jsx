import { useStore } from "@/store/pipelineStore";

const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    console.log("Submit clicked!");
    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      console.log("Response status:", response.status);

      const data = await response.json();
      console.log("Data received:", data);

      alert(
        `num_nodes: ${data.num_nodes}\n` +
          `num_edges: ${data.num_edges}\n` +
          `is_dag: ${data.is_dag}`
      );
    } catch (error) {
      console.error("Fetch Failed:", error);
      alert("Failed to submit pipeline");
    }
  };

  return (
    <div className="flex justify-center items-center pr-4">
      <button
        type="button"
        className="px-6 py-1 bg-blue-500 text-white font-bold rounded-sm hover:bg-blue-300 transition-colors duration-300"
        onClick={handleSubmit}
      >
        ⟟ Submit
      </button>
    </div>
  );
};

export default SubmitButton;
