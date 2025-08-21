import React, { forwardRef, useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";

const CircuitCanvas = forwardRef(({
  components,
  connections,
  isSimulating,
  onComponentDrop,
  onComponentSelect,
  selectedComponent,
  showGrid = true
}, ref) => {
  const canvasRef = useRef(null);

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
        className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 ${
          isSelected ? 'scale-110 z-10' : 'hover:scale-105'
        }`}
        style={{
          left: component.position.x,
          top: component.position.y
        }}
        onClick={() => onComponentSelect(component)}
      >
        <Card className={`p-4 select-none backdrop-blur-md border-2 transition-all duration-300 ${
          isSelected ? 'ring-2 ring-purple-500 shadow-2xl shadow-purple-500/25 border-purple-500/50 bg-gray-800/90' : 
          'shadow-lg hover:shadow-xl border-gray-700/50 bg-gray-900/80 hover:bg-gray-800/90'
        } ${
          isActive ? 'shadow-2xl shadow-lime-500/30 border-lime-500/50 bg-gradient-to-r from-lime-900/20 to-green-900/20' : ''
        }`}>
          <div className="text-center relative">
            {/* Component Symbol */}
            <div className={`w-20 h-12 flex items-center justify-center border-2 rounded-lg text-base font-bold transition-all duration-300 ${
              isActive ? 
                'bg-gradient-to-r from-lime-600/30 to-green-600/30 border-lime-400/50 text-lime-300 shadow-lg shadow-lime-500/25' : 
                'bg-gradient-to-r from-gray-800 to-gray-700 border-gray-600 text-gray-300 hover:border-purple-500/50 hover:text-purple-300'
            }`}>
              {getGateSymbol(component.type)}
            </div>
            
            {/* Component Label */}
            <div className={`mt-2 text-xs font-medium transition-colors ${
              isActive ? 'text-lime-300' : 'text-gray-300'
            }`}>
              {component.type}
            </div>
            
            {/* Input Pins */}
            <div className="absolute left-0 top-1/2 transform -translate-y-1/2">
              {Array(component.inputs).fill().map((_, index) => (
                <div
                  key={`input-${index}`}
                  className={`w-3 h-3 rounded-full border-2 -ml-1.5 transition-all duration-300 ${
                    index > 0 ? 'mt-2' : ''
                  } ${
                    isSimulating && component.inputStates?.[index]
                      ? 'bg-lime-500 border-lime-400 shadow-lg shadow-lime-500/50 animate-pulse'
                      : 'bg-gray-700 border-gray-600 hover:border-purple-400'
                  }`}
                  title={`Input ${String.fromCharCode(65 + index)}: ${
                    isSimulating && component.inputStates?.[index] !== undefined
                      ? (component.inputStates[index] ? 'HIGH (1)' : 'LOW (0)')
                      : 'Not connected'
                  }`}
                />
              ))}
            </div>
            
            {/* Output Pin */}
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
              <div
                className={`w-3 h-3 rounded-full border-2 -mr-1.5 transition-all duration-300 ${
                  isSimulating && component.state !== null
                    ? (component.state ? 
                        'bg-lime-500 border-lime-400 shadow-lg shadow-lime-500/50 animate-pulse' : 
                        'bg-red-500 border-red-400 shadow-lg shadow-red-500/50'
                      )
                    : 'bg-gray-700 border-gray-600 hover:border-cyan-400'
                }`}
                title={`Output Y: ${
                  isSimulating && component.state !== null
                    ? (component.state ? 'HIGH (1)' : 'LOW (0)')
                    : 'Not evaluated'
                }`}
              />
            </div>
            
            {/* Simulation Glow Effect */}
            {isSimulating && (
              <div className="absolute -inset-1 rounded-lg opacity-75">
                <div className={`w-full h-full rounded-lg animate-pulse ${
                  component.state ? 
                    'bg-gradient-to-r from-lime-500/20 to-green-500/20' : 
                    'bg-gradient-to-r from-red-500/10 to-pink-500/10'
                }`} />
              </div>
            )}

            {/* Selection Indicator */}
            {isSelected && (
              <div className="absolute -inset-2 rounded-lg border-2 border-purple-500/50 animate-pulse" />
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

  const GridPattern = () => {
    if (!showGrid) return null;
    
    return (
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#8b5cf6" strokeWidth="1"/>
            </pattern>
            <pattern id="dotGrid" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="15" cy="15" r="1" fill="#6366f1" opacity="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotGrid)" />
        </svg>
      </div>
    );
  };

  const ConnectionLines = () => (
    <svg className="absolute inset-0 pointer-events-none z-5">
      {connections.map((connection, index) => (
        <g key={index}>
          {/* Glow effect for active signals */}
          {isSimulating && connection.signal && (
            <line
              x1={connection.from.x}
              y1={connection.from.y}
              x2={connection.to.x}
              y2={connection.to.y}
              stroke="#84cc16"
              strokeWidth="6"
              opacity="0.3"
              className="animate-pulse"
            />
          )}
          {/* Main connection line */}
          <line
            x1={connection.from.x}
            y1={connection.from.y}
            x2={connection.to.x}
            y2={connection.to.y}
            stroke={isSimulating && connection.signal ? '#84cc16' : '#6b7280'}
            strokeWidth={isSimulating && connection.signal ? '3' : '2'}
            strokeDasharray={isSimulating && connection.signal ? 'none' : '5,5'}
            className={`transition-all duration-300 ${
              isSimulating && connection.signal ? 'drop-shadow-[0_0_6px_#84cc16]' : ''
            }`}
          />
          {/* Animated signal flow */}
          {isSimulating && connection.signal && (
            <circle r="3" fill="#84cc16" className="animate-pulse">
              <animateMotion
                dur="2s"
                repeatCount="indefinite"
                path={`M ${connection.from.x},${connection.from.y} L ${connection.to.x},${connection.to.y}`}
              />
            </circle>
          )}
        </g>
      ))}
    </svg>
  );

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-purple-900/30 overflow-hidden">
      <div
        ref={canvasRef}
        className="relative w-full h-full"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <GridPattern />
        
        {/* Ambient Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-600/5 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/5 rounded-full filter blur-3xl animate-pulse animation-delay-1000"></div>
        </div>

        {/* Canvas Info */}
        {isSimulating && (
          <div className="absolute top-6 right-6 z-20">
            <Card className="bg-gray-900/90 backdrop-blur-md border-gray-700/50 shadow-2xl">
              <div className="p-3">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-lime-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-lime-400">HIGH (1)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm font-medium text-red-400">LOW (0)</span>
                  </div>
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
        <ConnectionLines />
      </div>
    </div>
  );
});

CircuitCanvas.displayName = 'CircuitCanvas';

export default CircuitCanvas;