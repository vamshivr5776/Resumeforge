import React from 'react';
import { CertificationItem } from '../../types/resume';
import { Award, Plus, Trash2 } from 'lucide-react';

interface Props {
  certifications: CertificationItem[];
  onChange: (certs: CertificationItem[]) => void;
}

export const CertificationsForm: React.FC<Props> = ({ certifications, onChange }) => {
  const handleAdd = () => {
    const newCert: CertificationItem = {
      id: `cert-${Date.now()}`,
      name: '',
      issuingOrg: '',
      issueDate: '',
      credentialId: '',
      credentialUrl: '',
    };
    onChange([...certifications, newCert]);
  };

  const handleRemove = (id: string) => {
    onChange(certifications.filter((c) => c.id !== id));
  };

  const handleUpdate = (id: string, updated: Partial<CertificationItem>) => {
    onChange(
      certifications.map((c) => (c.id === id ? { ...c, ...updated } : c))
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-sm text-white">Certifications & Licenses</h3>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Certification</span>
        </button>
      </div>

      {certifications.length === 0 ? (
        <div className="text-center py-6 text-slate-500 text-xs italic">
          No certifications listed.
        </div>
      ) : (
        <div className="space-y-4">
          {certifications.map((cert, idx) => (
            <div key={cert.id} className="bg-slate-950/60 border border-slate-800/90 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400">Certification #{idx + 1}</span>
                <button
                  onClick={() => handleRemove(cert.id)}
                  className="text-rose-400 hover:text-rose-300 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Certification Name</label>
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) => handleUpdate(cert.id, { name: e.target.value })}
                    placeholder="e.g. AWS Certified Solutions Architect"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Issuing Authority</label>
                  <input
                    type="text"
                    value={cert.issuingOrg}
                    onChange={(e) => handleUpdate(cert.id, { issuingOrg: e.target.value })}
                    placeholder="e.g. Amazon Web Services"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Issue Date</label>
                  <input
                    type="text"
                    value={cert.issueDate}
                    onChange={(e) => handleUpdate(cert.id, { issueDate: e.target.value })}
                    placeholder="e.g. Dec 2024"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Credential ID (Optional)</label>
                  <input
                    type="text"
                    value={cert.credentialId}
                    onChange={(e) => handleUpdate(cert.id, { credentialId: e.target.value })}
                    placeholder="e.g. AWS-98234"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
