import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  X, 
  Send, 
  User, 
  Phone, 
  Mail, 
  Calendar,
  Sparkles,
  ArrowRight,
  Minimize2,
  Maximize2,
  CheckCircle
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  quickReplies?: string[];
  isTyping?: boolean;
}

interface ChatSession {
  sessionId: string;
  userId: string;
  messages: Message[];
  userInfo?: {
    name?: string;
    email?: string;
    phone?: string;
    service?: string;
  };
  metadata: {
    ip?: string;
    userAgent?: string;
    startTime: Date;
    lastActivity: Date;
  };
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const [chatSession, setChatSession] = useState<ChatSession | null>(null);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadFormData, setLeadFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: ''
  });
  const [botEyesBlink, setBotEyesBlink] = useState(false);
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);
  const [conversationDepth, setConversationDepth] = useState(0);
  const [showGreetingBubble, setShowGreetingBubble] = useState(false);

  useEffect(() => {
    const chatOpened = sessionStorage.getItem('trendz_chat_opened');
    if (!isOpen && !chatOpened) {
      const timer = setTimeout(() => {
        setShowGreetingBubble(true);
      }, 5000); // 5 seconds
      return () => clearTimeout(timer);
    }
  }, [isOpen]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Comprehensive Q&A database
  const qaDatabase = {
    services: {
      keywords: ['service', 'what do you do', 'offerings', 'help with'],
      response: "We're a full-service digital marketing powerhouse! 🚀 Here's what we offer:",
      quickReplies: ["Digital Domination (SEO/PPC)", "Brand Makeover", "Social Surge", "Content Factory", "Dev Den", "Event Magic", "All Services"]
    },
    pricing: {
      keywords: ['price', 'cost', 'budget', 'expensive', 'cheap', 'rate', 'fee'],
      response: "Our pricing is tailored to your needs! 💰 We offer flexible packages starting from ₹25,000/month. Want a custom quote based on your requirements?",
      quickReplies: ["Get custom quote", "Package details", "Payment options", "Talk to sales"]
    },
    digitalDomination: {
      keywords: ['seo', 'ppc', 'google ads', 'search engine', 'digital domination', 'ranking'],
      response: "Digital Domination is our SEO & PPC powerhouse! 🎯 We help you dominate search results with:\n• Advanced SEO strategies\n• High-converting PPC campaigns\n• Google Ads management\n• Analytics & reporting\n\nReady to rule the digital space?",
      quickReplies: ["Book SEO consultation", "PPC campaign setup", "See case studies", "Get pricing"]
    },
    brandMakeover: {
      keywords: ['brand', 'logo', 'design', 'makeover', 'identity', 'visual'],
      response: "Brand Makeover is where magic happens! ✨ We transform your visual identity:\n• Logo design & brand identity\n• Color palettes & typography\n• Brand guidelines\n• Marketing materials\n\nReady for your brand's glow-up?",
      quickReplies: ["Start brand makeover", "See portfolio", "Design process", "Get quote"]
    },
    socialSurge: {
      keywords: ['social media', 'instagram', 'facebook', 'twitter', 'viral', 'social surge'],
      response: "Social Surge is all about going viral! 📱 We create content that stops the scroll:\n• Content strategy & creation\n• Community management\n• Influencer partnerships\n• Social media advertising\n\nReady to surge ahead?",
      quickReplies: ["Boost my socials", "Content strategy", "Platform management", "Influencer campaigns"]
    },
    contentFactory: {
      keywords: ['content', 'writing', 'blog', 'articles', 'copywriting'],
      response: "Content Factory creates content that converts! 📝 We produce:\n• Blog articles & web copy\n• Social media content\n• Email campaigns\n• Video scripts\n• PR content\n\nLet's tell your story!",
      quickReplies: ["Content strategy", "Blog writing", "Social content", "PR campaigns"]
    },
    devDen: {
      keywords: ['website', 'development', 'app', 'coding', 'dev den', 'mobile app'],
      response: "Dev Den builds digital experiences that wow! 💻 We create:\n• Modern websites & web apps\n• Mobile applications\n• E-commerce platforms\n• Custom software solutions\n\nReady to build something amazing?",
      quickReplies: ["Website development", "Mobile app", "E-commerce", "Custom software"]
    },
    eventMagic: {
      keywords: ['event', 'launch', 'conference', 'exhibition', 'event magic'],
      response: "Event Magic creates unforgettable experiences! 🎉 We handle:\n• Product launches\n• Corporate events\n• Brand activations\n• Virtual events\n• Conference management\n\nLet's create magic together!",
      quickReplies: ["Plan my event", "Virtual events", "Product launch", "Corporate events"]
    },
    timeline: {
      keywords: ['how long', 'timeline', 'duration', 'when', 'delivery'],
      response: "Great question! ⏰ Our timelines vary by service:\n• Brand Makeover: 2-4 weeks\n• Website Development: 4-8 weeks\n• SEO Results: 3-6 months\n• Social Media: Ongoing\n\nWant a detailed timeline for your project?",
      quickReplies: ["Project timeline", "Rush delivery", "Milestone planning", "Get started"]
    },
    team: {
      keywords: ['team', 'who are you', 'founder', 'raviteja', 'about'],
      response: "We're TrendZ Marketers! 👥 Founded by Raviteja Erram, we're a passionate team of:\n• Digital strategists\n• Creative designers\n• Content creators\n• Developers\n• Marketing experts\n\nWe're here to make your brand shine!",
      quickReplies: ["Meet the team", "Our story", "Founder's vision", "Company culture"]
    },
    location: {
      keywords: ['where', 'location', 'office', 'address', 'visit'],
      response: "We're based in Visakhapatnam, India! 📍 But we work with clients globally. We offer:\n• In-person meetings (Vizag)\n• Video consultations\n• Remote collaboration\n• On-site visits (for major projects)\n\nWhere are you located?",
      quickReplies: ["Schedule visit", "Video call", "Remote work", "Local clients"]
    },
    contact: {
      keywords: ['contact', 'phone', 'email', 'reach', 'call'],
      response: "Let's connect! 📞 Here are the best ways to reach us:\n• Phone: +91-8008804248\n• Email: info@trendzmarketers.com\n• WhatsApp: Available\n• Video calls: Scheduled\n\nHow would you prefer to connect?",
      quickReplies: ["Call now", "Send email", "WhatsApp", "Schedule video call"]
    },
    process: {
      keywords: ['process', 'how it works', 'steps', 'methodology'],
      response: "Our proven process ensures success! 🎯 Here's how we work:\n1. Discovery & Strategy\n2. Planning & Design\n3. Implementation\n4. Testing & Optimization\n5. Launch & Support\n\nWant to see how this applies to your project?",
      quickReplies: ["Detailed process", "Discovery call", "Project planning", "Get started"]
    },
    results: {
      keywords: ['results', 'success', 'case studies', 'portfolio', 'examples'],
      response: "Our results speak for themselves! 📈 Recent wins:\n• 300% traffic increase for tech startup\n• 150% lead generation boost for healthcare\n• 2M+ social media reach for lifestyle brand\n• 95% client retention rate\n\nWant to see detailed case studies?",
      quickReplies: ["View case studies", "Client testimonials", "Success metrics", "Portfolio"]
    },
    support: {
      keywords: ['support', 'help', 'assistance', 'maintenance', 'ongoing'],
      response: "We've got your back! 🛟 Our support includes:\n• 24/7 technical support\n• Monthly strategy reviews\n• Performance monitoring\n• Ongoing optimization\n• Training & guidance\n\nNeed immediate assistance?",
      quickReplies: ["Get support", "Emergency help", "Training", "Maintenance plans"]
    }
  };

  function generateSessionId() {
    return 'session_' + Math.random().toString(36).substr(2, 9) + Date.now();
  }

  function generateUserId() {
    return 'user_' + Math.random().toString(36).substr(2, 9);
  }

  function generateMessageId() {
    return 'msg_' + Math.random().toString(36).substr(2, 9);
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const addBotMessage = useCallback((content: string, quickReplies?: string[]) => {
    const message: Message = {
      id: generateMessageId(),
      type: 'bot',
      content,
      timestamp: new Date(),
      quickReplies
    };
    
    setMessages(prev => [...prev, message]);
    setShowQuickReplies(!!quickReplies);
  }, []);

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }
    
    inactivityTimerRef.current = setTimeout(() => {
      if (isOpen && !isMinimized) {
        setIsMinimized(true);
      }
    }, 15000); // 15 seconds
  }, [isOpen, isMinimized]);

  const addUserMessage = useCallback((content: string) => {
    const message: Message = {
      id: generateMessageId(),
      type: 'user',
      content,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, message]);
    setShowQuickReplies(false);
    setConversationDepth(prev => prev + 1);
    resetInactivityTimer();
  }, [resetInactivityTimer]);

  // Initialize chat session
  useEffect(() => {
    if (isOpen && !chatSession) {
      const session: ChatSession = {
        sessionId: generateSessionId(),
        userId: generateUserId(),
        messages: [],
        metadata: {
          ip: 'hidden',
          userAgent: navigator.userAgent,
          startTime: new Date(),
          lastActivity: new Date()
        }
      };
      setChatSession(session);
      
      // Send initial greeting
      setTimeout(() => {
        addBotMessage(
          "Hi! 👋 I'm TrendZ Bot, your digital marketing assistant. I'm here to help you glow up your brand! What can I help you with today?",
          [
            "Our services",
            "Get pricing",
            "See portfolio",
            "Talk to human"
          ]
        );
      }, 1000);
    }
  }, [isOpen, chatSession, addBotMessage]);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Bot eyes blinking animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBotEyesBlink(true);
      setTimeout(() => setBotEyesBlink(false), 150);
    }, 3000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Inactivity timer - minimize chat after 15 seconds of inactivity
  useEffect(() => {
    if (isOpen && !isMinimized) {
      resetInactivityTimer();
    }
    
    return () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [isOpen, isMinimized, messages, inputValue, resetInactivityTimer]);

  // Click outside to minimize (not close)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (chatContainerRef.current && !chatContainerRef.current.contains(event.target as Node)) {
        if (isOpen && !isMinimized) {
          setIsMinimized(true);
        }
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, isMinimized]);

  // Track user activity
  useEffect(() => {
    if (chatSession) {
      // Mock analytics tracking - in real app, send to backend
      console.log('Chat Activity:', {
        sessionId: chatSession.sessionId,
        messageCount: messages.length,
        duration: Date.now() - chatSession.metadata.startTime.getTime(),
        lastMessage: messages[messages.length - 1]?.content
      });
    }
  }, [messages, chatSession]);

  // Fixed: Remove stopImmediatePropagation calls
  const handleSendMessage = (e?: React.FormEvent | React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    if (!inputValue.trim()) return;
    
    addUserMessage(inputValue);
    const userInput = inputValue.toLowerCase();
    setInputValue('');
    
    // Show typing indicator
    setIsTyping(true);
    
    setTimeout(() => {
      setIsTyping(false);
      handleBotResponse(userInput);
    }, 1500);
  };

  const handleQuickReply = (reply: string) => {
    addUserMessage(reply);
    setShowQuickReplies(false);
    
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      handleBotResponse(reply.toLowerCase());
    }, 1000);
  };

  const findBestMatch = (userInput: string) => {
    let bestMatch = null;
    let maxMatches = 0;

    for (const [, qa] of Object.entries(qaDatabase)) {
      const matches = qa.keywords.filter(keyword => 
        userInput.includes(keyword.toLowerCase())
      ).length;
      
      if (matches > maxMatches) {
        maxMatches = matches;
        bestMatch = qa;
      }
    }

    return bestMatch;
  };

  const handleBotResponse = (userInput: string) => {
    // Check if conversation is getting serious (multiple exchanges)
    if (conversationDepth >= 3 && !showLeadForm && !chatSession?.userInfo) {
      setShowLeadForm(true);
      addBotMessage(
        "I can see you're really interested in our services! 🎯 Let me connect you with our team for a personalized consultation. Just fill out this quick form:"
      );
      return;
    }

    // Find best matching response
    const bestMatch = findBestMatch(userInput);
    
    if (bestMatch) {
      addBotMessage(bestMatch.response, bestMatch.quickReplies);
    } else if (userInput.includes('human') || userInput.includes('talk') || userInput.includes('speak')) {
      // Direct WhatsApp redirect for human contact
      const whatsappMessage = `Hi! I was chatting with TrendZ Bot and would like to speak with a human about your services.`;
      const encodedMessage = encodeURIComponent(whatsappMessage);
      window.open(`https://wa.me/918008804248?text=${encodedMessage}`, '_blank');
      
      addBotMessage(
        "Perfect! I've opened WhatsApp for you to connect directly with our team. They're available to chat and will respond quickly! 📞",
        [
          "Continue chatting here",
          "Learn about services",
          "Get pricing info"
        ]
      );
    } else if (userInput.includes('hello') || userInput.includes('hi') || userInput.includes('hey')) {
      addBotMessage(
        "Hey there! 👋 Great to meet you! I'm here to help you discover how TrendZ Marketers can transform your brand. What's on your mind?",
        [
          "Tell me about services",
          "I need help with marketing",
          "Show me pricing",
          "Book a consultation"
        ]
      );
    } else if (userInput.includes('thank') || userInput.includes('thanks')) {
      addBotMessage(
        "You're absolutely welcome! 😊 I'm here whenever you need help. Is there anything else you'd like to know about our services?",
        [
          "More questions",
          "Get started",
          "Talk to team",
          "See portfolio"
        ]
      );
    } else if (userInput.includes('bye') || userInput.includes('goodbye')) {
      addBotMessage(
        "Thanks for chatting with me! 👋 Remember, your brand's glow-up is just a message away. Feel free to reach out anytime!",
        [
          "Get contact info",
          "Schedule follow-up",
          "Save conversation"
        ]
      );
    } else {
      // Default intelligent response
      addBotMessage(
        "I'm here to help you with anything related to digital marketing and brand growth! 🚀 Let me know what specific area interests you most:",
        [
          "Digital Marketing (SEO/PPC)",
          "Brand Design & Identity",
          "Social Media Marketing",
          "Website Development",
          "Content Creation",
          "Talk to human"
        ]
      );
    }
  };

  // Fixed: Remove stopImmediatePropagation calls
  const handleLeadFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Create WhatsApp message from chatbot conversation
    const conversationSummary = messages.slice(-5).map(msg => 
      `${msg.type === 'user' ? 'User' : 'Bot'}: ${msg.content}`
    ).join('\n');
    
    const whatsappMessage = `New submission from TrendZ Chatbot:
Name: ${leadFormData.name}
Email: ${leadFormData.email}
Phone: ${leadFormData.phone || 'Not provided'}
Service Interest: ${leadFormData.service || 'Not specified'}

Recent Conversation:
${conversationSummary}`;
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Open WhatsApp
    window.open(`https://wa.me/918008804248?text=${encodedMessage}`, '_blank');
    
    // Update chat session with lead data
    if (chatSession) {
      const updatedSession = {
        ...chatSession,
        userInfo: leadFormData
      };
      setChatSession(updatedSession);
    }
    
    setShowLeadForm(false);
    addBotMessage(
      `Thanks ${leadFormData.name}! 🎉 I've opened WhatsApp for you to connect directly with our team. They'll respond within 24 hours. Feel free to continue chatting with me!`,
      [
        "Learn more about services",
        "See our portfolio",
        "Get immediate help",
        "Follow up questions"
      ]
    );
    
    setLeadFormData({ name: '', email: '', phone: '', service: '' });
  };

  // Fixed: Remove stopImmediatePropagation calls
  const handleChatOpen = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsOpen(true);
    setIsMinimized(false);
    setShowGreetingBubble(false);
    sessionStorage.setItem('trendz_chat_opened', 'true');
    resetInactivityTimer();
  };

  const handleChatClose = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsOpen(false);
    setIsMinimized(false);
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }
  };

  const handleMinimizeToggle = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsMinimized(!isMinimized);
  };

  // Fixed: Remove stopImmediatePropagation calls
  const handleButtonClick = (action: () => void) => (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    action();
  };

  const BotAvatar = () => (
    <motion.div 
      className="w-8 h-8 bg-gradient-to-br from-[#A3FF00] to-[#7ACC00] rounded-full flex items-center justify-center relative overflow-hidden"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <img
        src="/trendz logo svg.svg"
        alt="TrendZ Logo"
        className="w-5 h-5"
      />
      {/* Blinking eyes effect */}
      <motion.div
        className="absolute inset-0 bg-black rounded-full"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: botEyesBlink ? 1 : 0 }}
        transition={{ duration: 0.1 }}
      />
    </motion.div>
  );

  const TypingIndicator = () => (
    <motion.div
      className="flex items-center space-x-1 p-3 bg-gray-800/50 rounded-2xl max-w-20"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
    >
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 bg-[#A3FF00] rounded-full"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.2
          }}
        />
      ))}
    </motion.div>
  );

  return (
    <>
      {/* Chat Icon & Greeting Bubble */}
      <AnimatePresence>
        {!isOpen && (
          <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
            <AnimatePresence>
              {showGreetingBubble && (
                <motion.div
                  className="mb-3 bg-gray-900 border border-gray-800 text-white p-3 rounded-2xl shadow-xl max-w-xs relative text-xs flex items-start gap-2 pointer-events-auto"
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="pr-4 leading-relaxed font-medium">
                    Hey! 👋 Need help growing your brand? Let's chat! 🎯
                  </p>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowGreetingBubble(false);
                      sessionStorage.setItem('trendz_chat_opened', 'true');
                    }}
                    className="absolute top-2 right-2 text-gray-500 hover:text-white transition-colors"
                    aria-label="Close greeting bubble"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={handleChatOpen}
              className="w-14 h-14 bg-gradient-to-br from-[#A3FF00] to-[#7ACC00] rounded-full shadow-lg shadow-[#A3FF00]/25 flex items-center justify-center group chatbot-container pointer-events-auto"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              type="button"
              aria-label="Open chat assistance"
              aria-expanded="false"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <MessageCircle className="w-7 h-7 text-black" />
              </motion.div>
              
              {/* Pulse effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-[#A3FF00]/30"
                animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              {/* Notification dot */}
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <span className="text-white text-xs font-bold">!</span>
              </motion.div>
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={chatContainerRef}
            className={`fixed z-50 chatbot-container ${
              isMinimized 
                ? 'bottom-6 right-6 w-72 h-14' 
                : 'bottom-6 right-6 w-80 h-[500px] md:w-96 md:h-[550px]'
            }`}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="bg-gray-900/95 backdrop-blur-xl border border-gray-700/50 rounded-2xl shadow-2xl shadow-[#A3FF00]/10 overflow-hidden h-full flex flex-col">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#A3FF00]/20 to-[#7ACC00]/20 border-b border-gray-700/50 p-3 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <BotAvatar />
                  <div>
                    <h3 className="text-white font-bold text-sm">TrendZ Bot</h3>
                    <p className="text-[#A3FF00] text-xs">Your Brand's Glow-Up Assistant</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <motion.button
                    onClick={handleMinimizeToggle}
                    className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-800/50"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    aria-label={isMinimized ? "Maximize chat" : "Minimize chat"}
                  >
                    {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                  </motion.button>
                  
                  <motion.button
                    onClick={handleChatClose}
                    className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-gray-800/50"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    aria-label="Close chat"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              {!isMinimized && (
                <>
                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-3 space-y-3 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
                    <AnimatePresence>
                      {messages.map((message) => (
                        <motion.div
                          key={message.id}
                          className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                        >
                          <div className={`flex items-end space-x-2 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                            {message.type === 'bot' && <BotAvatar />}
                            {message.type === 'user' && (
                              <div className="w-7 h-7 bg-gray-700 rounded-full flex items-center justify-center">
                                <User className="w-4 h-4 text-gray-300" />
                              </div>
                            )}
                            
                            <div className={`p-3 rounded-2xl ${
                              message.type === 'user' 
                                ? 'bg-[#A3FF00] text-black' 
                                : 'bg-gray-800/50 text-white'
                            }`}>
                              <p className="text-sm whitespace-pre-line">{message.content}</p>
                              <p className={`text-xs mt-1 ${
                                message.type === 'user' ? 'text-black/60' : 'text-gray-400'
                              }`}>
                                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    
                    {/* Typing Indicator */}
                    <AnimatePresence>
                      {isTyping && (
                        <motion.div className="flex justify-start">
                          <div className="flex items-end space-x-2">
                            <BotAvatar />
                            <TypingIndicator />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    {/* Quick Replies */}
                    <AnimatePresence>
                      {showQuickReplies && messages.length > 0 && messages[messages.length - 1]?.quickReplies && (
                        <motion.div
                          className="flex flex-wrap gap-2"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                        >
                          {messages[messages.length - 1].quickReplies?.map((reply, index) => (
                            <motion.button
                              key={index}
                              onClick={handleButtonClick(() => handleQuickReply(reply))}
                              className="px-3 py-2 bg-[#A3FF00]/10 border border-[#A3FF00]/30 text-[#A3FF00] rounded-full text-xs hover:bg-[#A3FF00]/20 transition-colors flex items-center gap-1"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.1 }}
                              type="button"
                            >
                              {reply}
                              <ArrowRight className="w-3 h-3" />
                            </motion.button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    {/* Lead Form */}
                    <AnimatePresence>
                      {showLeadForm && (
                        <motion.div
                          className="bg-gray-800/50 rounded-xl p-4 border border-[#A3FF00]/30"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                        >
                          <form onSubmit={handleLeadFormSubmit} className="space-y-3">
                            <h4 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-[#A3FF00]" />
                              Let's Connect! 🚀
                            </h4>
                            
                            <input
                              type="text"
                              placeholder="Your Name"
                              value={leadFormData.name}
                              onChange={(e) => setLeadFormData({...leadFormData, name: e.target.value})}
                              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm placeholder-gray-400 focus:border-[#A3FF00] focus:outline-none"
                              required
                            />
                            
                            <input
                              type="email"
                              placeholder="Email Address"
                              value={leadFormData.email}
                              onChange={(e) => setLeadFormData({...leadFormData, email: e.target.value})}
                              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm placeholder-gray-400 focus:border-[#A3FF00] focus:outline-none"
                              required
                            />
                            
                            <input
                              type="tel"
                              placeholder="Phone Number"
                              value={leadFormData.phone}
                              onChange={(e) => setLeadFormData({...leadFormData, phone: e.target.value})}
                              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm placeholder-gray-400 focus:border-[#A3FF00] focus:outline-none"
                            />
                            
                            <select
                              value={leadFormData.service}
                              onChange={(e) => setLeadFormData({...leadFormData, service: e.target.value})}
                              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:border-[#A3FF00] focus:outline-none"
                            >
                              <option value="">Select Service Interest</option>
                              <option value="digital-domination">Digital Domination (SEO/PPC)</option>
                              <option value="brand-makeover">Brand Makeover</option>
                              <option value="social-surge">Social Surge</option>
                              <option value="content-factory">Content Factory</option>
                              <option value="dev-den">Dev Den</option>
                              <option value="event-magic">Event Magic</option>
                              <option value="all-services">All Services</option>
                            </select>
                            
                            <div className="flex gap-2">
                              <motion.button
                                type="submit"
                                disabled={isSubmittingLead}
                                className="flex-1 px-4 py-2 bg-[#A3FF00] text-black font-semibold rounded-lg text-sm hover:bg-[#7ACC00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                whileHover={{ scale: isSubmittingLead ? 1 : 1.02 }}
                                whileTap={{ scale: isSubmittingLead ? 1 : 0.98 }}
                              >
                                {isSubmittingLead ? 'Submitting...' : 'Submit'}
                              </motion.button>
                              <motion.button
                                type="button"
                                onClick={handleButtonClick(() => setShowLeadForm(false))}
                                className="px-4 py-2 border border-gray-600 text-gray-400 rounded-lg text-sm hover:bg-gray-700 transition-colors"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                              >
                                Cancel
                              </motion.button>
                            </div>
                          </form>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input */}
                  <div className="border-t border-gray-700/50 p-3">
                    <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                      <div className="flex-1 relative">
                        <input
                          ref={inputRef}
                          type="text"
                          value={inputValue}
                          onChange={(e) => {
                            setInputValue(e.target.value);
                            resetInactivityTimer();
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              e.stopPropagation();
                              handleSendMessage();
                            }
                          }}
                          placeholder="Type your message..."
                          className="w-full px-3 py-2 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:border-[#A3FF00] focus:outline-none pr-10 text-sm"
                          aria-label="Type your chat message"
                        />
                        
                        {/* Emoji button */}
                        <motion.button
                          type="button"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#A3FF00] transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          aria-label="Add visual effects"
                        >
                          <Sparkles className="w-4 h-4" />
                        </motion.button>
                      </div>
                      
                      <motion.button
                        type="button"
                        onClick={handleButtonClick(() => handleSendMessage())}
                        disabled={!inputValue.trim()}
                        className="p-2 bg-[#A3FF00] text-black rounded-xl hover:bg-[#7ACC00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        whileHover={{ scale: inputValue.trim() ? 1.05 : 1 }}
                        whileTap={{ scale: inputValue.trim() ? 0.95 : 1 }}
                        aria-label="Send message"
                      >
                        <Send className="w-4 h-4" />
                      </motion.button>
                    </form>
                    
                    {/* Quick Actions */}
                    <div className="flex items-center justify-center space-x-4 mt-2">
                      <motion.button
                        onClick={handleButtonClick(() => handleQuickReply('Talk to human'))}
                        className="flex items-center gap-1 px-2 py-1 text-xs text-gray-400 hover:text-[#A3FF00] transition-colors"
                        whileHover={{ scale: 1.05 }}
                        type="button"
                      >
                        <Phone className="w-3 h-3" />
                        WhatsApp Us
                      </motion.button>
                      
                      <motion.button
                        onClick={handleButtonClick(() => {
                          const whatsappMessage = `Hi! I'd like to book a service with TrendZ Marketers.`;
                          const encodedMessage = encodeURIComponent(whatsappMessage);
                          window.open(`https://wa.me/918008804248?text=${encodedMessage}`, '_blank');
                        })}
                        className="flex items-center gap-1 px-2 py-1 text-xs text-gray-400 hover:text-[#A3FF00] transition-colors"
                        whileHover={{ scale: 1.05 }}
                        type="button"
                      >
                        <Calendar className="w-3 h-3" />
                        Book Now
                      </motion.button>
                      
                      <motion.button
                        onClick={handleButtonClick(() => {
                          const whatsappMessage = `Hi! I'd like to get a quote for TrendZ Marketers services.`;
                          const encodedMessage = encodeURIComponent(whatsappMessage);
                          window.open(`https://wa.me/918008804248?text=${encodedMessage}`, '_blank');
                        })}
                        className="flex items-center gap-1 px-2 py-1 text-xs text-gray-400 hover:text-[#A3FF00] transition-colors"
                        whileHover={{ scale: 1.05 }}
                        type="button"
                      >
                        <Mail className="w-3 h-3" />
                        Get Quote
                      </motion.button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;