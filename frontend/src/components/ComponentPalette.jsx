import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  Zap,
  HelpCircle,
  Box
} from "lucide-react";
import { mockLogicGates } from "./mock/mockData";

const ComponentPalette = ({ onComponentSelect }) => {
  
  const handleDragStart = (e, componentType) => {
    e.dataTransfer.setData('component', componentType);
  };

  const handleClick = (componentType) => {
    // Place component at center of canvas when clicked
    const centerPosition = { x: 400, y: 300 };
    onComponentSelect(componentType, centerPosition);
  };

  const GateComponent = ({ gate }) => (
    <div
      draggable
      onDragStart={(e) => handleDragStart(e, gate.type)}
      onClick={() => handleClick(gate.type)}
      className="group cursor-move p-3 border-2 border-dashed border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all duration-200 hover:scale-105 bg-white"
    >
      <div className="text-center">
        <div className="w-12 h-8 mx-auto mb-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded flex items-center justify-center text-blue-800 font-bold text-lg border">
          {gate.symbol}
        </div>
        <h3 className="font-medium text-sm text-gray-900">{gate.name}</h3>
        <p className="text-xs text-gray-500 mt-1">
          {gate.inputs} input{gate.inputs > 1 ? 's' : ''} → {gate.outputs} output
        </p>
      </div>
    </div>
  );

  const InputOutput = ({ type, label, color }) => (
    <div
      draggable
      onDragStart={(e) => handleDragStart(e, type)}
      onClick={() => handleClick(type)}
      className="group cursor-move p-2 border-2 border-dashed border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-all duration-200 hover:scale-105 bg-white"
    >
      <div className="text-center">
        <div className={`w-8 h-8 mx-auto mb-1 ${color} rounded-full flex items-center justify-center text-white text-xs font-bold`}>
          {type === 'INPUT' ? 'I' : 'O'}
        </div>
        <p className="text-xs text-gray-900 font-medium">{label}</p>
      </div>
    </div>
  );

  return (
    <div className="p-4 space-y-6 h-full overflow-y-auto">
      {/* Header */}
      <div>
        <div className="flex items-center space-x-2 mb-2">
          <Box className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Components</h2>
        </div>
        <p className="text-sm text-gray-600">Drag & drop or click to place</p>
      </div>

      {/* Logic Gates */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center space-x-2">
            <Zap className="w-4 h-4 text-blue-600" />
            <span>Logic Gates</span>
          </CardTitle>
          <Badge variant="secondary" className="w-fit bg-blue-100 text-blue-800">
            Phase 1 Ready
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {mockLogicGates.map((gate) => (
              <GateComponent key={gate.type} gate={gate} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Input/Output */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Input/Output</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <InputOutput 
              type="INPUT" 
              label="Input" 
              color="bg-green-600" 
            />
            <InputOutput 
              type="OUTPUT" 
              label="Output" 
              color="bg-red-600" 
            />
          </div>
        </CardContent>
      </Card>

      {/* Coming Soon */}
      <Card className="opacity-60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base text-gray-500">Coming Soon</CardTitle>
          <Badge variant="outline" className="w-fit">
            Phase 2
          </Badge>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm text-gray-500">
            <p>• Multiplexers & Demux</p>
            <p>• Encoders & Decoders</p>
            <p>• Flip-Flops & Latches</p>
            <p>• Counters & Registers</p>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Help Section */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center space-x-2 text-blue-800">
            <HelpCircle className="w-4 h-4" />
            <span>Quick Tips</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-xs text-blue-700">
            <p>• <strong>Drag & Drop:</strong> Drag components to canvas</p>
            <p>• <strong>Click to Place:</strong> Click component then click canvas</p>
            <p>• <strong>Connect:</strong> Click on component pins to connect</p>
            <p>• <strong>Simulate:</strong> Press play to see live signals</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ComponentPalette;