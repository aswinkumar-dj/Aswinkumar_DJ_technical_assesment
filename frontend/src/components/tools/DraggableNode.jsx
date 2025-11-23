const DraggableNode = ({ type, label, Icon }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className=" px-5 border border-gray-300 flex flex-col rounded-sm items-center justify-center text-lg font-semibold shadow-lg py-3 space-y-2 bg-white hover:bg-gray-100 transition-colors duration-300"
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      draggable
    >
      <span className="text-xl">
        <Icon />
      </span>
      <span className="text-black">{label}</span>
    </div>
  );
};
export default DraggableNode;
