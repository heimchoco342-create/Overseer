import React, { useCallback } from 'react';
import ReactFlow, { 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState, 
  addEdge,
  Connection,
  Edge
} from 'reactflow';
import 'reactflow/dist/style.css';

const initialNodes = [
  {
    id: '1',
    data: { label: 'Commander Agent' },
    position: { x: 250, y: 5 },
    style: { background: '#1e1e1e', color: 'white', border: '1px solid #777' },
  },
  {
    id: '2',
    data: { label: 'Red Team' },
    position: { x: 100, y: 150 },
    style: { background: '#450a0a', color: 'white', border: '1px solid #dc2626' },
  },
  {
    id: '3',
    data: { label: 'Blue Team' },
    position: { x: 400, y: 150 },
    style: { background: '#052e16', color: 'white', border: '1px solid #16a34a' },
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  { id: 'e1-3', source: '1', target: '3', animated: true },
];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection | Edge) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div className="h-screen w-screen bg-[#111] text-white flex">
      {/* Sidebar */}
      <div className="w-64 border-r border-[#333] p-4">
        <h1 className="text-xl font-bold mb-4 flex items-center gap-2">
          👁️ Overseer
        </h1>
        <div className="space-y-2">
          <div className="text-xs text-gray-500 uppercase font-bold">Toolbox</div>
          <div className="p-2 bg-[#222] rounded border border-[#444] cursor-grab">Agent Node</div>
          <div className="p-2 bg-[#222] rounded border border-[#444] cursor-grab">Skill Node</div>
          <div className="p-2 bg-[#222] rounded border border-[#444] cursor-grab">MCP Tool</div>
        </div>
      </div>

      {/* Main Canvas */}
      <div className="flex-1 h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <Background color="#444" gap={16} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}

export default App;
