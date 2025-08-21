// Mock data for circuit simulation platform

export const mockLogicGates = [
  {
    type: 'AND',
    name: 'AND Gate',
    symbol: '&',
    inputs: 2,
    outputs: 1,
    description: 'Output is HIGH only when all inputs are HIGH',
    truthTable: [
      { inputs: [0, 0], output: 0 },
      { inputs: [0, 1], output: 0 },
      { inputs: [1, 0], output: 0 },
      { inputs: [1, 1], output: 1 }
    ]
  },
  {
    type: 'OR',
    name: 'OR Gate',
    symbol: '≥1',
    inputs: 2,
    outputs: 1,
    description: 'Output is HIGH when any input is HIGH',
    truthTable: [
      { inputs: [0, 0], output: 0 },
      { inputs: [0, 1], output: 1 },
      { inputs: [1, 0], output: 1 },
      { inputs: [1, 1], output: 1 }
    ]
  },
  {
    type: 'NOT',
    name: 'NOT Gate',
    symbol: '1',
    inputs: 1,
    outputs: 1,
    description: 'Output is the inverse of input',
    truthTable: [
      { inputs: [0], output: 1 },
      { inputs: [1], output: 0 }
    ]
  },
  {
    type: 'NAND',
    name: 'NAND Gate',
    symbol: '&',
    inputs: 2,
    outputs: 1,
    description: 'Output is LOW only when all inputs are HIGH',
    truthTable: [
      { inputs: [0, 0], output: 1 },
      { inputs: [0, 1], output: 1 },
      { inputs: [1, 0], output: 1 },
      { inputs: [1, 1], output: 0 }
    ]
  },
  {
    type: 'NOR',
    name: 'NOR Gate',
    symbol: '≥1',
    inputs: 2,
    outputs: 1,
    description: 'Output is HIGH only when all inputs are LOW',
    truthTable: [
      { inputs: [0, 0], output: 1 },
      { inputs: [0, 1], output: 0 },
      { inputs: [1, 0], output: 0 },
      { inputs: [1, 1], output: 0 }
    ]
  },
  {
    type: 'XOR',
    name: 'XOR Gate',
    symbol: '=1',
    inputs: 2,
    outputs: 1,
    description: 'Output is HIGH when inputs are different',
    truthTable: [
      { inputs: [0, 0], output: 0 },
      { inputs: [0, 1], output: 1 },
      { inputs: [1, 0], output: 1 },
      { inputs: [1, 1], output: 0 }
    ]
  },
  {
    type: 'XNOR',
    name: 'XNOR Gate',
    symbol: '=1',
    inputs: 2,
    outputs: 1,
    description: 'Output is HIGH when inputs are the same',
    truthTable: [
      { inputs: [0, 0], output: 1 },
      { inputs: [0, 1], output: 0 },
      { inputs: [1, 0], output: 0 },
      { inputs: [1, 1], output: 1 }
    ]
  }
];

export const mockCircuits = [
  {
    id: 'basic-and',
    name: 'Basic AND Gate',
    type: 'educational',
    description: 'Simple AND gate demonstration',
    components: [
      {
        id: 'and-1',
        type: 'AND',
        position: { x: 200, y: 150 },
        inputs: 2,
        outputs: 1
      }
    ],
    expectedLearning: [
      'Understanding AND gate behavior',
      'Binary logic concepts',
      'Truth table analysis'
    ]
  },
  {
    id: 'full-adder',
    name: 'Full Adder Circuit',
    type: 'advanced',
    description: 'Complete 1-bit full adder using basic gates',
    components: [
      { id: 'xor-1', type: 'XOR', position: { x: 100, y: 100 } },
      { id: 'xor-2', type: 'XOR', position: { x: 200, y: 100 } },
      { id: 'and-1', type: 'AND', position: { x: 100, y: 200 } },
      { id: 'and-2', type: 'AND', position: { x: 200, y: 200 } },
      { id: 'or-1', type: 'OR', position: { x: 300, y: 150 } }
    ],
    expectedLearning: [
      'Combinational circuit design',
      'Binary addition concepts',
      'Multi-gate circuit analysis'
    ]
  }
];

export const mockAIResponses = [
  {
    type: 'explanation',
    content: 'This AND gate will output HIGH (1) only when both inputs A and B are HIGH (1). In digital logic, AND gates are fundamental building blocks used in processors and memory circuits.'
  },
  {
    type: 'step-by-step',
    content: [
      'Step 1: Connect input A to the first input pin',
      'Step 2: Connect input B to the second input pin', 
      'Step 3: Observe the output changes as you toggle inputs',
      'Step 4: Verify against the truth table'
    ]
  },
  {
    type: 'quiz',
    questions: [
      {
        question: 'What will be the output when both inputs of an AND gate are HIGH?',
        options: ['LOW', 'HIGH', 'Undefined', 'Oscillating'],
        correct: 1,
        explanation: 'AND gate outputs HIGH only when all inputs are HIGH'
      },
      {
        question: 'How many rows will the truth table of a 2-input AND gate have?',
        options: ['2', '3', '4', '8'],
        correct: 2,
        explanation: '2^n rows where n is number of inputs, so 2^2 = 4 rows'
      }
    ]
  }
];

export const mockExperiments = [
  {
    id: 'exp-1',
    title: 'Basic Logic Gates',
    phase: 'Phase 1',
    difficulty: 'Beginner',
    duration: '30 mins',
    objectives: [
      'Understand basic logic operations',
      'Build and test individual gates',
      'Generate truth tables',
      'Analyze gate behaviors'
    ],
    components: ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'],
    status: 'available'
  },
  {
    id: 'exp-2',
    title: 'Combinational Circuits',
    phase: 'Phase 2',
    difficulty: 'Intermediate',
    duration: '45 mins',
    objectives: [
      'Design multi-gate circuits',
      'Implement Boolean expressions',
      'Optimize circuit designs',
      'Understand propagation delays'
    ],
    components: ['Multiplexer', 'Demultiplexer', 'Encoder', 'Decoder'],
    status: 'coming-soon'
  }
];

export const mockTutorMessages = [
  {
    id: 1,
    type: 'welcome',
    message: 'Welcome to CircuitLab! I\'m your AI tutor. I can help explain circuits, generate quizzes, and provide step-by-step guidance. What would you like to learn about?',
    timestamp: new Date().toISOString()
  },
  {
    id: 2,
    type: 'suggestion',
    message: 'I notice you\'ve added an AND gate. Would you like me to explain how it works or help you build a complete circuit?',
    timestamp: new Date().toISOString()
  }
];

export const mockExportData = {
  pdf: {
    template: 'academic-report',
    sections: ['circuit-diagram', 'truth-table', 'analysis', 'observations', 'viva-questions'],
    format: 'A4',
    quality: 'high'
  },
  png: {
    resolution: '1920x1080',
    background: 'white',
    quality: 'high',
    includeLabels: true
  }
};