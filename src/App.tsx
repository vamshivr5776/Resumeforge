import React, { useState, useEffect } from 'react';
import { ResumeProfile, ResumeTemplateType, TemplateCatalogItem } from './types/resume';
import { alexMorganResume } from './data/demoData';
import { MobileHeader } from './components/Mobile/MobileHeader';
import { MobileBottomNav, MobileTab } from './components/Mobile/MobileBottomNav';
import { MobileEditorView } from './components/Mobile/MobileEditorView';
import { MobilePreviewView } from './components/Mobile/MobilePreviewView';
import { MobileATSView } from './components/Mobile/MobileATSView';
import { MobileCopilotView } from './components/Mobile/MobileCopilotView';
import { MobileSettingsView } from './components/Mobile/MobileSettingsView';
import { MobileAccountView } from './components/Mobile/MobileAccountView';
import { MobileFrame } from './components/Mobile/MobileFrame';
import { TemplateRenderer } from './components/Preview/TemplateRenderer';
import { JobTargetModal } from './components/ATS/JobTargetModal';
import { ImportExportModal } from './components/Modals/ImportExportModal';
import { ShareModal } from './components/Modals/ShareModal';
import { AuthModal } from './components/Auth/AuthModal';
import { TemplateGalleryModal } from './components/Templates/TemplateGalleryModal';
import { calculateATSHealth } from './services/aiService';
import { getCurrentUser, subscribeToAuthChanges } from './services/supabaseClient';

export function App() {
  const [resume, setResume] = useState<ResumeProfile>(() => {
    try {
      const saved = localStorage.getItem('resumeforge_active_profile');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to parse local resume profile:', e);
    }
    return alexMorganResume;
  });

  const [currentUser, setCurrentUser] = useState<any>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<MobileTab>('editor');
  const [isImportExportOpen, setIsImportExportOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isJobTargetOpen, setIsJobTargetOpen] = useState(false);
  const [isTemplateGalleryOpen, setIsTemplateGalleryOpen] = useState(false);
  const [isDeviceFrameMode, setIsDeviceFrameMode] = useState(false);

  useEffect(() => {
    // Check initial user
    getCurrentUser().then((u) => {
      if (u) setCurrentUser(u);
      else setIsAuthOpen(true);
    });

    const unsubscribe = subscribeToAuthChanges((u) => {
      setCurrentUser(u);
      // show login when there is no user, hide when user signs in
      if (u) setIsAuthOpen(false);
      else setIsAuthOpen(true);
    });

    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('resumeforge_active_profile', JSON.stringify(resume));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, [resume]);

  const handleChangeTemplate = (templateType: ResumeTemplateType) => {
    setResume((prev) => ({
      ...prev,
      templateType,
      styling: {
        accentColor: prev.styling?.accentColor || '#4f46e5',
        fontFamily: prev.styling?.fontFamily || 'sans',
        spacing: prev.styling?.spacing || 'standard',
        headerStyle: prev.styling?.headerStyle || 'standard',
        dividerStyle: prev.styling?.dividerStyle || 'line',
        layout: templateType,
        showIcons: prev.styling?.showIcons ?? true,
      },
    }));
  };

  const handleSelectTemplateItem = (item: TemplateCatalogItem) => {
    setResume((prev) => ({
      ...prev,
      templateId: item.id,
      templateType: item.layout,
      styling: {
        accentColor: item.accentColor,
        fontFamily: item.fontFamily,
        spacing: item.spacing,
        headerStyle: item.headerStyle,
        dividerStyle: item.dividerStyle,
        layout: item.layout,
        showIcons: true,
      },
    }));
  };

  const health = calculateATSHealth(resume);

  return (
    <>
      {/* Permanent Unscaled Resume Sheet for 300DPI PDF & Native Printing */}
      <div
        id="resume-export-container"
        className="fixed -left-[99999px] top-0 w-[820px] pointer-events-none opacity-0 select-none z-[-100] print:static print:left-0 print:opacity-100 print:pointer-events-auto print:w-full print:z-auto"
        aria-hidden="true"
      >
        <div id="resume-export-document" className="w-[820px] bg-white text-slate-900">
          <TemplateRenderer resume={resume} />
        </div>
      </div>

      { !currentUser ? (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950 text-slate-100">
          <div className="w-full max-w-md">
            <h1 className="text-2xl font-bold mb-4">Welcome — please sign in to ResumeForge</h1>
            <AuthModal
              isOpen={true}
              onClose={() => setIsAuthOpen(false)}
              currentUser={currentUser}
              onUserChange={(u) => { setCurrentUser(u); setIsAuthOpen(false); }}
              resume={resume}
            />
          </div>
        </div>
      ) : (
        <MobileFrame isDeviceFrameMode={isDeviceFrameMode}>
        {/* Mobile App Header */}
        <MobileHeader
          resume={resume}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          onOpenShare={() => setIsShareOpen(true)}
          onOpenImportExport={() => setIsImportExportOpen(true)}
          isDeviceFrameMode={isDeviceFrameMode}
          onToggleDeviceFrame={() => setIsDeviceFrameMode((prev) => !prev)}
          currentUser={currentUser}
          onOpenAuth={() => setActiveTab('account')}
          onOpenTemplateGallery={() => setIsTemplateGalleryOpen(true)}
        />

        {/* Primary Mobile Screen Viewports */}
        <main className="flex-1 p-3.5 sm:p-4 overflow-y-auto">
          {activeTab === 'editor' && (
            <MobileEditorView
              resume={resume}
              onUpdateResume={setResume}
              onOpenCopilot={() => setActiveTab('copilot')}
              onSwitchToPreview={() => setActiveTab('preview')}
            />
          )}

          {activeTab === 'preview' && (
            <MobilePreviewView
              resume={resume}
              onChangeTemplate={handleChangeTemplate}
              onOpenCopilot={() => setActiveTab('copilot')}
              onOpenShare={() => setIsShareOpen(true)}
              onOpenTemplateGallery={() => setIsTemplateGalleryOpen(true)}
            />
          )}

          {activeTab === 'ats' && (
            <MobileATSView
              resume={resume}
              onUpdateResume={setResume}
              onOpenCopilot={() => setActiveTab('copilot')}
              onOpenJobTargetModal={() => setIsJobTargetOpen(true)}
            />
          )}

          {activeTab === 'copilot' && (
            <MobileCopilotView
              resume={resume}
              onUpdateResume={setResume}
            />
          )}

          {activeTab === 'settings' && (
            <MobileSettingsView
              resume={resume}
              onChangeTemplate={handleChangeTemplate}
              onImportResume={setResume}
              onOpenShare={() => setIsShareOpen(true)}
              onOpenImportExport={() => setIsImportExportOpen(true)}
              currentUser={currentUser}
              onOpenAuth={() => setActiveTab('account')}
              onOpenTemplateGallery={() => setIsTemplateGalleryOpen(true)}
            />
          )}

          {activeTab === 'account' && (
            <MobileAccountView
              currentUser={currentUser}
              onUserChange={setCurrentUser}
              resume={resume}
              onSwitchToEditor={() => setActiveTab('editor')}
            />
          )}
        </main>

        {/* Mobile Bottom Docked Navigation Bar */}
        <MobileBottomNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          atsScore={health.overallScore}
          currentUser={currentUser}
        />

        {/* 100+ Templates Library Modal */}
        <TemplateGalleryModal
          isOpen={isTemplateGalleryOpen}
          onClose={() => setIsTemplateGalleryOpen(false)}
          resume={resume}
          onSelectTemplate={handleSelectTemplateItem}
        />

        {/* Global Action Modals */}
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          currentUser={currentUser}
          onUserChange={setCurrentUser}
          resume={resume}
        />

        <JobTargetModal
          isOpen={isJobTargetOpen}
          onClose={() => setIsJobTargetOpen(false)}
          jobTarget={resume.jobTarget}
          onSaveJobTarget={(jobTarget) => setResume((prev) => ({ ...prev, jobTarget }))}
        />

        <ImportExportModal
          isOpen={isImportExportOpen}
          onClose={() => setIsImportExportOpen(false)}
          resume={resume}
          onImportResume={setResume}
        />

        <ShareModal
          isOpen={isShareOpen}
          onClose={() => setIsShareOpen(false)}
          resume={resume}
        />
      </MobileFrame>
      ) }
    </>
  );
}

export default App;
