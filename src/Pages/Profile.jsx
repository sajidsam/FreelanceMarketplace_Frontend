import React, { useState } from "react";
import { User, Mail, Briefcase, FolderKanban, CheckCircle2, Save } from "lucide-react";
import { getLocalBids, getLocalTasks } from "../services/taskService";
import { getInitials } from "../utils/formatters";

const readUser = () => {
  try {
    const raw = localStorage.getItem("kajkori_user");
    return raw ? JSON.parse(raw) : { name: "Freelancer", email: "user@kajkori.com" };
  } catch {
    return { name: "Freelancer", email: "user@kajkori.com" };
  }
};

const Profile = () => {
  const [user, setUser] = useState(readUser);
  const [displayName, setDisplayName] = useState(() => readUser().name || "");
  const [headline, setHeadline] = useState(() => readUser().headline || "Full-Stack Builder & Consultant");
  const [saved, setSaved] = useState(false);

  const tasksCount = getLocalTasks().length;
  const bidsCount = getLocalBids().length;

  const handleSave = (e) => {
    e.preventDefault();
    if (!displayName.trim()) return;
    const updated = {
      ...user,
      name: displayName.trim(),
      headline: headline.trim(),
    };
    localStorage.setItem("kajkori_user", JSON.stringify(updated));
    window.dispatchEvent(new Event("auth-change"));
    setUser(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl border border-slate-200/60 p-6 md:p-8 shadow-xl shadow-slate-100/50 mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400" />
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 border border-emerald-200 text-emerald-700 flex items-center justify-center text-2xl font-extrabold">
              {getInitials(user.name)}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">{user.name}</h1>
              <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" /> {user.email}
              </p>
              <p className="text-xs font-semibold text-emerald-600 mt-1">{headline}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-100">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Workspace Tasks</span>
                <p className="text-xl font-extrabold text-slate-800 mt-0.5">{tasksCount}</p>
              </div>
              <Briefcase className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Submitted Bids</span>
                <p className="text-xl font-extrabold text-slate-800 mt-0.5">{bidsCount}</p>
              </div>
              <FolderKanban className="w-5 h-5 text-indigo-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200/60 p-6 md:p-8 shadow-xl shadow-slate-100/50">
          <h2 className="text-lg font-extrabold text-slate-900 mb-1">Profile Settings</h2>
          <p className="text-xs text-slate-500 mb-6">Update how your name and professional headline appear across KajKori.</p>

          {saved && (
            <div className="mb-5 flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Profile changes saved.
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Display Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-sm font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Professional Headline
              </label>
              <input
                type="text"
                maxLength={80}
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-sm font-medium focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
