import React from 'react';
import { Sparkles, Mail, Clock, Award, MessageSquare } from 'lucide-react';

const AboutSection = () => {
  const quickFacts = [
    { icon: Clock, label: "Experience", value: "1+ yrs" },
    { icon: Award, label: "Projects", value: "5+" },
    { icon: Award, label: "Awards", value: "3" },
    { icon: MessageSquare, label: "Responses", value: "~24h", highlight: true }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Story Tag */}
            <div className="inline-flex items-center space-x-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Story</span>
            </div>
            
            {/* Title */}
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
              About Me
            </h2>
            
            {/* Description */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Hello! I'm Dicky Awan Saputra, a tech enthusiast with a deep passion for the intersection of Artificial Intelligence, Robotics, and Humanoid Robots. I am fascinated by the challenge of enabling machines to perceive, learn, and interact with the world autonomously.
              I am currently taking a deep dive into the fundamentals of machine learning, with a specific focus on Computer Vision and Reinforcement Learning through personal projects. I believe these skills are crucial for developing the next generation of intelligent and interactive robotics.
              </p>
              
              {/* Technical Skills */}
              <div className="mb-8">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Technical Skills</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-medium text-gray-800 mb-2">Programming Languages:</h5>
                    <p className="text-gray-600">Python, C++</p>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-800 mb-2">AI & Machine Learning:</h5>
                    <p className="text-gray-600">TensorFlow, PyTorch, OpenCV, Pandas, Jupyter Notebook</p>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-800 mb-2">Hardware & Electronics:</h5>
                    <p className="text-gray-600">Arduino, PCB Design (KiCad), Sensor Integration</p>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-800 mb-2">Software & Fabrication:</h5>
                    <p className="text-gray-600">Git, Android Studio, 3D Printing (Bambu Studio)</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Seeking Opportunities:</h4>
                  <p className="text-gray-600">I am actively seeking a remote internship at an innovative company where I can contribute to real-world projects and learn from experts in the AI and Robotics industry.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Based in:</h4>
                  <p className="text-gray-600">Yogyakarta • Available worldwide</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-12">
            {/* Quick Facts */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Quick Facts</h3>
              <div className="grid grid-cols-2 gap-8">
                {quickFacts.map((fact, index) => (
                  <div key={index} className="text-center p-8 bg-gray-50 rounded-lg">
                    <fact.icon className="w-8 h-8 text-gray-600 mx-auto mb-4" />
                    <p className="text-sm text-gray-600 font-medium mb-2">{fact.label}</p>
                    <p className={`text-xl font-bold ${fact.highlight ? 'text-green-600' : 'text-gray-900'}`}>
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Contact */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Contact</h3>
              <div className="flex items-center space-x-4 text-gray-600">
                <Mail className="w-6 h-6" />
                <span className="text-lg">dickyawansaputra2003@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;