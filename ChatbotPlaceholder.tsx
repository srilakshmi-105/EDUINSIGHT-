import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";
import { useState } from "react";

const ChatbotPlaceholder = () => {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "Hi! I'm your study assistant. Ask me about your schedule or tips." },
  ]);

  const send = () => {
    if (!query.trim()) return;
    setMessages((m) => [...m, { role: "user", text: query }, { role: "bot", text: "(AI placeholder) I'll help soon!" }]);
    setQuery("");
  };

  return (
    <Card className="shadow-elegant">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" /> Chatbot
        </CardTitle>
        <CardDescription>Ask questions about your studies</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-64 overflow-y-auto space-y-2 mb-4 p-2 border rounded-md">
          {messages.map((m, i) => (
            <div key={i} className={`text-sm ${m.role === "user" ? "text-right" : "text-left"}`}>
              <span className={`inline-block px-3 py-2 rounded-md ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                {m.text}
              </span>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type your question..." onKeyDown={(e) => e.key === "Enter" && send()} />
          <Button onClick={send}>Send</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChatbotPlaceholder;
