import { supabase } from '@/lib/supabaseClient';

export type ProfileRole = 'student' | 'faculty';
export interface Profile {
  id: string;
  role: ProfileRole;
  name: string;
  email?: string;
  roll_no?: string;
}

export const getProfile = async (id: string): Promise<Profile | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return (data as any) ?? null;
};

export const upsertProfile = async (p: Profile) => {
  const { error } = await supabase.from('profiles').upsert(p).single();
  if (error) throw error;
};
