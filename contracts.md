# CircuitLab Pro - Backend Integration Contracts

## API Contracts & Implementation Plan

### 1. Core API Endpoints

#### Experiment Management
```
GET /api/experiments
- Returns: List of preloaded DCF lab experiments
- Response: { experiments: [{ id, title, description, difficulty, components, objectives }] }

GET /api/experiment/:id  
- Returns: Complete experiment details with default circuit
- Response: { experiment: {...}, defaultCircuit: {...} }

POST /api/experiments/:id/start
- Creates a new session for experiment
- Response: { sessionId, circuit }
```

#### Circuit Simulation Engine
```
POST /api/simulate
- Input: { circuit: {...}, inputs: {...} }
- Returns: { results: {...}, truthTable: [...], status: "success/error" }
- Handles: Logic gate simulation, truth table generation, error detection

POST /api/validate
- Input: { circuit: {...} }
- Returns: { valid: boolean, errors: [...], warnings: [...] }
```

#### Save/Load System  
```
POST /api/circuits/save
- Input: { title, circuit, notes, experimentId? }
- Returns: { circuitId, saved: true }

GET /api/circuits/load/:id
- Returns: { circuit: {...}, metadata: {...} }

GET /api/circuits/user
- Returns: { circuits: [{ id, title, lastModified, thumbnail }] }
```

#### Export Services
```
POST /api/export/pdf
- Input: { circuit, truthTable, notes, experimentDetails }  
- Returns: { pdfUrl, downloadToken }
- Generates: Academic lab report (Aim, Theory, Circuit, Truth Table, Observations)

POST /api/export/png
- Input: { circuit, settings: { resolution, labels } }
- Returns: { imageUrl, downloadToken }
```

#### AI Tutor Integration (Emergent LLM)
```
POST /api/ai/explain
- Input: { circuit, question?, context? }
- Returns: { explanation, suggestions, relatedConcepts }

POST /api/ai/quiz
- Input: { circuit, difficulty? }
- Returns: { question, options, correctAnswer, explanation }

POST /api/ai/chat
- Input: { message, circuitContext?, conversationId? }
- Returns: { response, conversationId, suggestions }
```

### 2. Data Structures

#### Circuit JSON Format
```json
{
  "components": [
    {
      "id": "gate-1",
      "type": "AND",
      "position": { "x": 200, "y": 100 },
      "inputs": 2,
      "outputs": 1,
      "inputConnections": ["input-a", "input-b"],
      "outputConnection": "output-y"
    }
  ],
  "connections": [
    {
      "id": "conn-1", 
      "from": { "componentId": "input-1", "pin": "output" },
      "to": { "componentId": "gate-1", "pin": "input-0" }
    }
  ],
  "inputs": {
    "input-a": { "value": 1, "label": "A" },
    "input-b": { "value": 0, "label": "B" }  
  },
  "metadata": {
    "title": "Basic AND Gate",
    "created": "2025-01-20T10:00:00Z",
    "experimentId": "exp-001"
  }
}
```

#### Simulation Response
```json
{
  "status": "success",
  "results": {
    "gate-1": { "output": 0 },
    "output-y": { "value": 0, "state": "LOW" }
  },
  "truthTable": [
    { "inputs": { "A": 0, "B": 0 }, "outputs": { "Y": 0 } },
    { "inputs": { "A": 0, "B": 1 }, "outputs": { "Y": 0 } },
    { "inputs": { "A": 1, "B": 0 }, "outputs": { "Y": 0 } },
    { "inputs": { "A": 1, "B": 1 }, "outputs": { "Y": 1 } }
  ],
  "timing": { "propagationDelay": 2, "criticalPath": ["input-a", "gate-1", "output-y"] },
  "errors": [],
  "warnings": ["Floating input detected on gate-2"]
}
```

#### Experiment Template
```json
{
  "id": "exp-001",
  "title": "Verification of AND Gate",
  "phase": 1,
  "difficulty": "beginner", 
  "duration": "30 mins",
  "objectives": [
    "Understand AND gate truth table",
    "Verify gate behavior with all input combinations",
    "Generate academic lab report"
  ],
  "theory": "The AND gate performs logical multiplication...",
  "defaultCircuit": { /* circuit JSON */ },
  "expectedResults": { /* truth table */ },
  "vivaQuestions": [
    "What happens when both inputs are HIGH?",
    "Why is AND gate called a multiplicative gate?"
  ]
}
```

### 3. Mock Data to Replace

#### Frontend Mock Files to Replace:
- `/src/components/mock/mockData.js` → Real API calls
- Simulation logic in `CircuitCanvas.jsx` → Backend simulation engine
- Truth table generation → Server-side calculation  
- AI responses → Emergent LLM integration
- Export buttons → Real PDF/PNG generation

#### Mock Functions to Implement:
```javascript
// Replace mock functions:
handleSimulation() → API call to /api/simulate
generateTruthTable() → Receive from simulation response  
generateAIResponse() → API call to /api/ai/chat
handleExportPDF() → API call to /api/export/pdf
handleExportPNG() → API call to /api/export/png
```

### 4. Frontend Integration Points

#### State Management Changes:
- Remove mock data imports
- Add API service layer (`/src/services/api.js`)
- Implement loading states for async operations
- Add error handling for API failures
- Cache simulation results for performance

#### Component Updates:
- `CircuitSimulator.jsx`: Replace mock simulation with API calls
- `TruthTable.jsx`: Receive data from backend  
- `AITutor.jsx`: Integrate Emergent LLM API
- `ComponentPalette.jsx`: Add drag state management

### 5. Database Schema

#### Tables:
```sql
-- Experiments (preloaded)
experiments: id, title, description, phase, difficulty, objectives, theory, default_circuit, created_at

-- User Circuits  
user_circuits: id, user_id, title, circuit_json, notes, experiment_id, created_at, updated_at

-- Simulation Sessions
simulation_sessions: id, circuit_id, results_json, created_at

-- Export History
exports: id, circuit_id, type(pdf/png), file_path, created_at
```

### 6. Backend Implementation Priority

1. **Phase 1**: Simulation engine + basic CRUD
2. **Phase 2**: Emergent LLM integration for AI tutor  
3. **Phase 3**: PDF/PNG export generation
4. **Phase 4**: Advanced features (timing analysis, optimization)

### 7. Error Handling Strategy

#### Simulation Errors:
- Floating inputs → "Connect all input pins"
- Cyclic circuits → "Remove feedback loops"  
- Invalid connections → "Invalid pin connection"

#### User-Friendly Messages:
- Technical errors converted to educational explanations
- Suggestions for fixing common mistakes
- Links to relevant theory/help sections

---

## Implementation Notes

- All API endpoints prefixed with `/api` for Kubernetes ingress
- Use Emergent LLM key for AI functionality  
- Maintain backward compatibility during migration
- Implement proper validation and sanitization
- Add comprehensive error logging and monitoring