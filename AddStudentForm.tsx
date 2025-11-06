import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { addStudent } from "@/services/students";

interface AddStudentFormProps { onAdded?: () => void }

const AddStudentForm = ({ onAdded }: AddStudentFormProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rollNo, setRollNo] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !rollNo) return;
    addStudent({ id: `student-${rollNo}`, name, email, rollNo });
    setName(""); setEmail(""); setRollNo("");
    onAdded?.();
  };

  return (
    <Card className="shadow-elegant">
      <CardHeader>
        <CardTitle>Add Student</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <Input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input placeholder="Email (optional)" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input placeholder="Roll Number" value={rollNo} onChange={(e) => setRollNo(e.target.value)} required />
          <Button type="submit">Add</Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default AddStudentForm;
