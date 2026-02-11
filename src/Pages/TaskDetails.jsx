import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, DollarSign, Users, Star, Send, Clock, ShieldCheck, Mail, User, Award } from 'lucide-react';
import { formatCategoryLabel } from '../data/defaultTasks';
import { fetchTaskById, getUserBidsCount, placeQuickBid, submitBidForTask } from '../services/taskService';
import LoadingSpinner from '../Components/LoadingSpinner';
import { formatPostedDate } from '../utils/formatters';
import { useAuthUser } from '../hooks/useAuthUser';
import { AuthContext } from '../Providers/AuthContext';
import { notifySuccess } from '../utils/notify';

const TaskDetails = () => {
  const { id } = useParams();
  const storedUser = useAuthUser();
  const auth = useContext(AuthContext);

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bidsCount, setBidsCount] = useState(() => getUserBidsCount());

  const [bidAmount, setBidAmount] = useState('');
  const [deliveryDays, setDeliveryDays] = useState('');
  const [proposal, setProposal] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const freelancerName =
    auth?.user?.displayName || storedUser?.displayName || storedUser?.name || 'Freelancer';
  const freelancerEmail = auth?.user?.email || storedUser?.email || '';

  useEffect(() => {
    let active = true;
    fetchTaskById(id).then((found) => {
      if (active) {
        setTask(found);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [id]);

  const handleQuickBid = async () => {
    if (!task) return;
    setSubmitting(true);
    const { nextBidsCount } = await placeQuickBid(task);
    setTask((prev) => (prev ? { ...prev, bids: (prev.bids || 0) + 1 } : prev));
    setBidsCount(nextBidsCount);
    setSubmitting(false);
    notifySuccess('Bid count incremented! Proposal recorded.');
  };

  const handleSubmitBid = async (e) => {
    e.preventDefault();
    if (!task || !bidAmount || !deliveryDays || !proposal.trim()) return;

    setSubmitting(true);
    const { nextBidsCount } = await submitBidForTask(task, {
      bidAmount,
      deliveryDays,
      proposal,
      freelancerName,
      freelancerEmail,
    });
    setTask((prev) => (prev ? { ...prev, bids: (prev.bids || 0) + 1 } : prev));
    setBidsCount(nextBidsCount);
    setSubmitting(false);
    notifySuccess('Proposal submitted successfully!');
    setBidAmount('');
    setDeliveryDays('');
    setProposal('');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <LoadingSpinner label="Loading project details..." />
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-10 text-center max-w-md w-full shadow-lg">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Task Not Found</h2>
          <p className="text-sm text-slate-500 mb-6">
            This project listing may have been removed or the link is invalid.
          </p>
          <Link
            to="/browse-tasks"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Browse Tasks
          </Link>
        </div>
      </div>
    );
  }

  const clientName = task.userName || task.client || 'Anonymous Client';
  const clientEmail = task.userEmail || task.buyer_email || 'client@kajkori.com';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-5 py-4">
          <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-300 font-bold text-sm">
            <Award className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>You bid for {bidsCount} opportunities.</span>
          </div>
          <button
            type="button"
            onClick={handleQuickBid}
            disabled={submitting}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition cursor-pointer shrink-0"
          >
            Bids ({task.bids || 0}) · Quick Bid
          </button>
        </div>

        <Link
          to="/browse-tasks"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-600 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to All Tasks
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-6 md:p-8 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                {formatCategoryLabel(task.category)}
              </span>
              <div className="flex items-center gap-1 text-amber-500 text-xs font-bold">
                <Star className="w-4 h-4 fill-amber-500" /> {task.clientRating || 5.0} Client Rating
              </div>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
              {task.title}
            </h1>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 whitespace-pre-line">
              {task.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 mb-6">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Budget</span>
                <span className="text-base font-extrabold text-emerald-600">{task.budget}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Deadline</span>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1 mt-0.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" /> {task.deadline || task.duration}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Total Bids</span>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1 mt-0.5">
                  <Users className="w-3.5 h-3.5 text-slate-400" /> {task.bids || 0} bids
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-700 mb-6 text-xs">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <User className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Posted by: <strong className="text-slate-900 dark:text-white">{clientName}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">{clientEmail}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Duration: <strong className="text-slate-800 dark:text-slate-100">{task.duration || 'Flexible'}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Status: <strong className="text-emerald-600 uppercase">{task.status || 'open'}</strong></span>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {(task.skills || []).map((skill) => (
                  <span key={skill} className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Posted on <strong className="text-slate-700 dark:text-slate-200">{formatPostedDate(task.createdAt)}</strong>
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
                <ShieldCheck className="w-4 h-4" /> Escrow Protected
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-6 md:p-8 shadow-xl">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mb-1">Submit Your Proposal</h2>
            <p className="text-xs text-slate-500 mb-6">Send a competitive bid and cover letter directly to the client.</p>

            <form onSubmit={handleSubmitBid} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Bid Amount (USD)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="number"
                    min={10}
                    required
                    placeholder="e.g., 650"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Delivery Time
                </label>
                <select
                  required
                  value={deliveryDays}
                  onChange={(e) => setDeliveryDays(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="">Select duration...</option>
                  <option value="1 day">1 Day</option>
                  <option value="3 days">3 Days</option>
                  <option value="1 week">1 Week</option>
                  <option value="2 weeks">2 Weeks</option>
                  <option value="1 month">1 Month</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Cover Letter
                </label>
                <textarea
                  required
                  rows={4}
                  maxLength={500}
                  placeholder="Describe your relevant experience and approach..."
                  value={proposal}
                  onChange={(e) => setProposal(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 text-xs font-semibold resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-100 cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Submit Bid'} <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
