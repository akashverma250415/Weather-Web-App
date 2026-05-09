"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, X, Bot, User, Sparkles, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useWeatherStore } from "@/store/weather-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  role: "assistant" | "user";
  content: string;
}

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm Atmos, your AI Weather Assistant. Ask me anything about the current weather or for travel advice!",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { weatherData } = useWeatherStore();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const generateResponse = async (userMessage: string) => {
    setIsTyping(true);
    
    // Simulate thinking
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const query = userMessage.toLowerCase();
    let response = "I'm not sure about that, but I can help with weather-related questions!";

    if (weatherData) {
      const { current, location } = weatherData;
      if (query.includes("weather") || query.includes("current")) {
        response = `The current weather in ${location.name} is ${current.condition} with a temperature of ${Math.round(current.temperature)}°C. It feels like ${Math.round(current.feelsLike)}°C.`;
      } else if (query.includes("wear") || query.includes("clothing")) {
        response = current.temperature < 15 
          ? "It's quite chilly! I'd recommend a warm jacket and perhaps a scarf."
          : "It's a pleasant day. A light t-shirt and jeans should be fine.";
      } else if (query.includes("rain") || query.includes("umbrella")) {
        response = current.condition.toLowerCase().includes("rain")
          ? "Yes, it's raining right now. Definitely take an umbrella!"
          : "No rain expected at the moment, but it's always good to check the forecast.";
      } else if (query.includes("aqi") || query.includes("air")) {
        response = `The Air Quality Index (AQI) is currently ${weatherData.airQuality?.aqi}, which is considered ${weatherData.airQuality?.aqi! < 50 ? "Good" : "Moderate"}.`;
      }
    }

    setMessages((prev) => [...prev, { role: "assistant", content: response }]);
    setIsTyping(false);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    generateResponse(userMsg);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-80 md:w-96 bg-background/80 backdrop-blur-2xl border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            style={{ height: "500px" }}
          >
            {/* Header */}
            <div className="p-4 bg-primary text-primary-foreground flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">Atmos AI</p>
                  <p className="text-[10px] opacity-80">24/7 Live Assistant</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full h-8 w-8" onClick={() => setIsOpen(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.role === "user" 
                      ? "bg-primary text-primary-foreground rounded-tr-none" 
                      : "bg-muted rounded-tl-none"
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-muted p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    <span className="text-xs">Atmos is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border flex gap-2">
              <Input 
                placeholder="Ask about the weather..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="rounded-full bg-muted/50 border-none"
              />
              <Button size="icon" className="rounded-full shrink-0" onClick={handleSend}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="icon"
        className="w-14 h-14 rounded-full shadow-2xl hover:scale-110 transition-transform bg-primary"
      >
        {isOpen ? <X /> : <Sparkles className="animate-pulse" />}
      </Button>
    </div>
  );
}
