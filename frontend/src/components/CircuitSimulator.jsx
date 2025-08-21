import React, { useState, useRef, useCallback } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import ComponentPalette from "./ComponentPalette";
import CircuitCanvas from "./CircuitCanvas";
import TruthTable from "./TruthTable";
import AITutor from "./AITutor";
import { useNavigate } from "react-router-dom";
import { 
  Home, 
  Play, 
  Square, 
  RotateCcw, 
  Download, 
  FileText,
  Image as ImageIcon,
  Brain,
  Table,
  Lightbulb
} from "lucide-react";
import { mockCircuits } from "./mock/mockData";
import { useToast } from "../hooks/use-toast";

const CircuitSimulator = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const canvasRef = useRef(null);
  
  const [components, setComponents] = useState([]);
  const [connections, setConnections] = useState([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [showTruthTable, setShowTruthTable] = useState(false);
  const [showAITutor, setShowAITutor] = useState(false);
  const [currentCircuit, setCurrentCircuit] = useState(null);

  const handleComponentDrop = useCallback((componentType, position) => {
    const newComponent = {
      id: `${componentType}-${Date.now()}`,
      type: componentType,
      position,
      inputs: componentType === 'NOT' ? 1 : 2,
      outputs: 1,
      state: null,
      inputStates: [],
    };
    
    setComponents(prev => [...prev, newComponent]);
    toast({
      title: "Component Added",
      description: `${componentType} gate placed on canvas`,
    });
  }, [toast]);

  const handleSimulation = () => {
    if (components.length === 0) {
      toast({
        title: "No Components",
        description: "Please add some components to simulate",
        variant: "destructive"
      });
      return;
    }

    setIsSimulating(!isSimulating);
    
    if (!isSimulating) {
      // Mock simulation logic - calculate outputs based on inputs
      const simulatedComponents = components.map(comp => {
        // Generate random inputs for demo
        const inputStates = Array(comp.inputs).fill().map(() => Math.random() > 0.5);
        let output = false;
        
        switch (comp.type) {
          case 'AND':
            output = inputStates.every(Boolean);
            break;
          case 'OR':
            output = inputStates.some(Boolean);
            break;
          case 'NOT':
            output = !inputStates[0];
            break;
          case 'NAND':
            output = !inputStates.every(Boolean);
            break;
          case 'NOR':
            output = !inputStates.some(Boolean);
            break;
          case 'XOR':
            output = inputStates.reduce((a, b) => a !== b, false);
            break;
          case 'XNOR':
            output = !inputStates.reduce((a, b) => a !== b, false);
            break;
          default:
            output = false;
        }
        
        return {
          ...comp,
          inputStates,
          state: output
        };
      });
      
      setComponents(simulatedComponents);
      setCurrentCircuit({
        components: simulatedComponents,
        type: 'custom',
        timestamp: new Date().toISOString()
      });
      
      toast({
        title: "Simulation Started",
        description: "Circuit is now running with live signals",
      });
    } else {
      toast({
        title: "Simulation Stopped",
        description: "Circuit simulation paused",
      });
    }
  };

  const handleReset = () => {
    setComponents([]);
    setConnections([]);
    setIsSimulating(false);
    setSelectedComponent(null);
    setCurrentCircuit(null);
    toast({
      title: "Canvas Reset",
      description: "All components cleared",
    });
  };

  const handleExportPDF = () => {
    toast({
      title: "Exporting PDF",
      description: "Generating academic report with circuit analysis...",
    });
    // Mock PDF generation
    setTimeout(() => {
      toast({
        title: "PDF Ready",
        description: "Circuit report downloaded successfully",
      });
    }, 2000);
  };

  const handleExportPNG = () => {
    toast({
      title: "Exporting Image",
      description: "Capturing circuit diagram...",
    });
    // Mock PNG export
    setTimeout(() => {
      toast({
        title: "Image Saved",
        description: "Circuit diagram exported as PNG",
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
                className="hover:bg-gray-100"
              >
                <Home className="w-4 h-4 mr-2" />
                Home
              </Button>
              <Separator orientation="vertical" className="h-6" />
              <h1 className="text-xl font-semibold text-gray-900">Circuit Simulator</h1>
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Phase 1: Logic Gates
              </Badge>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                onClick={handleSimulation}
                variant={isSimulating ? "destructive" : "default"}
                className={isSimulating ? 
                  "bg-red-600 hover:bg-red-700" : 
                  "bg-green-600 hover:bg-green-700"
                }
              >
                {isSimulating ? (
                  <>
                    <Square className="w-4 h-4 mr-2" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Simulate
                  </>
                )}
              </Button>
              
              <Button
                onClick={handleReset}
                variant="outline"
                className="hover:bg-gray-50"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              
              <div className="flex items-center space-x-1">
                <Button
                  onClick={handleExportPDF}
                  variant="outline"
                  size="sm"
                  className="hover:bg-gray-50"
                >
                  <FileText className="w-4 h-4 mr-1" />
                  PDF
                </Button>
                <Button
                  onClick={handleExportPNG}
                  variant="outline"
                  size="sm"
                  className="hover:bg-gray-50"
                >
                  <ImageIcon className="w-4 h-4 mr-1" />
                  PNG
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Sidebar - Component Palette */}
        <div className="w-80 border-r bg-white/50 backdrop-blur-sm overflow-y-auto">
          <ComponentPalette onComponentSelect={handleComponentDrop} />
        </div>

        {/* Center - Circuit Canvas */}
        <div className="flex-1 relative">
          <CircuitCanvas
            ref={canvasRef}
            components={components}
            connections={connections}
            isSimulating={isSimulating}
            onComponentDrop={handleComponentDrop}
            onComponentSelect={setSelectedComponent}
            selectedComponent={selectedComponent}
          />
          
          {/* Canvas Overlay Info */}
          {components.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Card className="max-w-md text-center shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center space-x-2">
                    <Lightbulb className="w-5 h-5 text-yellow-500" />
                    <span>Get Started</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    Drag logic gates from the left panel to start building your circuit
                  </p>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p>• Drag & drop components</p>
                    <p>• Connect gates by clicking pins</p>
                    <p>• Press Simulate to see results</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Right Sidebar - Tools */}
        <div className="w-96 border-l bg-white/50 backdrop-blur-sm overflow-y-auto">
          <div className="p-4 space-y-4">
            {/* Quick Actions */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Analysis Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={() => setShowTruthTable(!showTruthTable)}
                  variant="outline"
                  className="w-full justify-start"
                  disabled={components.length === 0}
                >
                  <Table className="w-4 h-4 mr-2" />
                  Truth Table
                </Button>
                <Button
                  onClick={() => setShowAITutor(!showAITutor)}
                  variant="outline"
                  className="w-full justify-start"
                >
                  <Brain className="w-4 h-4 mr-2" />
                  AI Tutor
                </Button>
              </CardContent>
            </Card>

            {/* Truth Table */}
            {showTruthTable && (
              <TruthTable 
                circuit={currentCircuit} 
                components={components}
                isVisible={showTruthTable}
                onClose={() => setShowTruthTable(false)}
              />
            )}

            {/* AI Tutor */}
            {showAITutor && (
              <AITutor 
                circuit={currentCircuit}
                components={components}
                isVisible={showAITutor}
                onClose={() => setShowAITutor(false)}
              />
            )}

            {/* Component Info */}
            {selectedComponent && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Component Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm"><strong>Type:</strong> {selectedComponent.type}</p>
                    <p className="text-sm"><strong>Inputs:</strong> {selectedComponent.inputs}</p>
                    <p className="text-sm"><strong>Outputs:</strong> {selectedComponent.outputs}</p>
                    {isSimulating && selectedComponent.state !== null && (
                      <>
                        <Separator className="my-2" />
                        <p className="text-sm">
                          <strong>Input States:</strong> {selectedComponent.inputStates?.map(s => s ? '1' : '0').join(', ')}
                        </p>
                        <p className="text-sm">
                          <strong>Output:</strong> 
                          <Badge className={`ml-2 ${selectedComponent.state ? 'bg-green-600' : 'bg-red-600'}`}>
                            {selectedComponent.state ? '1' : '0'}
                          </Badge>
                        </p>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircuitSimulator;