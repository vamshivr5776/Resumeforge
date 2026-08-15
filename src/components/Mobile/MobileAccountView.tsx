import React, { useState, useEffect } from 'react';
import {
  signInUser,
  signUpUser,
  signOutUser,
  signInWithGoogleOAuth,
  saveResumeToSupabase,
  fetchUserDocuments,
  uploadUserDocument,
  deleteUserDocument,
  normalizeGmailAddress,
  StoredDocument,
  isSupabaseConfigured,
} from '../../services/supabaseClient';
import { ResumeProfile } from '../../types/resume';
import {
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  LogOut,
  FolderOpen,
  Plus,
  FileText,
  Trash2,
  Download,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  UploadCloud,
  RefreshCw,
  FileCheck,
  Shield,
  KeyRound,
  ExternalLink,
  Layers,
  Cloud,
  Smartphone,
  Award,
  Check,
  Zap,
  Briefcase,
} from 'lucide-react';

interface Props {
  currentUser: any;
  onUserChange: (user: any) => void;
  resume: ResumeProfile;
  onLoadResume?: (profile: ResumeProfile) => void;
  onSwitchToEditor?: () => void;
}

export const MobileAccountView: React.FC<Props> = ({
  currentUser,
  onUserChange,
  resume,
  onSwitchToEditor,
}) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>('Just now');

  // Sub-tabs for logged-in user
  const [activeSection, setActiveSection] = useState<'vault' | 'resumes' | 'profile'>('vault');

  // Documents
  const [documents, setDocuments] = useState<StoredDocument[]>([]);
  const [uploadingDoc, setUploadingDoc] = useState(false);
  const [docCategory, setDocCategory] = useState<'resume' | 'cover_letter' | 'certificate' | 'other'>('resume');

  useEffect(() => {
    if (currentUser?.id) {
      loadDocuments();
    }
  }, [currentUser?.id]);

  const loadDocuments = async () => {
    if (!currentUser?.id) return;
    const docs = await fetchUserDocuments(currentUser.id);
    setDocuments(docs);
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanEmail = normalizeGmailAddress(email);

    if (!cleanEmail) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!password.trim()) {
      setErrorMsg('Please enter your password.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const { user, error } = await signUpUser(cleanEmail, password);
        if (error) {
          setErrorMsg(error);
        } else {
          setSuccessMsg(`Welcome to ResumeForge! Account created for ${cleanEmail}.`);
          onUserChange(user);
          if (user?.id) {
            await saveResumeToSupabase(user.id, resume);
            setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
          }
        }
      } else {
        const { user, error } = await signInUser(cleanEmail, password);
        if (error) {
          setErrorMsg(error);
        } else {
          setSuccessMsg(`Welcome back! Signed in as ${cleanEmail}.`);
          onUserChange(user);
        }
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Authentication error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleOAuth = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const { error } = await signInWithGoogleOAuth();
      if (error) {
        setErrorMsg(error);
      } else {
        setSuccessMsg('Google account authenticated successfully!');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOutUser();
      onUserChange(null);
      setSuccessMsg('You have successfully signed out.');
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSyncResume = async () => {
    if (!currentUser?.id) return;
    setSyncing(true);
    setErrorMsg(null);
    try {
      const res = await saveResumeToSupabase(currentUser.id, resume);
      if (res.success) {
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setLastSyncTime(now);
        setSuccessMsg(`Resume successfully backed up to cloud (${now})`);
        setTimeout(() => setSuccessMsg(null), 3500);
      } else {
        setErrorMsg(res.error || 'Failed to backup resume to cloud.');
      }
    } finally {
      setSyncing(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !currentUser?.id) return;

    setUploadingDoc(true);
    setErrorMsg(null);
    try {
      const { doc, error } = await uploadUserDocument(currentUser.id, file, docCategory);
      if (error) {
        setErrorMsg(error);
      } else if (doc) {
        setDocuments((prev) => [doc, ...prev]);
        setSuccessMsg(`"${file.name}" safely stored in your document vault!`);
        setTimeout(() => setSuccessMsg(null), 3500);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to upload document');
    } finally {
      setUploadingDoc(false);
      e.target.value = '';
    }
  };

  const handleDeleteDoc = async (docId: string) => {
    if (!currentUser?.id) return;
    await deleteUserDocument(currentUser.id, docId);
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
  };

  return (
    <div className="space-y-5 pb-28">
      {/* Notifications */}
      {errorMsg && (
        <div className="p-3.5 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-start gap-2.5 text-rose-300 text-xs shadow-md animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
          <div className="flex-1 font-medium">{errorMsg}</div>
        </div>
      )}

      {successMsg && (
        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-start gap-2.5 text-emerald-300 text-xs shadow-md animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
          <div className="flex-1 font-medium">{successMsg}</div>
        </div>
      )}

      {currentUser ? (
        /* LOGGED IN USER CAREER DASHBOARD */
        <div className="space-y-4">
          {/* Executive User Card */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-start justify-between gap-3 relative z-10">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-600/30 border border-indigo-400/30">
                  {currentUser.email?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-white tracking-tight">{currentUser.email}</span>
                    <span className="text-[10px] bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Pro Cloud Active
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5">
                    <span>Cloud Backup: <strong className="text-slate-300">{lastSyncTime}</strong></span>
                    <span>•</span>
                    <span>256-bit Encrypted</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSyncResume}
                disabled={syncing}
                className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-md shadow-indigo-600/30 transition active:scale-95 cursor-pointer disabled:opacity-50 shrink-0"
              >
                <UploadCloud className={`w-3.5 h-3.5 ${syncing ? 'animate-bounce' : ''}`} />
                <span>{syncing ? 'Saving...' : 'Sync Resume'}</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-slate-800/80">
              <div className="bg-slate-900/80 border border-slate-800/80 p-3 rounded-2xl text-center">
                <div className="text-[10px] text-slate-400 font-medium">Vault Documents</div>
                <div className="text-base font-extrabold text-white mt-0.5">{documents.length}</div>
              </div>
              <div className="bg-slate-900/80 border border-slate-800/80 p-3 rounded-2xl text-center">
                <div className="text-[10px] text-slate-400 font-medium">Active Template</div>
                <div className="text-xs font-bold text-indigo-300 mt-1 capitalize">{resume.templateType || 'Modern'}</div>
              </div>
              <div className="bg-slate-900/80 border border-slate-800/80 p-3 rounded-2xl text-center">
                <div className="text-[10px] text-slate-400 font-medium">Cloud Security</div>
                <div className="text-xs font-bold text-emerald-400 mt-1 flex items-center justify-center gap-1">
                  <Shield className="w-3 h-3" />
                  <span>Protected</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sub-Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <button
              type="button"
              onClick={() => setActiveSection('vault')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                activeSection === 'vault'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Document Vault ({documents.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('resumes')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                activeSection === 'resumes'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Active Resume State</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('profile')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                activeSection === 'profile'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Account & Security</span>
            </button>
          </div>

          {/* SECTION: Document Vault */}
          {activeSection === 'vault' && (
            <div className="space-y-4">
              {/* Upload Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3.5 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Cloud className="w-4 h-4 text-indigo-400" />
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                      Upload to Career Vault
                    </h3>
                  </div>
                  <span className="text-[10px] text-slate-400">PDF, DOCX, TXT (Max 15MB)</span>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={docCategory}
                    onChange={(e: any) => setDocCategory(e.target.value)}
                    className="bg-slate-950 border border-slate-800 text-slate-300 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="resume">Resume PDF/Doc</option>
                    <option value="cover_letter">Cover Letter</option>
                    <option value="certificate">Certification</option>
                    <option value="other">Portfolio / Other</option>
                  </select>

                  <label className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow-md shadow-indigo-600/20 cursor-pointer active:scale-95">
                    <Plus className="w-3.5 h-3.5" />
                    <span>{uploadingDoc ? 'Uploading...' : 'Choose File to Store'}</span>
                    <input
                      type="file"
                      accept=".pdf,.docx,.doc,.txt"
                      onChange={handleFileUpload}
                      disabled={uploadingDoc}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Document List */}
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3 shadow-md">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Your Stored Documents
                  </span>
                  <span className="text-[11px] text-slate-400">{documents.length} item(s)</span>
                </div>

                {documents.length === 0 ? (
                  <div className="py-8 text-center border border-dashed border-slate-800 rounded-2xl p-4 space-y-2">
                    <FolderOpen className="w-8 h-8 text-slate-600 mx-auto" />
                    <p className="text-xs text-slate-400 font-medium">No documents in your vault yet</p>
                    <p className="text-[11px] text-slate-500">
                      Upload your previous PDF resumes, cover letters, or degree certificates for safe cloud access.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="bg-slate-950 border border-slate-800/90 rounded-2xl p-3 flex items-center justify-between gap-3 hover:border-slate-700 transition"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-indigo-950/60 border border-indigo-800/40 flex items-center justify-center text-indigo-400 shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate max-w-[170px] sm:max-w-[240px]">
                              {doc.name}
                            </div>
                            <div className="text-[10px] text-slate-400 flex items-center gap-2 mt-0.5">
                              <span className="capitalize text-indigo-400 font-medium">{(doc.category || 'document').replace('_', ' ')}</span>
                              <span>•</span>
                              <span>{((doc.size || 0) / 1024).toFixed(1)} KB</span>
                              <span>•</span>
                              <span>{new Date(doc.created_at).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {doc.url && (
                            <a
                              href={doc.url}
                              target="_blank"
                              rel="noreferrer"
                              download={doc.name}
                              className="p-1.5 text-slate-400 hover:text-indigo-400 hover:bg-slate-800 rounded-lg transition"
                              title="Download File"
                            >
                              <Download className="w-4 h-4" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteDoc(doc.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition cursor-pointer"
                            title="Delete File"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SECTION: Active Resume Cloud State */}
          {activeSection === 'resumes' && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3.5 shadow-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Active Resume Cloud Backup
                </span>
                <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  Synced to Cloud
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">
                    {resume.personalInfo.fullName || 'Untitled Resume'}
                  </span>
                  <span className="text-[10px] text-indigo-400 font-mono">
                    Template: {resume.templateType || 'MODERN'}
                  </span>
                </div>
                <p className="text-[11.5px] text-slate-400">
                  {resume.personalInfo.professionalTitle || 'Professional Title'} • {resume.experiences.length} Experience item(s) • {resume.skills.length} Skill category(ies)
                </p>
                <div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={onSwitchToEditor}
                    className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold cursor-pointer"
                  >
                    Edit Resume in Builder →
                  </button>
                  <button
                    type="button"
                    onClick={handleSyncResume}
                    disabled={syncing}
                    className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 font-semibold cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${syncing ? 'animate-spin' : ''}`} />
                    <span>Backup Now</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: Account & Security */}
          {activeSection === 'profile' && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 shadow-md">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-400" />
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Account & Privacy Center</h3>
              </div>

              <div className="space-y-2.5 text-xs text-slate-300">
                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-slate-400 font-medium">Registered Account</div>
                    <div className="font-semibold text-white mt-0.5">{currentUser.email}</div>
                  </div>
                  <KeyRound className="w-4 h-4 text-slate-500" />
                </div>

                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-slate-400 font-medium">Security & Storage Protocol</div>
                    <div className="font-semibold text-white mt-0.5">256-Bit Encrypted Cloud Storage</div>
                  </div>
                  <Shield className="w-4 h-4 text-emerald-400" />
                </div>
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                disabled={loading}
                className="w-full py-3 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-2xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out of Account</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        /* PROFESSIONAL LOGIN & CREATE ACCOUNT HERO VIEW */
        <div className="space-y-5">
          {/* Main Hero Card */}
          <div className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Brand Header */}
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-300 text-xs font-semibold mb-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>ResumeForge Career Cloud</span>
              </div>
              <h2 className="text-xl font-extrabold text-white tracking-tight">
                {isSignUp ? 'Create Your Career Account' : 'Welcome Back to ResumeForge'}
              </h2>
              <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                {isSignUp
                  ? 'Join thousands of professionals creating ATS-optimized resumes with cloud backup.'
                  : 'Sign in to access your saved resumes, AI-tailored drafts, and document vault.'}
              </p>
            </div>

            {/* Google One-Tap / OAuth Button (Primary Action) */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleGoogleOAuth}
                disabled={loading}
                className="w-full py-3.5 px-4 bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs rounded-2xl shadow-lg shadow-black/20 transition active:scale-98 cursor-pointer flex items-center justify-center gap-3 border border-slate-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.4l3.7 2.9C6.5 7.4 9 5 12 5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.6 14.7c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L1.9 7.2C.7 9.6 0 12.3 0 15.2s.7 5.6 1.9 8l3.7-2.9z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.3L1.9 16.4C3.7 20.2 7.5 23.5 12 23.5z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              {/* Divider */}
              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-800"></div>
                <span className="flex-shrink mx-3 text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                  or with email & password
                </span>
                <div className="flex-grow border-t border-slate-800"></div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Work or Personal Email</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl pl-10 pr-3.5 py-3 text-xs text-white placeholder-slate-500 focus:outline-none transition shadow-inner"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Password</span>
                  <span className="text-[10px] text-slate-500">Min. 6 characters</span>
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl pl-10 pr-10 py-3 text-xs text-white placeholder-slate-500 focus:outline-none transition shadow-inner"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-bold text-xs rounded-2xl shadow-lg shadow-indigo-600/30 transition active:scale-98 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <span>
                  {loading
                    ? 'Authenticating...'
                    : isSignUp
                    ? 'Create Free Account'
                    : 'Sign In to ResumeForge'}
                </span>
              </button>
            </form>

            {/* Toggle Switch between Sign In / Sign Up */}
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setErrorMsg(null);
                }}
                className="text-xs text-slate-400 hover:text-indigo-300 transition cursor-pointer"
              >
                {isSignUp ? (
                  <span>
                    Already have an account? <strong className="text-indigo-400 underline">Sign In</strong>
                  </span>
                ) : (
                  <span>
                    Don't have an account yet? <strong className="text-indigo-400 underline">Create Free Account</strong>
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* WHY CREATE AN ACCOUNT? (VALUE PROPOSITIONS) */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-5 space-y-3.5 shadow-md">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                Why create a ResumeForge account?
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {/* Feature 1 */}
              <div className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-2xl space-y-1">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-xs">
                  <Cloud className="w-3.5 h-3.5" />
                  <span>Real-Time Cloud Auto-Save</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Never lose your customized bullet points, work history, or tailored resumes.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-2xl space-y-1">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Cross-Device Accessibility</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Seamlessly edit on your phone on the go and export high-res PDFs on your laptop.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-2xl space-y-1">
                <div className="flex items-center gap-2 text-purple-400 font-bold text-xs">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Unlimited Job Targeting</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Store custom drafts and track ATS keyword match scores for every job application.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="p-3 bg-slate-950/70 border border-slate-800/80 rounded-2xl space-y-1">
                <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Encrypted Document Vault</span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Store past PDF resumes, cover letters, and certificates securely with 256-bit SSL.
                </p>
              </div>
            </div>

            {/* Privacy & Trust Badge */}
            <div className="pt-2 border-t border-slate-800/60 flex items-center justify-center gap-2 text-[10.5px] text-slate-500 font-medium">
              <Shield className="w-3 h-3 text-emerald-400" />
              <span>100% Private & Secure • Your data is never shared or sold</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
