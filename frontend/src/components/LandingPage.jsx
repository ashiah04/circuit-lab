import React from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { useNavigate } from "react-router-dom";
import { 
  Zap, 
  BookOpen, 
  Brain, 
  Download, 
  CheckCircle, 
  Play,
  Cpu,
  FlashIcon as Logic,
  Settings
} from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-time Simulation",
      description: "Watch your circuits come alive with instant visual feedback and signal flow"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI-Powered Tutor",
      description: "Get step-by-step explanations and personalized learning guidance"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Academic Experiments",
      description: "Complete DCF lab experiments aligned with university syllabus"
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: "Export Reports",
      description: "Generate professional PDF reports and circuit diagrams"
    }
  ];

  const experiments = [
    { name: "Logic Gates", status: "available", phase: "Phase 1" },
    { name: "Truth Tables", status: "available", phase: "Phase 1" },
    { name: "Multiplexers", status: "coming-soon", phase: "Phase 2" },
    { name: "Flip-Flops", status: "coming-soon", phase: "Phase 3" },
    { name: "Counters", status: "coming-soon", phase: "Phase 3" },
    { name: "Sequential Circuits", status: "coming-soon", phase: "Phase 4" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="container mx-auto px-6 py-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">CircuitLab</span>
          </div>
          <Button 
            onClick={() => navigate('/simulator')}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-200"
          >
            <Play className="w-4 h-4 mr-2" />
            Start Simulator
          </Button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 text-center">
        <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200">
          Free Forever • No Premium Restrictions
        </Badge>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Master Digital Circuits with
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent block mt-2">
            AI-Powered Learning
          </span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          Complete digital circuit simulation platform for CS, EE, and ECE students. 
          Build, simulate, and understand DCF Lab experiments with intelligent tutoring.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            onClick={() => navigate('/simulator')}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-lg px-8 py-3 transition-all duration-200 hover:scale-105"
          >
            <Play className="w-5 h-5 mr-2" />
            Launch Simulator
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-lg px-8 py-3 border-2 hover:bg-gray-50 transition-all duration-200"
          >
            <BookOpen className="w-5 h-5 mr-2" />
            View Experiments
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Everything You Need to Excel
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:scale-105 border-0 shadow-md">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-blue-600">{feature.icon}</div>
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Experiments Roadmap */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Complete DCF Lab Coverage
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Progressive learning path from basic logic gates to complex sequential circuits
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {experiments.map((exp, index) => (
            <Card key={index} className={`transition-all duration-300 hover:scale-105 ${
              exp.status === 'available' ? 'border-green-200 bg-green-50' : 'border-gray-200'
            }`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{exp.name}</CardTitle>
                  {exp.status === 'available' ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <Settings className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <Badge 
                  variant={exp.status === 'available' ? 'default' : 'secondary'}
                  className="w-fit"
                >
                  {exp.phase}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  {exp.status === 'available' ? 'Ready to simulate' : 'Coming soon'}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Master Digital Circuits?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of students learning digital circuits with our free, comprehensive platform
          </p>
          <Button 
            size="lg"
            onClick={() => navigate('/simulator')}
            className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3 transition-all duration-200 hover:scale-105"
          >
            <Play className="w-5 h-5 mr-2" />
            Start Learning Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="container mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-md flex items-center justify-center">
              <Cpu className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold">CircuitLab</span>
          </div>
          <p className="text-sm">
            Free digital circuit simulation for everyone. Built for students, by students.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;