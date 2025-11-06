export type SubjectKey = string; // allow arbitrary subjects
export interface Subject { name: string; marks: number; attendance: number }
export interface StudentRecord {
  id: string; // matches Account id for students
  name: string;
  email?: string;
  rollNo?: string;
  subjects: Record<SubjectKey, Subject>;
  friends: string[]; // other student ids
}

const KEY = "edu_students";

const mkSubj = (name: SubjectKey, marks: number, attendance: number): Subject => ({ name, marks, attendance });

const seed: StudentRecord[] = [
  { id: "student-sri", name: "SRI", rollNo: "R001", subjects: { DBMS: mkSubj("DBMS",85,92), FEDF: mkSubj("FEDF",90,95), OOPS: mkSubj("OOPS",78,88), OS: mkSubj("OS",92,90), AIML: mkSubj("AIML",80,85), "P&S": mkSubj("P&S",88,93) }, friends: [] },
  { id: "student-lakshmi", name: "LAKSHMI", rollNo: "R002", subjects: { DBMS: mkSubj("DBMS",88,90), FEDF: mkSubj("FEDF",85,92), OOPS: mkSubj("OOPS",82,87), OS: mkSubj("OS",90,89), AIML: mkSubj("AIML",88,88), "P&S": mkSubj("P&S",90,90) }, friends: [] },
  { id: "student-karan", name: "KARAN", rollNo: "R003", subjects: { DBMS: mkSubj("DBMS",78,85), FEDF: mkSubj("FEDF",82,84), OOPS: mkSubj("OOPS",85,80), OS: mkSubj("OS",80,82), AIML: mkSubj("AIML",75,80), "P&S": mkSubj("P&S",85,83) }, friends: [] },
  { id: "student-gnaveeka", name: "GNAVEEKA", rollNo: "R004", subjects: { DBMS: mkSubj("DBMS",90,88), FEDF: mkSubj("FEDF",88,90), OOPS: mkSubj("OOPS",85,86), OS: mkSubj("OS",92,89), AIML: mkSubj("AIML",85,88), "P&S": mkSubj("P&S",87,90) }, friends: [] },
  { id: "student-siri", name: "SIRI", rollNo: "R005", subjects: { DBMS: mkSubj("DBMS",82,87), FEDF: mkSubj("FEDF",87,86), OOPS: mkSubj("OOPS",80,85), OS: mkSubj("OS",88,86), AIML: mkSubj("AIML",83,85), "P&S": mkSubj("P&S",90,87) }, friends: [] },
  { id: "student-lucky", name: "LUCKY", rollNo: "R006", subjects: { DBMS: mkSubj("DBMS",85,84), FEDF: mkSubj("FEDF",80,82), OOPS: mkSubj("OOPS",78,83), OS: mkSubj("OS",82,81), AIML: mkSubj("AIML",80,84), "P&S": mkSubj("P&S",85,84) }, friends: [] },
];

const load = (): StudentRecord[] => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    return seed;
  }
};

export const deleteSubject = (studentId: string, key: SubjectKey) => {
  const all = load();
  const idx = all.findIndex((s) => s.id === studentId);
  if (idx < 0) return;
  const curr = all[idx];
  const next = { ...curr.subjects };
  delete next[key];
  all[idx] = { ...curr, subjects: next };
  save(all);
};

const save = (items: StudentRecord[]) => localStorage.setItem(KEY, JSON.stringify(items));

export const listStudents = () => load();
export const getStudent = (id: string) => load().find((s) => s.id === id) || null;
export const upsertStudent = (rec: StudentRecord) => {
  const items = load();
  const idx = items.findIndex((s) => s.id === rec.id);
  if (idx >= 0) items[idx] = rec; else items.push(rec);
  save(items);
};
export const deleteStudent = (id: string) => {
  const items = load().filter((s) => s.id !== id);
  save(items);
};
export const addStudent = (rec: Omit<StudentRecord, "subjects" | "friends"> & { subjects?: Partial<StudentRecord["subjects"]> }) => {
  const s: StudentRecord = {
    id: rec.id,
    name: rec.name,
    email: rec.email,
    rollNo: rec.rollNo,
    subjects: { DBMS: mkSubj("DBMS",0,0), FEDF: mkSubj("FEDF",0,0), OOPS: mkSubj("OOPS",0,0), OS: mkSubj("OS",0,0), AIML: mkSubj("AIML",0,0), "P&S": mkSubj("P&S",0,0) },
    friends: [],
  };
  Object.assign(s.subjects, rec.subjects || {});
  upsertStudent(s);
  return s;
};

export const updateSubject = (studentId: string, key: SubjectKey, patch: Partial<Subject>) => {
  const all = load();
  const idx = all.findIndex((s) => s.id === studentId);
  if (idx < 0) return;
  const curr = all[idx];
  const existing = curr.subjects[key] || { name: key, marks: 0, attendance: 0 };
  curr.subjects = { ...curr.subjects, [key]: { ...existing, ...patch } };
  all[idx] = { ...curr };
  save(all);
};

export const avgMarks = (s: StudentRecord) => {
  const vals = Object.values(s.subjects).map((x) => x.marks);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
};
export const avgAttendance = (s: StudentRecord) => {
  const vals = Object.values(s.subjects).map((x) => x.attendance);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
};
export const predictScore = (s: StudentRecord) => Math.round(avgMarks(s) * 0.9 + avgAttendance(s) * 0.1);

export const addFriend = (studentId: string, friendId: string) => {
  const items = load();
  const idx = items.findIndex((s) => s.id === studentId);
  if (idx < 0) return;
  const set = new Set(items[idx].friends);
  set.add(friendId);
  items[idx].friends = Array.from(set);
  save(items);
};
export const removeFriend = (studentId: string, friendId: string) => {
  const items = load();
  const idx = items.findIndex((s) => s.id === studentId);
  if (idx < 0) return;
  items[idx].friends = items[idx].friends.filter((f) => f !== friendId);
  save(items);
};
