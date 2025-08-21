import React, { forwardRef, useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";

const CircuitCanvas = forwardRef(({
  components,
  connections,
  isSimulating,
  onComponentDrop,
  onComponentSelect,
  selectedComponent
}, ref) => {
  const canvasRef = useRef(null);
  const [draggedComponent, setDraggedComponent] = useState(null);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const componentType = e.dataTransfer.getData('component');
    const rect = canvasRef.current.getBoundingClientRect();
    const position = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
    
    onComponentDrop(componentType, position);
  };

  const ComponentNode = ({ component }) => {
    const isSelected = selectedComponent?.id === component.id;
    const isActive = isSimulating && component.state;
    
    return (
      <div
        className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-200 ${
          isSelected ? 'scale-110 z-10' : 'hover:scale-105'
        }`}
        style={{
          left: component.position.x,
          top: component.position.y
        }}
        onClick={() => onComponentSelect(component)}
      >
        <Card className={`p-3 select-none ${
          isSelected ? 'ring-2 ring-blue-500 shadow-lg' : 'shadow-md hover:shadow-lg'
        } ${isActive ? 'bg-green-100 border-green-300' : 'bg-white'}`}>
          <div className="text-center">
            {/* Component Symbol */}
            <div className={`w-16 h-10 flex items-center justify-center border-2 rounded text-sm font-bold ${
              isActive ? 'bg-green-200 border-green-400 text-green-800' : 'bg-gray-100 border-gray-300'
            }`}>
              {getGateSymbol(component.type)}
            </div>
            
            {/* Component Label */}
            <div className="mt-1 text-xs font-medium text-gray-700">
              {component.type}
            </div>
            
            {/* Input Pins */}
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2">
              {Array(component.inputs).fill().map((_, index) => (
                <div
                  key={`input-${index}`}
                  className={`w-2 h-2 rounded-full border-2 -ml-1 ${
                    index > 0 ? 'mt-1' : ''
                  } ${
                    isSimulating && component.inputStates?.[index]
                      ? 'bg-red-500 border-red-600'
                      : 'bg-gray-300 border-gray-400'
                  }`}
                  title={`Input ${index + 1}: ${
                    isSimulating && component.inputStates?.[index] !== undefined
                      ? (component.inputStates[index] ? '1' : '0')
                      : '?'
                  }`}
                />
              ))}
            </div>
            
            {/* Output Pin */}
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
              <div
                className={`w-2 h-2 rounded-full border-2 -mr-1 ${
                  isSimulating && component.state !== null
                    ? (component.state ? 'bg-green-500 border-green-600' : 'bg-gray-400 border-gray-500')
                    : 'bg-gray-300 border-gray-400'
                }`}
                title={`Output: ${
                  isSimulating && component.state !== null
                    ? (component.state ? '1' : '0')
                    : '?'
                }`}
              />
            </div>
            
            {/* Simulation Indicator */}
            {isSimulating && (
              <div className="absolute -top-1 -right-1">
                <div className={`w-3 h-3 rounded-full animate-pulse ${
                  component.state ? 'bg-green-500' : 'bg-red-500'
                }`} />
              </div>
            )}
          </div>
        </Card>
      </div>
    );
  };

  const getGateSymbol = (type) => {
    const symbols = {
      'AND': '&',
      'OR': '≥1',
      'NOT': '1',
      'NAND': '&̄',
      'NOR': '≥̄1',
      'XOR': '=1',
      'XNOR': '=̄1',
      'INPUT': 'IN',
      'OUTPUT': 'OUT'
    };
    return symbols[type] || type;
  };

  const GridPattern = () => (
    <div className="absolute inset-0 opacity-20">
      <svg width="100%" height="100%">
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
      <div
        ref={canvasRef}
        className="relative w-full h-full"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <GridPattern />
        
        {/* Canvas Info */}
        <div className="absolute top-4 left-4 z-20">
          <div className="bg-white/80 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md">
            <div className="text-sm text-gray-600">
              <span className="font-medium">Components:</span> {components.length}
              {isSimulating && (
                <>
                  <span className="mx-2">•</span>
                  <span className="font-medium text-green-600">● Live Simulation</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Simulation Legend */}
        {isSimulating && (
          <div className="absolute top-4 right-4 z-20">
            <Card className="p-3 bg-white/90 backdrop-blur-sm">
              <div className="text-xs space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>HIGH (1)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>LOW (0)</span>
                </div>
              </div>
            </Card>
          </div>
        )}
        
        {/* Render Components */}
        {components.map((component) => (
          <ComponentNode key={component.id} component={component} />
        ))}
        
        {/* Render Connections */}
        <svg className="absolute inset-0 pointer-events-none z-5">
          {connections.map((connection, index) => (
            <line
              key={index}
              x1={connection.from.x}
              y1={connection.from.y}
              x2={connection.to.x}
              y2={connection.to.y}
              stroke={isSimulating && connection.signal ? '#10b981' : '#6b7280'}
              strokeWidth={isSimulating && connection.signal ? '3' : '2'}
              strokeDasharray={isSimulating && connection.signal ? '5,5' : 'none'}
              className={isSimulating && connection.signal ? 'animate-pulse' : ''}
            />
          ))}
        </svg>
      </div>
    </div>
  );
});

CircuitCanvas.displayName = 'CircuitCanvas';

export default CircuitCanvas;