import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquare, X, Send, Bot, User, Scale, FileText, HelpCircle, ArrowRight } from 'lucide-react';
import propertiesData from '../data/properties.json';

export default function AiHelper() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Welcome to Eko Haven! I'm Eko, your Lagos property guide. Ask me anything, or choose a topic below to get started.",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [comparePropA, setComparePropA] = useState('');
  const [comparePropB, setComparePropB] = useState('');
  const [showComparePanel, setShowComparePanel] = useState(false);
  
  const messagesEndRef = useRef(null);
  const location = useLocation();

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Reset chatbot comparisons when closing
  useEffect(() => {
    if (!isOpen) {
      setShowComparePanel(false);
      setComparePropA('');
      setComparePropB('');
    }
  }, [isOpen]);

  // Identify if user is on a specific property detail page
  const currentPropertyId = location.pathname.startsWith('/listings/')
    ? location.pathname.split('/listings/')[1]
    : null;

  const currentProperty = currentPropertyId
    ? propertiesData.find((p) => p.id === currentPropertyId)
    : null;

  const addBotMessage = (text) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender: 'bot',
          text,
          timestamp: new Date(),
        },
      ]);
    }, 1200);
  };

  const handleSend = (textToSend = inputText) => {
    if (!textToSend.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Determine bot response
    const query = textToSend.toLowerCase();

    // Check predefined templates
    if (query.includes('duplex') && query.includes('bungalow') || query.includes('difference between')) {
      sendDuplexVsBungalow();
    } else if (query.includes('compare') || query.includes('choice') || query.includes('pick between')) {
      triggerComparisonIntro();
    } else if (query.includes('summarize') || query.includes('summary')) {
      // Find which listing is being mentioned, or summarize current
      const matchedProp = propertiesData.find((p) => query.includes(p.title.toLowerCase()) || query.includes(p.id.toLowerCase()) || query.includes(p.location.split(',')[0].toLowerCase()));
      if (matchedProp) {
        summarizeProperty(matchedProp);
      } else if (currentProperty) {
        summarizeProperty(currentProperty);
      } else {
        addBotMessage("Which property would you like me to summarize? You can type the name (e.g., 'Banana Island') or click the 'Summarize Property' option in our quick action list.");
      }
    } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
      addBotMessage("Hello there! 😊 I'm here to assist you. You can ask me to summarize listing details, compare properties, explain property structures, or answer inquiries about Lagos listings. What can I do for you?");
    } else if (query.includes('visit') || query.includes('schedule') || query.includes('appointment')) {
      addBotMessage("To schedule a visit to any of our listings, navigate to the specific property details page and use the 'Schedule a Visit' form on the sidebar/bottom sheet. The agent will get in touch with you immediately!");
    } else if (query.includes('lekki') || query.includes('ikoyi') || query.includes('ikeja') || query.includes('surulere') || query.includes('ajah') || query.includes('victoria island')) {
      // Find properties in that location
      const locName = ['lekki', 'ikoyi', 'ikeja', 'surulere', 'ajah', 'victoria island'].find(l => query.includes(l));
      const matches = propertiesData.filter((p) => p.location.toLowerCase().includes(locName));
      if (matches.length > 0) {
        let msg = `Here are listings in **${locName.toUpperCase()}**:\n\n`;
        matches.forEach((p) => {
          const formatted = p.price.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
          msg += `• **${p.title}** (${p.type} - ${formatted}) [View details](/listings/${p.id})\n`;
        });
        addBotMessage(msg);
      } else {
        addBotMessage(`We currently don't have any active listings in ${locName.toUpperCase()} in our database, but we are updating daily. Keep checking back!`);
      }
    } else {
      addBotMessage("I am Eko Haven's property assistant. I can summarize any property details, compare two homes, explain the differences between housing styles (like Duplexes vs. Bungalows), or search listings. How can I help you?");
    }
  };

  // Helper features response triggers
  const sendDuplexVsBungalow = () => {
    addBotMessage(
      `🏠 **Duplex vs. Bungalow: What is the difference?**\n\n` +
      `• **Duplex:** A multi-story residential building (usually two stories) sharing a common wall or designed as a multi-floor single home. It offers vertical zoning, allowing separating entertainment spaces (ground floor) from private rooms (upper floors). Highly popular in Lekki & Ikoyi.\n\n` +
      `• **Bungalow:** A single-story home where all rooms and utilities are located on the ground floor. It has no stairs, making it perfect for children, elderly residents, and easy maintenance. Commonly built in Ikeja GRA and Sangotedo.\n\n` +
      `✨ *In summary: Duplexes give you more rooms on smaller footprints vertically, while Bungalows provide flat accessibility.*`
    );
  };

  const triggerComparisonIntro = () => {
    setShowComparePanel(true);
    addBotMessage("I've opened the comparison tool for you! Select two properties in the panel above and click 'Compare Now' to see a detailed breakdown.");
  };

  const summarizeProperty = (prop) => {
    const formattedPrice = prop.price.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
    addBotMessage(
      `📋 **Summary of: ${prop.title}**\n\n` +
      `• **Price:** ${formattedPrice} (${prop.status})\n` +
      `• **Location:** ${prop.location}\n` +
      `• **Type:** ${prop.type} (${prop.beds} Beds, ${prop.baths} Baths, ${prop.size} sqm)\n` +
      `• **Key Amenities:** ${prop.features.join(', ')}\n\n` +
      `*Description: ${prop.description.slice(0, 150)}...*\n\n` +
      `🔗 [Click here to view full details](/listings/${prop.id})`
    );
  };

  const executeComparison = () => {
    if (!comparePropA || !comparePropB) return;
    if (comparePropA === comparePropB) {
      addBotMessage("Please choose two different properties to compare.");
      return;
    }

    const pA = propertiesData.find((p) => p.id === comparePropA);
    const pB = propertiesData.find((p) => p.id === comparePropB);

    const priceA = pA.price.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
    const priceB = pB.price.toLocaleString('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });

    addBotMessage(
      `⚖️ **Property Comparison**\n\n` +
      `| Metric | ${pA.title.slice(0, 20)}... | ${pB.title.slice(0, 20)}... |\n` +
      `| :--- | :--- | :--- |\n` +
      `| **Location** | ${pA.location.split(',')[0]} | ${pB.location.split(',')[0]} |\n` +
      `| **Price** | ${priceA} (${pA.status}) | ${priceB} (${pB.status}) |\n` +
      `| **Type** | ${pA.type} | ${pB.type} |\n` +
      `| **Specs** | ${pA.beds}B / ${pA.baths}B / ${pA.size} sqm | ${pB.beds}B / ${pB.baths}B / ${pB.size} sqm |\n` +
      `| **Amenities** | ${pA.features.slice(0,3).join(', ')} | ${pB.features.slice(0,3).join(', ')} |\n\n` +
      `🤔 *Verdict:* If you prioritize **${pA.location.split(',')[0]}** and a **${pA.type}**, choose the first. If you prefer **${pB.location.split(',')[0]}** at a different price point, choose the second.`
    );

    setShowComparePanel(false);
    setComparePropA('');
    setComparePropB('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-slate-950 text-white hover:bg-amber-500 hover:text-slate-950 p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 border border-slate-800 hover:border-amber-500 group active:scale-95"
          aria-label="Ask property assistant"
        >
          <MessageSquare className="h-6 w-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 whitespace-nowrap text-sm font-bold">
            Need help deciding?
          </span>
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
          </span>
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="bg-slate-950 border border-slate-800 w-80 sm:w-96 h-[500px] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300">
          
          {/* Chat Header */}
          <div className="bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-amber-500 p-1.5 rounded-lg text-slate-950">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white leading-tight">Eko Assistant</h4>
                <p className="text-[10px] text-emerald-500 flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse"></span>
                  Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Comparison Panel */}
          {showComparePanel && (
            <div className="bg-slate-900 border-b border-slate-800 p-3 space-y-2 animate-in slide-in-from-top duration-300">
              <p className="text-xs text-amber-500 font-semibold flex items-center">
                <Scale className="h-3.5 w-3.5 mr-1" /> Compare Properties
              </p>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={comparePropA}
                  onChange={(e) => setComparePropA(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded p-1 focus:outline-none focus:border-amber-500"
                >
                  <option value="">Property A...</option>
                  {propertiesData.map((p) => (
                    <option key={p.id} value={p.id}>{p.title.slice(0, 22)}...</option>
                  ))}
                </select>
                <select
                  value={comparePropB}
                  onChange={(e) => setComparePropB(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-xs text-slate-300 rounded p-1 focus:outline-none focus:border-amber-500"
                >
                  <option value="">Property B...</option>
                  {propertiesData.map((p) => (
                    <option key={p.id} value={p.id}>{p.title.slice(0, 22)}...</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-2 pt-1">
                <button
                  onClick={() => setShowComparePanel(false)}
                  className="text-[10px] font-semibold text-slate-400 hover:text-white px-2 py-1 rounded hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={executeComparison}
                  disabled={!comparePropA || !comparePropB}
                  className="text-[10px] font-bold bg-amber-500 hover:bg-amber-600 text-slate-950 px-2.5 py-1 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Compare Now
                </button>
              </div>
            </div>
          )}

          {/* Messages History */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-2.5 ${msg.sender === 'user' ? 'justify-end' : ''}`}
              >
                {msg.sender === 'bot' && (
                  <div className="bg-slate-900 border border-slate-800 p-1 rounded-full text-amber-500 mt-1">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-2xl p-3 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none'
                      : 'bg-slate-900 text-slate-200 border border-slate-800/80 rounded-tl-none whitespace-pre-wrap'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === 'user' && (
                  <div className="bg-amber-500/20 p-1 rounded-full text-amber-500 mt-1">
                    <User className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-start space-x-2.5">
                <div className="bg-slate-900 border border-slate-800 p-1 rounded-full text-amber-500 mt-1">
                  <Bot className="h-3.5 w-3.5" />
                </div>
                <div className="bg-slate-900 text-slate-400 border border-slate-800/80 rounded-2xl rounded-tl-none p-3 flex space-x-1.5 items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Buttons List */}
          <div className="px-4 py-2 bg-slate-900/40 border-t border-slate-900 flex flex-wrap gap-2 shrink-0">
            <button
              onClick={() => handleSend("What is the difference between a duplex and a bungalow?")}
              className="text-[10px] font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-2 py-1 rounded-full flex items-center"
            >
              <HelpCircle className="h-3 w-3 mr-1 text-amber-500" /> Duplex vs Bungalow
            </button>
            <button
              onClick={triggerComparisonIntro}
              className="text-[10px] font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-2 py-1 rounded-full flex items-center"
            >
              <Scale className="h-3 w-3 mr-1 text-amber-500" /> Compare Properties
            </button>
            {currentProperty && (
              <button
                onClick={() => summarizeProperty(currentProperty)}
                className="text-[10px] font-semibold bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 px-2 py-1 rounded-full flex items-center"
              >
                <FileText className="h-3 w-3 mr-1 text-amber-500" /> Summarize Current Listing
              </button>
            )}
          </div>

          {/* Text Input Panel */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center space-x-2 shrink-0">
            <input
              type="text"
              placeholder="Ask Eko helper..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl py-2 px-3 text-sm text-white focus:outline-none focus:border-amber-500 placeholder:text-slate-500"
            />
            <button
              onClick={() => handleSend()}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 p-2 rounded-xl transition-colors shrink-0"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
