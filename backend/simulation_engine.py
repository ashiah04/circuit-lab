import json
from typing import Dict, Any, List, Tuple
from datetime import datetime

class CircuitSimulationEngine:
    """Digital circuit simulation engine for logic gates and basic circuits"""
    
    def __init__(self):
        self.gate_functions = {
            'AND': self._and_gate,
            'OR': self._or_gate, 
            'NOT': self._not_gate,
            'NAND': self._nand_gate,
            'NOR': self._nor_gate,
            'XOR': self._xor_gate,
            'XNOR': self._xnor_gate
        }
    
    def simulate(self, circuit_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Simulate circuit and return results with truth table
        
        Args:
            circuit_data: Dictionary containing components, connections, inputs
        
        Returns:
            Dictionary with simulation results, truth table, errors
        """
        try:
            components = circuit_data.get('components', [])
            connections = circuit_data.get('connections', [])
            inputs = circuit_data.get('inputs', {})
            
            if not components:
                return {
                    "status": "error",
                    "error": "No components found in circuit",
                    "results": {},
                    "truthTable": [],
                    "warnings": []
                }
            
            # Validate circuit structure
            validation_result = self._validate_circuit(components, connections)
            if not validation_result['valid']:
                return {
                    "status": "error", 
                    "error": validation_result['error'],
                    "results": {},
                    "truthTable": [],
                    "warnings": validation_result.get('warnings', [])
                }
            
            # Generate truth table for all possible input combinations
            truth_table = self._generate_truth_table(components, connections, inputs)
            
            # Simulate current input state
            current_results = self._simulate_current_state(components, connections, inputs)
            
            # Check for warnings (floating inputs, etc.)
            warnings = self._check_circuit_warnings(components, connections, inputs)
            
            return {
                "status": "success",
                "results": current_results,
                "truthTable": truth_table,
                "warnings": warnings,
                "timing": {
                    "propagationDelay": len(components) * 2,  # Mock timing
                    "criticalPath": self._find_critical_path(components, connections)
                }
            }
            
        except Exception as e:
            return {
                "status": "error",
                "error": f"Simulation error: {str(e)}",
                "results": {},
                "truthTable": [],
                "warnings": []
            }
    
    def _validate_circuit(self, components: List[Dict], connections: List[Dict]) -> Dict[str, Any]:
        """Validate circuit structure and connections"""
        errors = []
        warnings = []
        
        # Check if components have valid types
        for comp in components:
            comp_type = comp.get('type', '').upper()
            if comp_type not in self.gate_functions and comp_type not in ['INPUT', 'OUTPUT']:
                errors.append(f"Unknown component type: {comp_type}")
        
        # Basic validation passed
        if errors:
            return {"valid": False, "error": "; ".join(errors), "warnings": warnings}
        
        return {"valid": True, "warnings": warnings}
    
    def _simulate_current_state(self, components: List[Dict], connections: List[Dict], inputs: Dict[str, Any]) -> Dict[str, Any]:
        """Simulate circuit with current input values"""
        results = {}
        
        for component in components:
            comp_id = component.get('id')
            comp_type = component.get('type', '').upper()
            
            if comp_type in self.gate_functions:
                # Generate random inputs for demo (in real implementation, would trace connections)
                num_inputs = component.get('inputs', 2)
                if comp_type == 'NOT':
                    num_inputs = 1
                
                # Mock input generation (replace with actual connection tracing)
                input_values = []
                for i in range(num_inputs):
                    # Use actual inputs if available, otherwise generate random
                    input_key = list(inputs.keys())[i] if i < len(inputs) else f"input_{i}"
                    if input_key in inputs:
                        input_values.append(inputs[input_key].get('value', 0) if isinstance(inputs[input_key], dict) else inputs[input_key])
                    else:
                        input_values.append(0)  # Default to 0 for unconnected inputs
                
                # Calculate output
                output = self.gate_functions[comp_type](input_values)
                
                results[comp_id] = {
                    "output": output,
                    "inputStates": input_values,
                    "state": output
                }
        
        return results
    
    def _generate_truth_table(self, components: List[Dict], connections: List[Dict], inputs: Dict[str, Any]) -> List[Dict]:
        """Generate complete truth table for the circuit"""
        # Find logic gates (excluding INPUT/OUTPUT)
        logic_gates = [comp for comp in components if comp.get('type', '').upper() in self.gate_functions]
        
        if not logic_gates:
            return []
        
        # For now, generate truth table for first logic gate found
        primary_gate = logic_gates[0]
        gate_type = primary_gate.get('type', '').upper()
        num_inputs = primary_gate.get('inputs', 2)
        
        if gate_type == 'NOT':
            num_inputs = 1
        
        truth_table = []
        
        # Generate all possible input combinations
        for i in range(2 ** num_inputs):
            input_combo = {}
            input_values = []
            
            for j in range(num_inputs):
                bit_value = (i >> j) & 1
                input_letter = chr(65 + j)  # A, B, C, etc.
                input_combo[input_letter] = bit_value
                input_values.append(bit_value)
            
            # Calculate output for this combination
            output = self.gate_functions[gate_type](input_values)
            
            truth_table.append({
                "inputs": input_combo,
                "outputs": {"Y": output}
            })
        
        return truth_table
    
    def _check_circuit_warnings(self, components: List[Dict], connections: List[Dict], inputs: Dict[str, Any]) -> List[str]:
        """Check for common circuit issues and return warnings"""
        warnings = []
        
        # Check for components without inputs
        for comp in components:
            comp_type = comp.get('type', '').upper()
            if comp_type in self.gate_functions:
                # In a real implementation, would check actual connections
                # For now, check if we have enough inputs defined
                expected_inputs = comp.get('inputs', 2)
                if comp_type == 'NOT':
                    expected_inputs = 1
                
                if len(inputs) < expected_inputs:
                    warnings.append(f"Component {comp.get('id')} may have floating inputs")
        
        return warnings
    
    def _find_critical_path(self, components: List[Dict], connections: List[Dict]) -> List[str]:
        """Find critical timing path through circuit"""
        # Mock critical path for demo
        if components:
            return [comp.get('id', 'unknown') for comp in components[:3]]  # First 3 components
        return []
    
    # Gate Logic Functions
    def _and_gate(self, inputs: List[int]) -> int:
        """AND gate: output HIGH only when all inputs are HIGH"""
        return 1 if all(inputs) else 0
    
    def _or_gate(self, inputs: List[int]) -> int:
        """OR gate: output HIGH when any input is HIGH"""  
        return 1 if any(inputs) else 0
    
    def _not_gate(self, inputs: List[int]) -> int:
        """NOT gate: output is inverse of input"""
        return 1 if not inputs[0] else 0
    
    def _nand_gate(self, inputs: List[int]) -> int:
        """NAND gate: output LOW only when all inputs are HIGH"""
        return 1 if not all(inputs) else 0
    
    def _nor_gate(self, inputs: List[int]) -> int:
        """NOR gate: output HIGH only when all inputs are LOW"""
        return 1 if not any(inputs) else 0
    
    def _xor_gate(self, inputs: List[int]) -> int:
        """XOR gate: output HIGH when inputs are different"""
        return 1 if inputs.count(1) % 2 == 1 else 0
    
    def _xnor_gate(self, inputs: List[int]) -> int:
        """XNOR gate: output HIGH when inputs are the same"""
        return 1 if inputs.count(1) % 2 == 0 else 0

# Global simulation engine instance
simulation_engine = CircuitSimulationEngine()

def simulate_circuit(circuit_data: Dict[str, Any]) -> Dict[str, Any]:
    """Convenience function to simulate circuit"""
    return simulation_engine.simulate(circuit_data)