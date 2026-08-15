import React from 'react';
import { PersonalInfo } from '../../types/resume';
import { User, Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

interface Props {
  data: PersonalInfo;
  onChange: (data: PersonalInfo) => void;
}

export const PersonalInfoForm: React.FC<Props> = ({ data, onChange }) => {
  const updateField = (field: keyof PersonalInfo, value: string) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <User className="w-5 h-5 text-indigo-400" />
        <h3 className="font-bold text-sm text-white">Contact & Personal Details</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
        <div>
          <label className="text-slate-300 font-medium block mb-1">Full Name</label>
          <input
            type="text"
            value={data.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="e.g. Alex Morgan"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="text-slate-300 font-medium block mb-1">Professional Headline / Title</label>
          <input
            type="text"
            value={data.professionalTitle}
            onChange={(e) => updateField('professionalTitle', e.target.value)}
            placeholder="e.g. Full-Stack Software Engineer"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
            <Mail className="w-3.5 h-3.5 text-indigo-400" /> Email Address
          </label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="e.g. alex.morgan@email.com"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
            <Phone className="w-3.5 h-3.5 text-indigo-400" /> Phone Number
          </label>
          <input
            type="text"
            value={data.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="e.g. +1 (555) 234-5678"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-indigo-400" /> Location (City, State / Country)
          </label>
          <input
            type="text"
            value={data.location}
            onChange={(e) => updateField('location', e.target.value)}
            placeholder="e.g. San Francisco, CA"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
            <Linkedin className="w-3.5 h-3.5 text-indigo-400" /> LinkedIn URL / Username
          </label>
          <input
            type="text"
            value={data.linkedin}
            onChange={(e) => updateField('linkedin', e.target.value)}
            placeholder="e.g. linkedin.com/in/alexmorgan"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
            <Github className="w-3.5 h-3.5 text-indigo-400" /> GitHub Profile
          </label>
          <input
            type="text"
            value={data.github}
            onChange={(e) => updateField('github', e.target.value)}
            placeholder="e.g. github.com/alexmorgan"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div>
          <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-indigo-400" /> Portfolio / Website
          </label>
          <input
            type="text"
            value={data.portfolio}
            onChange={(e) => updateField('portfolio', e.target.value)}
            placeholder="e.g. alexmorgan.tech"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>
    </div>
  );
};
