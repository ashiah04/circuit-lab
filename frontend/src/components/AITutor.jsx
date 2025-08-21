import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { 
  X, 
  Brain, 
  Send,
  MessageSquare,
  Lightbulb,
  HelpCircle,
  Zap,
  BookOpen,
  User,
  Bot
} from "lucide-react";
import { mockAIResponses, mockTutorMessages } from "./mock/mockData";

const AITutor = ({ circuit, components, isVisible, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeMode, setActiveMode] = useState("chat"); // chat, explain, quiz
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isVisible && messages.length === 0) {
      // Initialize with welcome message
      setMessages([{
        id: 1,
        type: 'ai',
        content: "👋 Hi! I'm your AI tutor for digital circuits. I can help explain how gates work, generate practice questions, or guide you through experiments. What would you like to learn?",
        timestamp: new Date().toISOString()
      }]);
    }
  }, [isVisible, messages.length]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputText,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputText, components);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput, currentComponents) => {
    const input = userInput.toLowerCase();
    let response = "";

    // Mock AI logic based on user input and current circuit
    if (input.includes('and gate') || input.includes('and')) {
      response = "An AND gate outputs HIGH (1) only when ALL inputs are HIGH. Think of it like a series circuit - all switches must be ON for current to flow. In your circuit, you can see this behavior in the truth table where only the 1,1 → 1 case outputs HIGH.";
    } else if (input.includes('or gate') || input.includes('or')) {
      response = "An OR gate outputs HIGH (1) when ANY input is HIGH. It's like a parallel circuit - any switch being ON allows current to flow. Notice how in the truth table, three out of four combinations give a HIGH output.";
    } else if (input.includes('not gate') || input.includes('not')) {
      response = "A NOT gate is an inverter - it flips the input. HIGH becomes LOW, LOW becomes HIGH. It's the simplest gate but essential for creating other gates like NAND and NOR.";
    } else if (input.includes('truth table') || input.includes('table')) {
      response = "Truth tables show all possible input combinations and their outputs. For n inputs, you'll have 2^n rows. They're essential for understanding and verifying gate behavior. Would you like me to generate one for your current circuit?";
    } else if (input.includes('quiz') || input.includes('question')) {
      return generateQuizResponse();
    } else if (input.includes('explain') || input.includes('how')) {
      response = generateExplanation(currentComponents);
    } else {
      response = "I can help explain digital circuits, generate practice questions, or guide you through experiments. Try asking me about specific gates, truth tables, or request a quiz!";
    }

    return {
      id: Date.now(),
      type: 'ai',
      content: response,
      timestamp: new Date().toISOString()
    };
  };

  const generateExplanation = (currentComponents) => {
    if (!currentComponents || currentComponents.length === 0) {
      return "Start by adding some logic gates from the component palette. I can then explain how they work and help you build circuits!";
    }

    const gateTypes = [...new Set(currentComponents.map(c => c.type))];
    return `I see you have ${gateTypes.join(', ')} gate(s) in your circuit. Each gate performs a specific logical operation. Would you like me to explain how any particular gate works, or shall I walk you through the entire circuit behavior?`;
  };

  const generateQuizResponse = () => {
    const questions = [
      "What will be the output of an AND gate when inputs are A=1, B=0?",
      "How many input combinations does a 2-input gate have?", 
      "Which gate is called a universal gate?",
      "What's the Boolean expression for a NAND gate?"
    ];
    
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    
    return {
      id: Date.now(),
      type: 'ai',
      content: `📝 **Quiz Question:** ${randomQuestion}\n\nTake your time to think about it, then type your answer!`,
      timestamp: new Date().toISOString()
    };
  };

  const handleQuickAction = (action) => {
    let message = "";
    switch (action) {
      case 'explain':
        message = "Can you explain how the gates in my current circuit work?";
        break;
      case 'quiz':
        message = "Generate a quiz question for me";
        break;
      case 'help':
        message = "I need help understanding digital logic";
        break;
      default:
        message = "Hello";
    }
    setInputText(message);
  };

  if (!isVisible) return null;

  return (
    <Card className="h-[500px] flex flex-col bg-gray-900/90 backdrop-blur-md border-gray-700/50 shadow-2xl">
      <CardHeader className="pb-3 border-b border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="w-4 h-4 text-purple-400" />
            <CardTitle className="text-lg text-white">AI Tutor</CardTitle>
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
        <div className="flex space-x-2">
          <Badge className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-300 border-purple-500/30 text-xs">
            <Zap className="w-3 h-3 mr-1" />
            AI Powered
          </Badge>
          <Badge variant="outline" className="text-xs border-gray-600 text-gray-400">
            Step-by-step Learning
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        {/* Quick Actions */}
        <div className="p-3 border-b border-gray-700 bg-gray-800/30">
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction('explain')}
              className="text-xs border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white"
            >
              <BookOpen className="w-3 h-3 mr-1" />
              Explain
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction('quiz')}
              className="text-xs border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white"
            >
              <HelpCircle className="w-3 h-3 mr-1" />
              Quiz Me
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleQuickAction('help')}
              className="text-xs border-gray-600 hover:bg-gray-800/50 text-gray-300 hover:text-white"
            >
              <Lightbulb className="w-3 h-3 mr-1" />
              Help
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] flex space-x-2 ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                  message.type === 'user' 
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25' 
                    : 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/25'
                }`}>
                  {message.type === 'user' ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                </div>
                <div
                  className={`px-3 py-2 rounded-lg text-sm max-w-xs ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/25'
                      : 'bg-gray-800 text-gray-100 border border-gray-700'
                  }`}
                >
                  {message.content}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <div className="bg-gray-800 border border-gray-700 px-3 py-2 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t border-gray-700 p-3 bg-gray-800/50">
          <div className="flex space-x-2">
            <Textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask me about digital circuits..."
              className="flex-1 min-h-[40px] max-h-[80px] resize-none text-sm bg-gray-800 border-gray-600 text-white placeholder-gray-400 focus:border-purple-500"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-lg shadow-purple-500/25"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AITutor;