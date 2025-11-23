import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";
import { devtools } from "zustand/middleware";

export const useStore = create(
  devtools((set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {},

    getNodeID: (type) => {
      const newIDs = { ...get().nodeIDs };
      if (!newIDs[type]) newIDs[type] = 0;
      newIDs[type] += 1;
      set({ nodeIDs: newIDs });
      return `${type}-${newIDs[type]}`;
    },

    addNode: (node) => {
      set({ nodes: [...get().nodes, node] });
    },

    onNodesChange: (changes) => {
      set({ nodes: applyNodeChanges(changes, get().nodes) });
    },

    onEdgesChange: (changes) => {
      set({ edges: applyEdgeChanges(changes, get().edges) });
    },

    onConnect: (connection) => {
      set({
        edges: addEdge(
          {
            ...connection,
            type: "smoothstep",
            animated: true,
            markerEnd: { type: MarkerType.Arrow, height: 20, width: 20 },
            style: { stroke: "#60a5fa", strokeWidth: 2 },
          },
          get().edges
        ),
      });
    },

    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) =>
          node.id === nodeId
            ? { ...node, data: { ...node.data, [fieldName]: fieldValue } }
            : node
        ),
      });
    },

    // Correct manual edge creation
    addManualEdge: (
      sourceNodeId,
      targetNodeId,
      sourceHandleId,
      targetHandleId
    ) => {
      const edges = get().edges;

      const exists = edges.some(
        (e) =>
          e.source === sourceNodeId &&
          e.target === targetNodeId &&
          e.sourceHandle === sourceHandleId &&
          e.targetHandle === targetHandleId
      );
      if (exists) return;

      const newEdge = {
        id: `${sourceNodeId}-${targetNodeId}-${Date.now()}`,
        source: sourceNodeId,
        target: targetNodeId,
        sourceHandle: sourceHandleId,
        targetHandle: targetHandleId,
        type: "smoothstep",
        animated: true,
        markerEnd: { type: MarkerType.Arrow, height: 20, width: 20 },
        style: { stroke: "#60a5fa", strokeWidth: 2 },
      };

      set({ edges: [...edges, newEdge] });
    },
  }))
);
