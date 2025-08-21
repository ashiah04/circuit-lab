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
  Settings,
  FileText,
  Folder,
  Plus,
  Clock,
  Users,
  Award,
  TrendingUp
} from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      icon: <Plus className="w-8 h-8" />,
      title: "Start New Experiment",
      description: "Begin with a fresh circuit workspace",
      action: () => navigate('/simulator'),
      gradient: "from-purple-600 to-indigo-600",
      glow: "shadow-purple-500/25"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Experiment Library", 
      description: "Browse pre-loaded DCF lab experiments",
      action: () => navigate('/experiments'),
      gradient: "from-cyan-500 to-blue-600",
      glow: "shadow-cyan-500/25"
    },
    {
      icon: <Folder className="w-8 h-8" />,
      title: "Open Saved Circuit",
      description: "Continue working on previous projects",
      action: () => navigate('/projects'),
      gradient: "from-lime-500 to-green-600", 
      glow: "shadow-lime-500/25"
    }
  ];

  const recentExperiments = [
    { name: "AND Gate Verification", status: "completed", time: "2 hours ago", icon: "✅" },
    { name: "4-bit Counter Design", status: "in-progress", time: "Yesterday", icon: "⏱" },
    { name: "Multiplexer Circuit", status: "draft", time: "3 days ago", icon: "📝" }
  ];

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-time Simulation",
      description: "Watch signals flow through glowing components with live feedback"
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Auto Report Generation",
      description: "Export professional lab reports with truth tables & analysis"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI Learning Assistant", 
      description: "Get step-by-step explanations and personalized guidance"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Academic Excellence",
      description: "Complete DCF syllabus coverage with university-aligned experiments"
    }
  ];

  const stats = [
    { number: "25+", label: "Lab Experiments", icon: <BookOpen className="w-5 h-5" /> },
    { number: "1000+", label: "Students", icon: <Users className="w-5 h-5" /> },
    { number: "99%", label: "Success Rate", icon: <TrendingUp className="w-5 h-5" /> },
    { number: "Free", label: "Forever", icon: <Award className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="container mx-auto px-6 py-8">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/25">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  CircuitLab Pro
                </span>
                <div className="text-xs text-gray-400">Digital Circuit Mastery Platform</div>
              </div>
            </div>
            <Button 
              onClick={() => navigate('/simulator')}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105"
            >
              <Play className="w-4 h-4 mr-2" />
              Launch Simulator
            </Button>
          </nav>
        </header>

        {/* Hero Dashboard */}
        <section className="container mx-auto px-6 py-12">
          <div className="text-center mb-12">
            <Badge className="mb-6 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 text-purple-300 border-purple-500/30 shadow-lg">
              <Zap className="w-3 h-3 mr-1" />
              Next-Gen Circuit Simulation
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Master Digital Circuits
              <span className="block bg-gradient-to-r from-purple-400 via-cyan-400 to-lime-400 bg-clip-text text-transparent mt-2">
                Build • Simulate • Excel
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Professional circuit simulation with AI tutoring, auto-report generation, 
              and complete DCF lab coverage. Zero restrictions, maximum learning.
            </p>
          </div>

          {/* Quick Start Dashboard */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {quickActions.map((action, index) => (
              <Card 
                key={index} 
                onClick={action.action}
                className={`cursor-pointer hover:scale-105 transition-all duration-300 bg-gray-800/50 border-gray-700/50 backdrop-blur-sm hover:bg-gray-800/70 shadow-2xl ${action.glow} hover:shadow-2xl group`}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${action.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">{action.icon}</div>
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-colors">
                    {action.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-400 leading-relaxed">
                    {action.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-gray-800/30 border-gray-700/50 backdrop-blur-sm text-center hover:bg-gray-800/50 transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center mb-2 text-purple-400">
                    {stat.icon}
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Recent Experiments */}
        <section className="container mx-auto px-6 py-12">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Recent Experiments
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {recentExperiments.map((exp, index) => (
              <Card key={index} className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm hover:bg-gray-800/70 transition-all duration-300 hover:scale-105">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="text-2xl">{exp.icon}</div>
                    <Badge variant={exp.status === 'completed' ? 'default' : 'secondary'} className={
                      exp.status === 'completed' ? 'bg-lime-600/20 text-lime-400 border-lime-500/30' : 
                      exp.status === 'in-progress' ? 'bg-cyan-600/20 text-cyan-400 border-cyan-500/30' :
                      'bg-gray-600/20 text-gray-400 border-gray-500/30'
                    }>
                      {exp.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-white text-lg">{exp.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center text-sm text-gray-400">
                    <Clock className="w-4 h-4 mr-2" />
                    {exp.time}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Why Choose CircuitLab Pro?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="hover:scale-105 transition-all duration-300 bg-gray-800/30 border-gray-700/50 backdrop-blur-sm hover:bg-gray-800/50 group">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-purple-400 group-hover:text-cyan-400 transition-colors">{feature.icon}</div>
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-purple-900/50 to-cyan-900/50 backdrop-blur-sm py-16 mx-6 rounded-3xl mb-16">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Master Digital Circuits?
            </h2>
            <p className="text-purple-200 text-lg mb-8 max-w-2xl mx-auto">
              Join the next generation of digital circuit learning with our AI-powered platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg"
                onClick={() => navigate('/simulator')}
                className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-lg px-8 py-4 transition-all duration-300 shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:scale-105"
              >
                <Play className="w-5 h-5 mr-2" />
                Start Building Circuits
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 border-2 border-purple-400/50 text-purple-300 hover:bg-purple-600/20 hover:border-purple-400 transition-all duration-300"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                Browse Experiments
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900/80 backdrop-blur-sm py-8">
          <div className="container mx-auto px-6 text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <Cpu className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent text-lg">
                CircuitLab Pro
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Professional digital circuit simulation for the next generation of engineers.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;