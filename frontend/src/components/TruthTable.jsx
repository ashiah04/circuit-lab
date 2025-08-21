import React, { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  X, 
  Table as TableIcon, 
  Download,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { mockLogicGates } from "./mock/mockData";

const TruthTable = ({ circuit, components, isVisible, onClose }) => {
  
  const truthTableData = useMemo(() => {
    if (!components || components.length === 0) {
      return null;
    }

    // For demonstration, generate truth table for the first logic gate found
    const logicGate = components.find(c => ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'].includes(c.type));
    
    if (!logicGate) {
      return null;
    }

    const gateData = mockLogicGates.find(g => g.type === logicGate.type);
    return gateData ? gateData.truthTable : null;
  }, [components]);

  const getInputLabels = (numInputs) => {
    return Array.from({ length: numInputs }, (_, i) => 
      String.fromCharCode(65 + i) // A, B, C, etc.
    );
  };

  if (!isVisible) return null;

  return (
    <Card className="bg-gray-900/90 backdrop-blur-md border-gray-700/50 shadow-2xl">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <TableIcon className="w-4 h-4 text-cyan-400" />
            <CardTitle className="text-lg text-white">Truth Table</CardTitle>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="hover:bg-gray-800/50 text-gray-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {truthTableData ? (
          <div className="space-y-4">
            {/* Circuit Info */}
            <div className="flex items-center justify-between">
              <Badge className="bg-cyan-600/20 text-cyan-300 border-cyan-500/30">
                {components.find(c => ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'].includes(c.type))?.type} Gate
              </Badge>
              <Button
                variant="outline"
                size="sm"
                className="text-xs border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white"
              >
                <Download className="w-3 h-3 mr-1" />
                Export
              </Button>
            </div>

            {/* Truth Table */}
            <div className="border border-gray-700 rounded-lg overflow-hidden bg-gray-800/50">
              <table className="w-full text-sm">
                <thead className="bg-gray-900/50">
                  <tr>
                    {getInputLabels(truthTableData[0].inputs.length).map((label, index) => (
                      <th key={index} className="px-3 py-2 text-left font-medium text-gray-300 border-r border-gray-700">
                        {label}
                      </th>
                    ))}
                    <th className="px-3 py-2 text-left font-medium text-gray-300">
                      Output
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {truthTableData.map((row, rowIndex) => (
                    <tr key={rowIndex} className={rowIndex % 2 === 0 ? 'bg-gray-800/30' : 'bg-gray-900/30'}>
                      {row.inputs.map((input, inputIndex) => (
                        <td key={inputIndex} className="px-3 py-2 border-r border-gray-700 text-center">
                          <Badge 
                            className={`w-6 h-6 p-0 text-xs font-bold ${input ? 'bg-lime-600 hover:bg-lime-600' : 'bg-red-600 hover:bg-red-600'}`}
                          >
                            {input}
                          </Badge>
                        </td>
                      ))}
                      <td className="px-3 py-2 text-center">
                        <Badge 
                          className={`w-6 h-6 p-0 text-xs font-bold ${row.output ? 'bg-lime-600 hover:bg-lime-600' : 'bg-red-600 hover:bg-red-600'}`}
                        >
                          {row.output}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Analysis */}
            <div className="bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border border-purple-500/30 rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-purple-200">
                  <p className="font-medium mb-1 text-white">Analysis</p>
                  <p>
                    {mockLogicGates.find(g => g.type === components.find(c => 
                      ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'].includes(c.type)
                    )?.type)?.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-gray-800/50 rounded p-2 border border-gray-700">
                <div className="font-medium text-gray-300">Total Combinations</div>
                <div className="text-lg font-bold text-white">{truthTableData.length}</div>
              </div>
              <div className="bg-gray-800/50 rounded p-2 border border-gray-700">
                <div className="font-medium text-gray-300">HIGH Outputs</div>
                <div className="text-lg font-bold text-lime-400">
                  {truthTableData.filter(row => row.output).length}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <AlertCircle className="w-8 h-8 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 mb-2">No Logic Gates Found</p>
            <p className="text-sm text-gray-500">Add some logic gates to generate truth table</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TruthTable;