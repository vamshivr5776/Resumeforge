import { createClient, SupabaseClient, User } from '@supabase/supabase-js';
import { ResumeProfile } from '../types/resume';

const env = (import.meta as any).env || {};
const supabaseUrl = env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== 'https://your-project.supabase.co' &&
  !supabaseUrl.includes('your-project')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;


export interface StoredDocument {
  id: string;
  user_id: string;
  name: string;
  size: number;
  type: string;
  created_at: string;
  url?: string;
  category?: 'resume' | 'cover_letter' | 'certificate' | 'other';
}

// Local mock storage key when Supabase env credentials are not yet entered
const LOCAL_USER_KEY = 'resumeforge_mock_user';
const LOCAL_DOCS_KEY = 'resumeforge_mock_docs';
const LOCAL_CLOUD_RESUMES_KEY = 'resumeforge_cloud_resumes';

// Auth State Helper
export async function getCurrentUser(): Promise<User | { id: string; email: string; isDemo?: boolean } | null> {
  if (supabase) {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error || !user) return null;
    return user;
  }

  // Fallback to local session
  const stored = localStorage.getItem(LOCAL_USER_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
  return null;
}

export function subscribeToAuthChanges(callback: (user: any) => void) {
  if (supabase) {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      callback(session?.user || null);
    });
    return () => subscription.unsubscribe();
  }

  // Local state listener
  const handler = () => {
    const stored = localStorage.getItem(LOCAL_USER_KEY);
    callback(stored ? JSON.parse(stored) : null);
  };
  window.addEventListener('storage', handler);
  return () => window.removeEventListener('storage', handler);
}

// Normalize Gmail input (trims whitespace, lowercases, adds @gmail.com if domain is missing)
export function normalizeGmailAddress(input: string): string {
  const trimmed = input.trim().toLowerCase();
  if (!trimmed) return '';
  if (!trimmed.includes('@')) {
    return `${trimmed}@gmail.com`;
  }
  return trimmed;
}

// Sign Up with Gmail & Password (stores user in Supabase auth & profiles table)
export async function signUpUser(email: string, password: string): Promise<{ user: any; error: string | null }> {
  const normalizedEmail = normalizeGmailAddress(email);

  if (supabase) {
    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        data: {
          auth_provider: 'gmail_password',
          gmail: normalizedEmail,
          created_at: new Date().toISOString(),
        },
      },
    });
    if (error) return { user: null, error: error.message };

    if (data.user) {
      // Upsert into public profiles table if accessible
      try {
        await supabase.from('profiles').upsert({
          id: data.user.id,
          email: normalizedEmail,
          auth_provider: 'gmail_password',
          updated_at: new Date().toISOString(),
        });
      } catch (e) {
        console.warn('Profile table upsert info:', e);
      }
    }
    return { user: data.user, error: null };
  }

  // Demo / local mode handler storing in local database
  const mockUser = {
    id: `usr_${Date.now()}`,
    email: normalizedEmail,
    auth_provider: 'gmail_password',
    isDemo: true,
    created_at: new Date().toISOString(),
  };
  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(mockUser));
  window.dispatchEvent(new Event('storage'));
  return { user: mockUser, error: null };
}

// Sign In with Gmail & Password
export async function signInUser(email: string, password: string): Promise<{ user: any; error: string | null }> {
  const normalizedEmail = normalizeGmailAddress(email);

  if (supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });
    if (error) return { user: null, error: error.message };

    if (data.user) {
      try {
        await supabase.from('profiles').upsert({
          id: data.user.id,
          email: normalizedEmail,
          last_login: new Date().toISOString(),
        });
      } catch (e) {
        console.warn('Profile login touch info:', e);
      }
    }

    return { user: data.user, error: null };
  }

  // Demo / local mode handler
  const mockUser = {
    id: `usr_gmail_${normalizedEmail.replace(/[^a-zA-Z0-9]/g, '')}`,
    email: normalizedEmail,
    auth_provider: 'gmail_password',
    isDemo: true,
    created_at: new Date().toISOString(),
  };
  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(mockUser));
  window.dispatchEvent(new Event('storage'));
  return { user: mockUser, error: null };
}

// Sign In with Google / Gmail OAuth
export async function signInWithGoogleOAuth(): Promise<{ error: string | null }> {
  if (supabase) {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) return { error: error.message };
      return { error: null };
    } catch (err: any) {
      return { error: err?.message || 'Google OAuth failed.' };
    }
  }

  // Fallback demo Google OAuth session
  const mockUser = {
    id: `usr_google_oauth_${Date.now()}`,
    email: 'vamshivr5776@gmail.com',
    auth_provider: 'google_oauth',
    isDemo: true,
    created_at: new Date().toISOString(),
  };
  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(mockUser));
  window.dispatchEvent(new Event('storage'));
  return { error: null };
}

// Sign Out
export async function signOutUser(): Promise<{ error: string | null }> {
  if (supabase) {
    const { error } = await supabase.auth.signOut();
    if (error) return { error: error.message };
    return { error: null };
  }

  localStorage.removeItem(LOCAL_USER_KEY);
  window.dispatchEvent(new Event('storage'));
  return { error: null };
}

// Cloud Resume Synchronization
export async function saveResumeToSupabase(
  userId: string,
  resume: ResumeProfile
): Promise<{ success: boolean; error?: string }> {
  if (supabase) {
    try {
      const { error } = await supabase.from('resumes').upsert(
        {
          id: `${userId}_default`,
          user_id: userId,
          title: resume.personalInfo.fullName ? `${resume.personalInfo.fullName}'s Resume` : 'My Resume',
          content: resume,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      );
      if (error) return { success: false, error: error.message };
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e?.message || 'Database error' };
    }
  }

  // Fallback local storage sync
  try {
    const list = JSON.parse(localStorage.getItem(LOCAL_CLOUD_RESUMES_KEY) || '[]');
    const index = list.findIndex((r: any) => r.userId === userId);
    const item = {
      id: `${userId}_default`,
      userId,
      title: `${resume.personalInfo.fullName || 'User'}'s Resume`,
      resume,
      updated_at: new Date().toISOString(),
    };
    if (index >= 0) list[index] = item;
    else list.push(item);
    localStorage.setItem(LOCAL_CLOUD_RESUMES_KEY, JSON.stringify(list));
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e?.message };
  }
}

// Stored Document Management
export async function fetchUserDocuments(userId: string): Promise<StoredDocument[]> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (!error && data) return data as StoredDocument[];
    } catch (e) {
      console.warn('Supabase documents fetch error:', e);
    }
  }

  // Fallback local storage
  const docs = JSON.parse(localStorage.getItem(LOCAL_DOCS_KEY) || '[]');
  return docs.filter((d: StoredDocument) => d.user_id === userId);
}

export async function uploadUserDocument(
  userId: string,
  file: File,
  category: 'resume' | 'cover_letter' | 'certificate' | 'other' = 'resume'
): Promise<{ doc: StoredDocument | null; error: string | null }> {
  if (supabase) {
    try {
      const filePath = `${userId}/${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
      const { error: uploadError } = await supabase.storage
        .from('documents')
        .upload(filePath, file);

      let publicUrl = '';
      if (!uploadError) {
        const { data } = supabase.storage.from('documents').getPublicUrl(filePath);
        publicUrl = data?.publicUrl || '';
      }

      const newDoc: StoredDocument = {
        id: `doc_${Date.now()}`,
        user_id: userId,
        name: file.name,
        size: file.size,
        type: file.type,
        created_at: new Date().toISOString(),
        url: publicUrl,
        category,
      };

      const { data: dbData, error: dbError } = await supabase
        .from('documents')
        .insert(newDoc)
        .select()
        .single();

      if (dbError) {
        console.warn('Could not insert doc metadata, returning file doc:', dbError);
      }

      return { doc: dbData || newDoc, error: null };
    } catch (e: any) {
      return { doc: null, error: e?.message || 'Upload failed' };
    }
  }

  // Local fallback mock upload (read data URL so it can be previewed/downloaded)
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const newDoc: StoredDocument = {
        id: `doc_${Date.now()}`,
        user_id: userId,
        name: file.name,
        size: file.size,
        type: file.type || 'application/pdf',
        created_at: new Date().toISOString(),
        url: reader.result as string,
        category,
      };

      const allDocs = JSON.parse(localStorage.getItem(LOCAL_DOCS_KEY) || '[]');
      allDocs.unshift(newDoc);
      localStorage.setItem(LOCAL_DOCS_KEY, JSON.stringify(allDocs));
      resolve({ doc: newDoc, error: null });
    };
    reader.onerror = () => {
      resolve({ doc: null, error: 'Failed to read file' });
    };
    reader.readAsDataURL(file);
  });
}

export async function deleteUserDocument(userId: string, docId: string): Promise<boolean> {
  if (supabase) {
    try {
      await supabase.from('documents').delete().eq('id', docId).eq('user_id', userId);
    } catch (e) {
      console.warn('Supabase delete error:', e);
    }
  }

  const allDocs = JSON.parse(localStorage.getItem(LOCAL_DOCS_KEY) || '[]');
  const filtered = allDocs.filter((d: StoredDocument) => !(d.id === docId && d.user_id === userId));
  localStorage.setItem(LOCAL_DOCS_KEY, JSON.stringify(filtered));
  return true;
}
