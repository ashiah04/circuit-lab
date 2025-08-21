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
  Lightbulb,
  Save,
  Cpu,
  Zap,
  ZoomIn,
  ZoomOut,
  Grid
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
  const [showGrid, setShowGrid] = useState(true);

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
        title: "⚡ Simulation Active",
        description: "Watch the glowing signals flow through your circuit",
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
      title: "Canvas Cleared",
      description: "Ready for your next circuit design",
    });
  };

  const handleExportPDF = () => {
    toast({
      title: "📄 Generating Lab Report",
      description: "Creating professional PDF with circuit analysis...",
    });
    // Mock PDF generation
    setTimeout(() => {
      toast({
        title: "✅ Report Ready",
        description: "Academic lab report downloaded successfully",
      });
    }, 2000);
  };

  const handleExportPNG = () => {
    toast({
      title: "📸 Capturing Circuit",
      description: "Saving high-quality circuit diagram...",
    });
    // Mock PNG export
    setTimeout(() => {
      toast({
        title: "✅ Image Saved",
        description: "Circuit diagram exported as PNG",
      });
    }, 1000);
  };

  const handleSaveProject = () => {
    toast({
      title: "💾 Project Saved",
      description: "Your circuit has been saved to your library",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-purple-900">
      {/* Floating Header */}
      <header className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
        <Card className="bg-gray-900/90 backdrop-blur-md border-gray-700/50 shadow-2xl shadow-purple-500/10">
          <CardContent className="px-6 py-3">
            <div className="flex items-center space-x-6">
              {/* Logo & Title */}
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/')}
                  className="hover:bg-gray-800/50 text-gray-300 hover:text-white"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Home
                </Button>
                <Separator orientation="vertical" className="h-6" />
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    CircuitLab Pro
                  </span>
                </div>
              </div>
              
              {/* Controls */}
              <div className="flex items-center space-x-2">
                <Button
                  onClick={handleSimulation}
                  variant={isSimulating ? "destructive" : "default"}
                  className={isSimulating ? 
                    "bg-red-600 hover:bg-red-700 shadow-lg shadow-red-500/25" : 
                    "bg-gradient-to-r from-lime-500 to-green-600 hover:from-lime-600 hover:to-green-700 shadow-lg shadow-lime-500/25"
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
                      Run
                    </>
                  )}
                </Button>
                
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Clear
                </Button>

                <Button
                  onClick={() => setShowGrid(!showGrid)}
                  variant="outline"
                  size="sm"
                  className={`border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white ${showGrid ? 'bg-gray-800/50' : ''}`}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                
                <Separator orientation="vertical" className="h-6" />
                
                <Button
                  onClick={handleSaveProject}
                  variant="outline"
                  size="sm"
                  className="border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white"
                >
                  <Save className="w-4 h-4 mr-1" />
                  Save
                </Button>
                
                <div className="flex items-center space-x-1">
                  <Button
                    onClick={handleExportPDF}
                    variant="outline"
                    size="sm"
                    className="border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white"
                  >
                    <FileText className="w-4 h-4 mr-1" />
                    Report
                  </Button>
                  <Button
                    onClick={handleExportPNG}
                    variant="outline"
                    size="sm"
                    className="border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white"
                  >
                    <ImageIcon className="w-4 h-4 mr-1" />
                    Image
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </header>

      {/* Main Workspace */}
      <div className="flex h-screen pt-20">
        {/* Floating Left Toolbox */}
        <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-40 w-80">
          <ComponentPalette onComponentSelect={handleComponentDrop} />
        </div>

        {/* Center Canvas */}
        <div className="flex-1 relative ml-84">
          <CircuitCanvas
            ref={canvasRef}
            components={components}
            connections={connections}
            isSimulating={isSimulating}
            onComponentDrop={handleComponentDrop}
            onComponentSelect={setSelectedComponent}
            selectedComponent={selectedComponent}
            showGrid={showGrid}
          />
          
          {/* Status Bar */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20">
            <Card className="bg-gray-900/90 backdrop-blur-md border-gray-700/50">
              <CardContent className="px-4 py-2">
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
                    <span className="text-gray-300">
                      Components: <span className="text-white font-medium">{components.length}</span>
                    </span>
                  </div>
                  {isSimulating && (
                    <>
                      <Separator orientation="vertical" className="h-4" />
                      <div className="flex items-center space-x-2">
                        <Zap className="w-4 h-4 text-lime-500" />
                        <span className="text-lime-400 font-medium">Simulation Active</span>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Canvas Overlay Info */}
          {components.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Card className="max-w-md text-center shadow-2xl bg-gray-900/90 backdrop-blur-md border-gray-700/50">
                <CardHeader>
                  <CardTitle className="flex items-center justify-center space-x-2 text-white">
                    <Lightbulb className="w-5 h-5 text-cyan-400" />
                    <span>Ready to Build</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">
                    Drag components from the left toolbox to start designing your circuit
                  </p>
                  <div className="text-sm text-gray-400 space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                      <span>Drag & drop components</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                      <span>Connect gates with glowing wires</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-lime-500 rounded-full"></div>
                      <span>Run simulation to see signals flow</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Floating Right Panel */}
        <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 w-96 space-y-4">
          {/* Analysis Tools */}
          <Card className="bg-gray-900/90 backdrop-blur-md border-gray-700/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-white">Analysis Tools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button
                onClick={() => setShowTruthTable(!showTruthTable)}
                variant="outline"
                className="w-full justify-start border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white"
                disabled={components.length === 0}
              >
                <Table className="w-4 h-4 mr-2" />
                Truth Table
              </Button>
              <Button
                onClick={() => setShowAITutor(!showAITutor)}
                variant="outline"
                className="w-full justify-start border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white"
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
            <Card className="bg-gray-900/90 backdrop-blur-md border-gray-700/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg text-white">Component Info</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Type:</span>
                    <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/30">
                      {selectedComponent.type}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Inputs:</span>
                    <span className="text-white font-medium">{selectedComponent.inputs}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Outputs:</span>
                    <span className="text-white font-medium">{selectedComponent.outputs}</span>
                  </div>
                  {isSimulating && selectedComponent.state !== null && (
                    <>
                      <Separator className="my-3" />
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-400">Input States:</span>
                          <div className="flex space-x-1">
                            {selectedComponent.inputStates?.map((state, i) => (
                              <div key={i} className={`w-6 h-6 rounded text-xs flex items-center justify-center font-bold ${
                                state ? 'bg-lime-600 text-white' : 'bg-red-600 text-white'
                              }`}>
                                {state ? '1' : '0'}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-400">Output:</span>
                          <div className={`w-8 h-8 rounded-lg text-sm flex items-center justify-center font-bold ${
                            selectedComponent.state ? 'bg-lime-600 text-white' : 'bg-red-600 text-white'
                          }`}>
                            {selectedComponent.state ? '1' : '0'}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default CircuitSimulator;