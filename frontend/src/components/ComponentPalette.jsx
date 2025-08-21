import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  Zap,
  HelpCircle,
  Box,
  Settings,
  Cpu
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
      className="group cursor-move p-4 border-2 border-dashed border-gray-600/50 rounded-xl hover:border-purple-400 hover:bg-purple-600/10 transition-all duration-300 hover:scale-105 bg-gray-800/50 backdrop-blur-sm shadow-lg hover:shadow-purple-500/20"
    >
      <div className="text-center">
        <div className="w-14 h-10 mx-auto mb-3 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-lg flex items-center justify-center text-purple-300 font-bold text-lg border border-purple-500/30 group-hover:from-purple-500/30 group-hover:to-cyan-500/30 group-hover:text-purple-200 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-purple-500/25">
          {gate.symbol}
        </div>
        <h3 className="font-medium text-sm text-white group-hover:text-purple-300 transition-colors">{gate.name}</h3>
        <p className="text-xs text-gray-400 mt-1 group-hover:text-gray-300 transition-colors">
          {gate.inputs} in → {gate.outputs} out
        </p>
      </div>
    </div>
  );

  const InputOutput = ({ type, label, color, iconColor }) => (
    <div
      draggable
      onDragStart={(e) => handleDragStart(e, type)}
      onClick={() => handleClick(type)}
      className="group cursor-move p-4 border-2 border-dashed border-gray-600/50 rounded-xl hover:border-cyan-400 hover:bg-cyan-600/10 transition-all duration-300 hover:scale-105 bg-gray-800/50 backdrop-blur-sm shadow-lg hover:shadow-cyan-500/20"
    >
      <div className="text-center">
        <div className={`w-10 h-10 mx-auto mb-2 ${color} rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          {type === 'INPUT' ? 'I' : 'O'}
        </div>
        <p className="text-xs text-white font-medium group-hover:text-cyan-300 transition-colors">{label}</p>
      </div>
    </div>
  );

  return (
    <Card className="bg-gray-900/90 backdrop-blur-md border-gray-700/50 shadow-2xl shadow-purple-500/10">
      <CardHeader className="pb-4">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-lg flex items-center justify-center">
            <Box className="w-4 h-4 text-white" />
          </div>
          <CardTitle className="text-lg text-white">Component Toolbox</CardTitle>
        </div>
        <p className="text-sm text-gray-400">Drag components to canvas or click to place</p>
      </CardHeader>

      <CardContent className="space-y-6 max-h-[70vh] overflow-y-auto">
        {/* Logic Gates */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-semibold text-white">Logic Gates</h3>
            </div>
            <Badge className="bg-lime-600/20 text-lime-300 border-lime-500/30 text-xs">
              Ready
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {mockLogicGates.map((gate) => (
              <GateComponent key={gate.type} gate={gate} />
            ))}
          </div>
        </div>

        <Separator className="bg-gray-700" />

        {/* Input/Output */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-white">Input/Output</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <InputOutput 
              type="INPUT" 
              label="Switch" 
              color="bg-gradient-to-r from-lime-500 to-green-600" 
            />
            <InputOutput 
              type="OUTPUT" 
              label="LED" 
              color="bg-gradient-to-r from-red-500 to-pink-600" 
            />
          </div>
        </div>

        <Separator className="bg-gray-700" />

        {/* Coming Soon */}
        <div className="opacity-60">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Settings className="w-4 h-4 text-gray-500" />
              <h3 className="text-sm font-semibold text-gray-400">Advanced Components</h3>
            </div>
            <Badge variant="outline" className="border-gray-600 text-gray-500 text-xs">
              Phase 2
            </Badge>
          </div>
          <div className="space-y-3 text-sm text-gray-500">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <span>Multiplexers & Demultiplexers</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <span>Encoders & Decoders</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <span>Flip-Flops & Latches</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <span>Counters & Registers</span>
            </div>
          </div>
        </div>

        <Separator className="bg-gray-700" />

        {/* Quick Tips */}
        <Card className="bg-gradient-to-r from-purple-900/50 to-cyan-900/50 border-purple-500/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center space-x-2 text-purple-300">
              <HelpCircle className="w-4 h-4" />
              <span>Pro Tips</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-xs text-purple-200">
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <p><span className="font-medium">Drag & Drop:</span> Move components to canvas</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <p><span className="font-medium">Connect:</span> Click pins to create glowing wires</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-lime-400 rounded-full mt-1.5 flex-shrink-0"></div>
                <p><span className="font-medium">Simulate:</span> Watch signals flow in real-time</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </Card>
  );
};

export default ComponentPalette;