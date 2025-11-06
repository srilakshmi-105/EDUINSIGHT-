import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getStudent, avgAttendance as avgAtt, avgMarks as avgMk, predictScore } from "@/services/students";

interface ChatbotProps { studentId: string }

const Chatbot = ({ studentId }: ChatbotProps) => {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([]);
  const student = useMemo(() => getStudent(studentId), [studentId]);

  useEffect(() => {
    const intro = student ? `Hi ${student.name}! Ask me about your subjects, attendance, or how to improve.` :
      "Hi! Ask me about your subjects, attendance, scores, or guidance.";
    setMessages([{ role: "bot", text: intro }]);
  }, [studentId]);

  const buildAnswer = (q: string): string => {
    if (!student) return "I couldn't find your data. Try again later.";
    const s = student;
    const lower = q.toLowerCase();
    const avgScore = avgMk(s);
    const avgAttendance = avgAtt(s);
    const pred = predictScore(s);

    // subject-specific
    for (const [key, subj] of Object.entries(s.subjects)) {
      const k = key.toLowerCase();
      if (lower.includes(k) || lower.includes(subj.name.toLowerCase())) {
        return `${subj.name}: marks ${subj.marks}%, attendance ${subj.attendance}%. Tip: Focus on regular practice and attendance to lift this.`;
      }
    }

    if (lower.includes("attendance")) {
      return `Your average attendance is ${avgAttendance}%. Aim to keep it above 90% for best outcomes.`;
    }
    if (lower.includes("score") || lower.includes("marks") || lower.includes("grade")) {
      return `Your average score is ${avgScore}% with a predicted next score of ${pred}%. Keep a steady study plan.`;
    }
    if (lower.includes("improve") || lower.includes("guidance") || lower.includes("tips")) {
      return `Plan: target weak subjects with short daily practice (30–45 min), revise weekly, and maintain attendance above 90%.`;
    }
    if (lower.includes("subjects")) {
      const names = Object.values(s.subjects).map(x => x.name).join(", ");
      return `Your subjects: ${names}. Ask about any subject for details.`;
    }
    return `I can help with subjects, attendance, scores, predictions, and study guidance. Try: "How am I doing in DBMS?"`;
  };

  const send = () => {
    if (!query.trim()) return;
    const userText = query.trim();
    const answer = buildAnswer(userText);
    setMessages((m) => [...m, { role: "user", text: userText }, { role: "bot", text: answer }]);
    setQuery("");
  };

  return (
    <Card className="shadow-elegant">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-primary" /> Study Assistant
        </CardTitle>
        <CardDescription>Ask about subjects, attendance, and guidance</CardDescription>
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

export default Chatbot;
