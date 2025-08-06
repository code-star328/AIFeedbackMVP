import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Key, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface ChatInterfaceProps {
  className?: string;
  onImageUpload?: (file: File) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ className }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: "Hi! I'm your AI style assistant. Upload a photo of your outfit and I'll give you personalized fashion feedback and suggestions!",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [openaiApiKey, setOpenaiApiKey] = useState(() => localStorage.getItem('openai_api_key') || '');
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Save API key to localStorage when it changes
  React.useEffect(() => {
    if (openaiApiKey.trim()) {
      localStorage.setItem('openai_api_key', openaiApiKey);
    } else {
      localStorage.removeItem('openai_api_key');
    }
  }, [openaiApiKey]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const checkApiKey = () => {
    if (!openaiApiKey.trim()) {
      toast({
        title: "API Key Required",
        description: "Please enter your OpenAI API key to use AI features",
        variant: "destructive"
      });
      setShowApiKeyInput(true);
      return false;
    }
    return true;
  };

  const callOpenAI = async (message: string, imageBase64?: string) => {
    try {
      const messages = [
        {
          role: "system",
          content: "You are a professional AI style assistant. Provide helpful, specific, and encouraging fashion advice. If analyzing an image, describe what you see and give detailed styling suggestions including colors, fit, accessories, and improvements."
        },
        {
          role: "user",
          content: imageBase64 ? [
            { type: "text", text: message },
            { type: "image_url", image_url: { url: `data:image/jpeg;base64,${imageBase64}` } }
          ] : message
        }
      ];

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${openaiApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: imageBase64 ? 'gpt-4o' : 'gpt-4o-mini',
          messages,
          max_tokens: 500,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API error:', error);
      throw error;
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    
    if (!checkApiKey()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue('');
    setIsTyping(true);

    try {
      const aiResponse = await callOpenAI(currentInput);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Sorry, I encountered an error. Please check your API key and try again.",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
      toast({
        title: "Error",
        description: "Failed to get AI response. Please check your API key.",
        variant: "destructive"
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleImageUpload = async (file: File) => {
    if (!checkApiKey()) return;
    
    try {
      // Convert image to base64
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result as string;
          resolve(result.split(',')[1]); // Remove data:image/jpeg;base64, prefix
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      // Add user message showing image upload
      const userMessage: Message = {
        id: Date.now().toString(),
        content: "🖼️ *Uploaded an outfit photo for analysis*",
        sender: 'user',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, userMessage]);
      setIsTyping(true);

      toast({
        title: "Image Uploaded",
        description: "AI is analyzing your outfit...",
      });

      // Analyze image with OpenAI
      const aiResponse = await callOpenAI("Please analyze this outfit image. Describe what you see and provide detailed fashion advice including colors, fit, styling suggestions, and any improvements.", base64);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Image analysis error:', error);
      toast({
        title: "Error",
        description: "Failed to analyze image. Please check your API key and try again.",
        variant: "destructive"
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={cn("flex flex-col h-96 glass rounded-xl", className)}>
      {/* Chat Header */}
      <div className="flex items-center space-x-3 p-4 border-b border-border/50">
        <div className="p-2 bg-gradient-primary rounded-full glow-primary">
          <Bot className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-semibold gradient-text">AI Style Assistant</h3>
          <p className="text-xs text-muted-foreground">Always here to help with your style</p>
        </div>
      </div>

      {/* API Key Input - Always visible */}
      <div className="p-4 border-b border-border/50 bg-muted/20">
        <div className="space-y-2">
          <Label htmlFor="api-key" className="text-sm font-medium flex items-center gap-2">
            <Key className="w-3 h-3" />
            OpenAI API Key
          </Label>
          <Input
            id="api-key"
            type="password"
            value={openaiApiKey}
            onChange={(e) => setOpenaiApiKey(e.target.value)}
            placeholder="sk-..."
            className="bg-input/50 border-border/50"
          />
          <p className="text-xs text-muted-foreground">
            Enter your OpenAI API key to enable AI responses and image analysis
          </p>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex items-start space-x-3 animate-fade-in",
              message.sender === 'user' && "flex-row-reverse space-x-reverse"
            )}
          >
            <div className={cn(
              "p-2 rounded-full shrink-0",
              message.sender === 'ai' 
                ? "bg-gradient-primary glow-primary" 
                : "bg-gradient-accent"
            )}>
              {message.sender === 'ai' ? (
                <Bot className="w-4 h-4 text-primary-foreground" />
              ) : (
                <User className="w-4 h-4 text-accent-foreground" />
              )}
            </div>
            
            <div className={cn(
              "max-w-[80%] p-3 rounded-xl shadow-sm",
              message.sender === 'ai'
                ? "bg-card/50 border border-border/50"
                : "bg-gradient-accent text-accent-foreground"
            )}>
              <p className="text-sm leading-relaxed">{message.content}</p>
              <span className="text-xs opacity-60 mt-1 block">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-start space-x-3 animate-fade-in">
            <div className="p-2 bg-gradient-primary rounded-full glow-primary">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="bg-card/50 border border-border/50 p-3 rounded-xl">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-border/50">
        <div className="flex space-x-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about your style, trends, or fashion advice..."
            className="flex-1 bg-input/50 border-border/50 focus:border-primary/50"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
            className="bg-gradient-primary hover:opacity-90 glow-primary"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};