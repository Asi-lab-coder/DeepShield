import React, { useState } from 'react';
import { Send, Bot, User, Scale, FileText, Phone, MessageCircle, Briefcase } from 'lucide-react';

const LegalChat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      message: "Hello! I'm DeepShield's legal AI assistant. I can help you understand your rights regarding deepfake abuse and guide you through legal options. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [currentMessage, setCurrentMessage] = useState('');

  const quickQuestions = [
    "What are my legal rights if someone created a deepfake of me?",
    "How do I report deepfake harassment to authorities?",
    "Can I sue someone for creating deepfakes of me?",
    "What evidence do I need for a deepfake case?",
    "How do I get deepfake content removed from platforms?",
    "What are the penalties for creating deepfakes?"
  ];

  const legalResources = [
    {
      title: 'Deepfake Laws by State',
      description: 'Comprehensive guide to deepfake legislation across different states',
      icon: <Scale className="h-6 w-6" />,
      color: 'purple'
    },
    {
      title: 'Evidence Collection Guide',
      description: 'How to properly document and preserve deepfake evidence',
      icon: <FileText className="h-6 w-6" />,
      color: 'pink'
    },
    {
      title: 'Platform Reporting Tools',
      description: 'Direct links and guides for reporting on major platforms',
      icon: <MessageCircle className="h-6 w-6" />,
      color: 'red'
    },
    {
      title: 'Legal Aid Directory',
      description: 'Find qualified attorneys specializing in deepfake cases',
      icon: <Briefcase className="h-6 w-6" />,
      color: 'violet'
    }
  ];

  const sendMessage = () => {
    if (!currentMessage.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      sender: 'user',
      message: currentMessage,
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setCurrentMessage('');

    // Simulate AI response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        sender: 'bot',
        message: generateBotResponse(currentMessage),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const generateBotResponse = (userMessage) => {
    const responses = {
      'rights': "You have several legal rights when targeted by deepfakes: 1) Right to privacy protection, 2) Right to have content removed, 3) Right to pursue legal action for damages, 4) Right to criminal prosecution in many jurisdictions. The specific remedies depend on your location and the nature of the abuse.",
      'report': "To report deepfake harassment: 1) Document everything (screenshots, URLs, dates), 2) Report to the platform hosting the content, 3) File a police report if applicable, 4) Contact the FBI's IC3 for federal crimes, 5) Consult with a lawyer specializing in cyber crimes or privacy law.",
      'sue': "Yes, you may be able to sue for deepfake creation depending on your jurisdiction. Common legal theories include: invasion of privacy, defamation, intentional infliction of emotional distress, copyright infringement, and violations of specific deepfake laws. Consult with a qualified attorney to evaluate your specific case.",
      'evidence': "For a strong deepfake case, collect: 1) Original content if available, 2) Screenshots/recordings of the fake content, 3) URLs and metadata, 4) Communication from perpetrators, 5) Evidence of harm (financial, emotional, reputational), 6) Technical analysis reports like those from DeepShield.",
      'remove': "To get deepfake content removed: 1) Use platform reporting tools, 2) Send legal takedown notices, 3) File DMCA requests where applicable, 4) Seek court orders for removal, 5) Work with specialized legal services. Most major platforms have specific policies against non-consensual deepfakes.",
      'penalties': "Penalties for creating deepfakes vary by jurisdiction but can include: Criminal charges (up to 10 years in some states), civil liability for damages, restraining orders, and federal charges for interstate crimes. Many states have enacted specific deepfake laws with severe penalties."
    };

    const lowerMessage = userMessage.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    return "I understand you're dealing with a difficult situation. Could you provide more details about your specific concern? I can help with questions about legal rights, reporting procedures, evidence collection, or connecting you with appropriate legal resources.";
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Legal AI Assistant
          </h1>
          <p className="text-xl text-gray-600">
            Get instant answers to your legal questions about deepfakes and digital abuse
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Chat Header */}
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white">
                <div className="flex items-center">
                  <div className="bg-white/20 p-3 rounded-full mr-4">
                    <Bot className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Legal AI Assistant</h3>
                    <p className="text-blue-100">Specialized in deepfake and cyber abuse law</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="h-96 overflow-y-auto p-6 space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      <div className="flex items-center mb-2">
                        {msg.sender === 'bot' ? <Bot className="h-4 w-4 mr-2" /> : <User className="h-4 w-4 mr-2" />}
                        <span className="text-sm opacity-75">
                          {msg.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="leading-relaxed">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="border-t border-gray-200 p-6">
                <div className="flex gap-4">
                  <input
                    type="text"
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Ask about your legal rights and options..."
                    className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <button
                    onClick={sendMessage}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl hover:scale-105 transition-transform"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>

                {/* Quick Questions */}
                <div className="mt-4">
                  <p className="text-sm text-gray-500 mb-3">Quick questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {quickQuestions.slice(0, 3).map((question, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentMessage(question)}
                        className="text-sm px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Legal Resources */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Legal Resources</h3>
              <div className="space-y-4">
                {legalResources.map((resource, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                    <div className="flex items-center mb-2">
                      <div className={`p-2 rounded-lg bg-${resource.color}-100 text-${resource.color}-600 mr-3`}>
                        {resource.icon}
                      </div>
                      <h4 className="font-semibold text-gray-800">{resource.title}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{resource.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-r from-red-600 to-rose-600 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Need Human Legal Help?</h3>
              <p className="text-red-100 mb-4">
                Connect with qualified attorneys who specialize in deepfake and cyber abuse cases.
              </p>
              <button className="w-full py-3 bg-white/20 rounded-xl hover:bg-white/30 transition-colors">
                Find Attorney
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalChat;