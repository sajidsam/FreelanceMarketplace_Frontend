import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Calendar, DollarSign, Layers, Eye, Send, CheckCircle, HelpCircle, User, Mail } from 'lucide-react';
import { createTask } from '../services/taskService';
import { useAuthUser } from '../hooks/useAuthUser';
import { AuthContext } from '../Providers/AuthContext';
import { notifyError, notifySuccess } from '../utils/notify';

const TASK_CATEGORIES = [
  "Web Development",
  "Design",
  "Writing",
  "Marketing",
  "Data & Analytics",
  "Mobile Development",
];

const AddTask = () => {
  const navigate = useNavigate();
  const storedUser = useAuthUser();
  const auth = useContext(AuthContext);

  const userName =
    auth?.user?.displayName ||
    storedUser?.displayName ||
    storedUser?.name ||
    "KajKori Member";
  const userEmail = auth?.user?.email || storedUser?.email || "";

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [budget, setBudget] = useState("");
  const [duration, setDuration] = useState("1 week");
  const [skillsText, setSkillsText] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handlePostTask = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !deadline || !budget) {
      notifyError("Please fill in Title, Description, Deadline, and Budget.");
      return;
    }

    if (Number(budget) < 1) {
      notifyError("Budget must be at least $1.");
      return;
    }

    setIsSubmitting(true);

    const skillsArray = skillsText
      ? skillsText.split(',').map((s) => s.trim()).filter((s) => s.length > 0)
      : [category, 'Freelance'];

    await createTask({
      title: title.trim(),
      category,
      description: description.trim(),
      budget: `$${budget}`,
      duration,
      deadline,
      client: userName,
      userName,
      buyer_email: userEmail,
      userEmail,
      clientRating: 5.0,
      skills: skillsArray,
    });

    setIsSubmitting(false);
    setShowSuccess(true);
    notifySuccess("Task added successfully!");

    setTitle("");
    setDescription("");
    setDeadline("");
    setBudget("");
    setSkillsText("");

    setTimeout(() => {
      navigate('/my-tasks');
    }, 1500);
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-400/5 blur-3xl -z-10 animate-glow" />
      <div className="absolute bottom-[10%] left-[-15%] w-[50%] h-[50%] rounded-full bg-indigo-400/5 blur-3xl -z-10 animate-glow" />

      <div className="max-w-6xl mx-auto">
        <div className="mb-10 text-center md:text-left">
          <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Project Creator Studio
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Add a New Task
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Provide details about your project to attract competitive bids from professional freelancers.
          </p>
        </div>

        {showSuccess ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-12 text-center shadow-xl max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Task Added Successfully!</h2>
            <p className="text-slate-500 mb-6">
              Your task has been saved to the database. Redirecting you to My Posted Tasks...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-6 md:p-8 shadow-xl">
              <form onSubmit={handlePostTask} className="space-y-5">
                <div>
                  <label htmlFor="title" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                    Task Title
                  </label>
                  <input
                    type="text"
                    id="title"
                    required
                    maxLength={80}
                    placeholder="e.g., Build a responsive React & Tailwind landing page"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 text-sm font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="category" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                      Category
                    </label>
                    <div className="relative">
                      <Layers className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      <select
                        id="category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 font-medium focus:outline-none focus:border-emerald-500 text-sm cursor-pointer"
                      >
                        {TASK_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="deadline" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                      Deadline
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      <input
                        type="date"
                        id="deadline"
                        required
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 focus:outline-none focus:border-emerald-500 text-sm font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="budget" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                      Budget (USD)
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="number"
                        id="budget"
                        min={1}
                        required
                        placeholder="e.g., 500"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="duration" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                      Estimated Duration
                    </label>
                    <select
                      id="duration"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 font-medium focus:outline-none focus:border-emerald-500 text-sm cursor-pointer"
                    >
                      <option value="3 days">3 Days</option>
                      <option value="1 week">1 Week</option>
                      <option value="2 weeks">2 Weeks</option>
                      <option value="1 month">1 Month</option>
                      <option value="3 months">3 Months+</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="userName" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                      User Name (Read Only)
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        id="userName"
                        value={userName}
                        readOnly
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 text-sm font-semibold cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="userEmail" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                      User Email (Read Only)
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="email"
                        id="userEmail"
                        value={userEmail}
                        readOnly
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 text-sm font-semibold cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label htmlFor="skills" className="block text-xs font-bold uppercase text-slate-500 tracking-wider">
                      Required Skills
                    </label>
                    <span className="text-[10px] text-slate-400">Comma-separated</span>
                  </div>
                  <input
                    type="text"
                    id="skills"
                    placeholder="e.g., React, Tailwind CSS, Node.js"
                    value={skillsText}
                    onChange={(e) => setSkillsText(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 text-sm font-medium"
                  />
                </div>

                <div>
                  <label htmlFor="desc" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                    Description (What needs to be done)
                  </label>
                  <textarea
                    id="desc"
                    required
                    rows={5}
                    placeholder="Detail the deliverables, technical guidelines, and expectations..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 text-sm font-medium resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-700/60 text-white font-bold text-sm transition-all shadow-lg shadow-emerald-100 cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    "Adding Task..."
                  ) : (
                    <>
                      Add <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 pl-1">
                <Eye className="w-4 h-4" />
                Live Card Preview
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-6 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-400" />
                <div className="flex justify-between items-start gap-4 mb-4">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
                    {category}
                  </span>
                  <div className="text-[11px] text-slate-400 font-semibold">
                    Posted by <span className="text-slate-700 dark:text-slate-200 font-bold">{userName}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug mb-2 truncate">
                  {title || "Untitled Task Listing"}
                </h3>

                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed mb-5">
                  {description || "Describe what needs to be done so freelancers can review your requirements before placing a bid."}
                </p>

                <div className="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 mb-5">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block">Budget</span>
                    <span className="text-sm font-extrabold text-emerald-600">
                      {budget ? `$${budget}` : "TBD"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block">Deadline</span>
                    <span className="text-sm font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> {deadline || duration}
                    </span>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider block mb-1.5">Required Skills</span>
                  <div className="flex flex-wrap gap-1">
                    {skillsText ? (
                      skillsText.split(',').map((skill, index) => {
                        const trimmed = skill.trim();
                        if (!trimmed) return null;
                        return (
                          <span key={index} className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-medium">
                            {trimmed}
                          </span>
                        );
                      })
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 text-[10px]">{category}</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-slate-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl border border-indigo-100/50 dark:border-slate-700 p-5 mt-6">
                <h4 className="text-xs font-bold text-indigo-950 dark:text-indigo-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-indigo-500" /> Posting Guidelines
                </h4>
                <ul className="space-y-1.5 text-xs text-indigo-900/80 dark:text-slate-300 leading-relaxed list-disc list-inside">
                  <li>Include clear project milestones and deliverables.</li>
                  <li>Pick a realistic deadline and budget.</li>
                  <li>Your name and email are attached automatically as read-only.</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddTask;
