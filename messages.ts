export interface Message { id: string; toUserId: string; from: "faculty" | "system"; text: string; createdAt: string }

const KEY = "edu_messages";

const load = (): Message[] => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const save = (msgs: Message[]) => localStorage.setItem(KEY, JSON.stringify(msgs));

export const sendMessage = (toUserId: string, text: string) => {
  const msgs = load();
  msgs.push({ id: crypto.randomUUID(), toUserId, from: "faculty", text, createdAt: new Date().toISOString() });
  save(msgs);
};

export const listMessagesFor = (toUserId: string): Message[] => load().filter((m) => m.toUserId === toUserId);
