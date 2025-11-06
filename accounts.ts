export type Role = "student" | "faculty";
export interface AccountBase { id: string; role: Role; name: string; email: string; password: string }
export interface StudentAccount extends AccountBase { role: "student"; rollNo: string }
export interface FacultyAccount extends AccountBase { role: "faculty" }
export type Account = StudentAccount | FacultyAccount;

const KEY = "edu_accounts";

const seed: Account[] = [
  { id: "student-sri", role: "student", name: "SRI", email: "sri@example.com", password: "password", rollNo: "R001" },
  { id: "student-lakshmi", role: "student", name: "LAKSHMI", email: "lakshmi@example.com", password: "password", rollNo: "R002" },
  { id: "student-karan", role: "student", name: "KARAN", email: "karan@example.com", password: "password", rollNo: "R003" },
  { id: "student-gnaveeka", role: "student", name: "GNAVEEKA", email: "gnaveeka@example.com", password: "password", rollNo: "R004" },
  { id: "student-siri", role: "student", name: "SIRI", email: "siri@example.com", password: "password", rollNo: "R005" },
  { id: "student-lucky", role: "student", name: "LUCKY", email: "lucky@example.com", password: "password", rollNo: "R006" },
  { id: "faculty-1", role: "faculty", name: "Prof. Smith", email: "prof@example.com", password: "password" },
];

const load = (): Account[] => {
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

const save = (accs: Account[]) => localStorage.setItem(KEY, JSON.stringify(accs));

export const createAccount = (acc: Omit<StudentAccount, "id"> | Omit<FacultyAccount, "id">): Account => {
  const all = load();
  if (all.some((a) => a.email.toLowerCase() === acc.email.toLowerCase())) {
    throw new Error("Email already registered");
  }
  const id = acc.role === "student" ? `student-${(acc as any).rollNo}` : `faculty-${crypto.randomUUID()}`;
  const newAcc = { ...(acc as any), id } as Account;
  all.push(newAcc);
  save(all);
  return newAcc;
};

export const findByEmailPassword = (email: string, password: string): Account | null => {
  const all = load();
  return all.find((a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password) || null;
};

export const getAccount = (id: string) => load().find((a) => a.id === id) || null;
export const listAccounts = () => load();
