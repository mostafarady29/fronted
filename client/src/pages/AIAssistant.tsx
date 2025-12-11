import { useState } from "react";
import MainLayout from "@/layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send, User, Plus, MessageSquare, Lock } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AIAssistant() {
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Mock state
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I am the Insight AI Assistant. I can help you summarize papers, find specific research, or explain complex scientific concepts. How can I assist you today?',
      timestamp: new Date()
    }
  ]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };
    
    setMessages([...messages, newMessage]);
    setInput("");
    
    // Mock AI response
    setTimeout(() => {
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm a mock AI assistant. In the full version, I would analyze your query '" + input + "' and provide relevant scientific data.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, responseMessage]);
    }, 1000);
  };

  if (!isLoggedIn) {
    return (
      <MainLayout>
        <div className="container py-24 flex justify-center">
          <Card className="w-full max-w-md rounded-none border-border">
            <CardContent className="pt-6 text-center space-y-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Lock className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-2">Access Restricted</h2>
                <p className="text-muted-foreground">Please login to access the AI Research Assistant.</p>
              </div>
              <Button className="w-full rounded-none" onClick={() => setIsLoggedIn(true)}>
                Login to Continue
              </Button>
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <div className="w-80 border-r border-border bg-muted/10 hidden md:flex flex-col">
          <div className="p-4 border-b border-border">
            <Button className="w-full justify-start gap-2 rounded-none" variant="outline">
              <Plus className="h-4 w-4" />
              New Chat
            </Button>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-2">
              <div className="text-xs font-mono text-muted-foreground mb-2 uppercase tracking-wider">Recent Sessions</div>
              <Button variant="ghost" className="w-full justify-start gap-2 rounded-none font-normal bg-background border border-border">
                <MessageSquare className="h-4 w-4" />
                <span className="truncate">Quantum Entanglement Summary</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2 rounded-none font-normal">
                <MessageSquare className="h-4 w-4" />
                <span className="truncate">CRISPR Applications</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-2 rounded-none font-normal">
                <MessageSquare className="h-4 w-4" />
                <span className="truncate">Urban Planning Models</span>
              </Button>
            </div>
          </ScrollArea>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-background">
          <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-4 max-w-3xl ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-none flex items-center justify-center shrink-0 ${msg.role === 'assistant' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}>
                  {msg.role === 'assistant' ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
                </div>
                <div className={`p-4 border ${msg.role === 'assistant' ? 'bg-background border-border' : 'bg-primary/5 border-primary/20'}`}>
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  <span className="text-[10px] text-muted-foreground mt-2 block font-mono">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-border bg-background">
            <div className="max-w-3xl mx-auto relative">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about a paper, topic, or author..."
                className="pr-12 h-12 rounded-none border-primary/20 focus-visible:ring-primary"
              />
              <Button 
                size="icon" 
                className="absolute right-1 top-1 h-10 w-10 rounded-none"
                onClick={handleSend}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-center text-[10px] text-muted-foreground mt-2 font-mono">
              AI can make mistakes. Please verify important information.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
