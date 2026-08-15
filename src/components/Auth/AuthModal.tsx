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
  X,
  Lock,
  Mail,
  User,
  Cloud,
  UploadCloud,
  FileText,
  Trash2,
  Download,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Eye,
  EyeOff,
  LogOut,
  FolderOpen,
  Plus,
  Shield,
  Award,
  Smartphone,
  Zap,
  Check,
  RefreshCw,
  KeyRound,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentUser: any;
  onUserChange: (user: any) => void;
  resume: ResumeProfile;
  onLoadResume?: (resume: ResumeProfile) => void;
}

export const AuthModal: React.FC<Props> = ({
  isOpen,
  onClose,
  currentUser,
  onUserChange,
  resume,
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

  // Stored Documents
  const [activeTab, setActiveTab] = useState<'account' | 'documents' | 'security'>('account');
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

  if (!isOpen) return null;

  const handleSubmitAuth = async (e: React.FormEvent) => {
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
      setSuccessMsg('Signed out successfully.');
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
        setTimeout(() => setSuccessMsg(null), 3000);
      } else {
        setErrorMsg(res.error || 'Failed to sync to cloud.');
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
        setSuccessMsg(`"${file.name}" saved to your document vault!`);
        setTimeout(() => setSuccessMsg(null), 3000);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Upload error');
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/95 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <span>ResumeForge Account</span>
                {currentUser && (
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                    Pro Cloud
                  </span>
                )}
              </h2>
              <p className="text-[11px] text-slate-400">
                {currentUser
                  ? currentUser.email
                  : 'Access your saved resumes, cloud backups, and document vault'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          {/* Notifications */}
          {errorMsg && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-2xl flex items-start gap-2.5 text-rose-300 text-xs shadow-md animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <div className="flex-1 font-medium">{errorMsg}</div>
            </div>
          )}

          {successMsg && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-start gap-2.5 text-emerald-300 text-xs shadow-md animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
              <div className="flex-1 font-medium">{successMsg}</div>
            </div>
          )}

          {currentUser ? (
            /* Logged In User State */
            <div className="space-y-4">
              {/* Executive Header Card */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 border border-indigo-400/30 flex items-center justify-center text-white font-bold text-sm shadow-md">
                      {currentUser.email?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span>{currentUser.email}</span>
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded font-mono">
                          Active
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Last Backup: <span className="text-slate-300">{lastSyncTime}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSyncResume}
                    disabled={syncing}
                    className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-md shadow-indigo-600/30 transition active:scale-95 cursor-pointer disabled:opacity-50"
                  >
                    <UploadCloud className={`w-3.5 h-3.5 ${syncing ? 'animate-bounce' : ''}`} />
                    <span>{syncing ? 'Saving...' : 'Sync Resume'}</span>
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('account')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'account'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume Cloud State</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('documents')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'documents'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <FolderOpen className="w-3.5 h-3.5" />
                  <span>Document Vault ({documents.length})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('security')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'security'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Security</span>
                </button>
              </div>

              {/* Tab 1: Resume State */}
              {activeTab === 'account' && (
                <div className="space-y-3">
                  <div className="bg-slate-950/70 border border-slate-800 p-3.5 rounded-2xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">
                        {resume.personalInfo.fullName || 'Untitled Resume'}
                      </span>
                      <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                        <Check className="w-3 h-3" /> Auto-Synced
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">
                      {resume.personalInfo.professionalTitle || 'Professional Profile'} • {resume.experiences.length} Experience items • {resume.skills.length} Skills
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 2: Document Vault */}
              {activeTab === 'documents' && (
                <div className="space-y-3">
                  {/* Upload */}
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center gap-2">
                    <select
                      value={docCategory}
                      onChange={(e: any) => setDocCategory(e.target.value)}
                      className="bg-slate-900 border border-slate-800 text-slate-300 rounded-xl px-2.5 py-1.5 text-xs focus:outline-none"
                    >
                      <option value="resume">Resume PDF</option>
                      <option value="cover_letter">Cover Letter</option>
                      <option value="certificate">Certification</option>
                      <option value="other">Other</option>
                    </select>

                    <label className="flex-1 flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer">
                      <Plus className="w-3.5 h-3.5" />
                      <span>{uploadingDoc ? 'Uploading...' : 'Upload File'}</span>
                      <input
                        type="file"
                        accept=".pdf,.docx,.doc,.txt"
                        onChange={handleFileUpload}
                        disabled={uploadingDoc}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* List */}
                  {documents.length === 0 ? (
                    <div className="py-6 text-center border border-dashed border-slate-800 rounded-2xl p-4">
                      <p className="text-xs text-slate-400">No documents stored in vault yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {documents.map((doc) => (
                        <div
                          key={doc.id}
                          className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-white truncate max-w-[200px]">
                                {doc.name}
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {((doc.size || 0) / 1024).toFixed(1)} KB • {doc.category || 'document'}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {doc.url && (
                              <a
                                href={doc.url}
                                target="_blank"
                                rel="noreferrer"
                                download={doc.name}
                                className="p-1 text-slate-400 hover:text-white"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDeleteDoc(doc.id)}
                              className="p-1 text-slate-400 hover:text-rose-400 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Tab 3: Security */}
              {activeTab === 'security' && (
                <div className="space-y-3">
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1 text-xs">
                    <div className="text-slate-400">Email Address</div>
                    <div className="font-bold text-white">{currentUser.email}</div>
                  </div>
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1 text-xs">
                    <div className="text-slate-400">Security Encryption</div>
                    <div className="font-bold text-emerald-400">256-Bit SSL Protected</div>
                  </div>
                </div>
              )}

              {/* Sign Out Button */}
              <button
                type="button"
                onClick={handleSignOut}
                disabled={loading}
                className="w-full py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-center gap-2"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out of Account</span>
              </button>
            </div>
          ) : (
            /* Login & Sign Up Form */
            <div className="space-y-4">
              {/* Google Button */}
              <button
                type="button"
                onClick={handleGoogleOAuth}
                disabled={loading}
                className="w-full py-3 bg-white hover:bg-slate-100 text-slate-900 font-bold text-xs rounded-2xl shadow-md transition active:scale-98 cursor-pointer flex items-center justify-center gap-2.5 border border-slate-200"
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

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-slate-800"></div>
                <span className="flex-shrink mx-3 text-[10.5px] text-slate-500 uppercase tracking-wider">
                  or with email
                </span>
                <div className="flex-grow border-t border-slate-800"></div>
              </div>

              <form onSubmit={handleSubmitAuth} className="space-y-3.5">
                {/* Email field */}
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-300">Work or Personal Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl pl-10 pr-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition"
                    />
                  </div>
                </div>

                {/* Password field */}
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-300 flex items-center justify-between">
                    <span>Password</span>
                    <span className="text-[10px] text-slate-500">Min. 6 chars</span>
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 text-white font-bold text-xs rounded-2xl shadow-lg shadow-indigo-600/30 transition active:scale-98 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <span>{loading ? 'Authenticating...' : isSignUp ? 'Create Free Account' : 'Sign In to ResumeForge'}</span>
                </button>
              </form>

              {/* Toggle switch */}
              <div className="text-center pt-1">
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
                      Don't have an account? <strong className="text-indigo-400 underline">Create Account</strong>
                    </span>
                  )}
                </button>
              </div>

              {/* Benefits */}
              <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-[10.5px] text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Real-time Cloud Auto-Save</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Cross-Device Resume Sync</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Document & PDF Vault</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>256-bit SSL Privacy</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
