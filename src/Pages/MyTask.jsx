import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, Clock, DollarSign, Users, Trash2, Pencil, Eye, PlusCircle, X } from 'lucide-react';
import { Tooltip } from 'react-tooltip';
import {
  fetchMyPostedTasks,
  deleteTaskById,
  getLocalBids,
  withdrawBid,
  fetchTaskBids,
} from '../services/taskService';
import { useAuthUser } from '../hooks/useAuthUser';
import { AuthContext } from '../Providers/AuthContext';
import { formatCategoryLabel } from '../data/defaultTasks';
import { confirmDeleteDialog, notifySuccess } from '../utils/notify';
import LoadingSpinner from '../Components/LoadingSpinner';

const MyTask = () => {
  const storedUser = useAuthUser();
  const auth = useContext(AuthContext);

  const userEmail = auth?.user?.email || storedUser?.email || '';
  const userName =
    auth?.user?.displayName || storedUser?.displayName || storedUser?.name || 'User';

  const [activeTab, setActiveTab] = useState('posted');
  const [myTasks, setMyTasks] = useState([]);
  const [myBids, setMyBids] = useState(() => getLocalBids());
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBidsTask, setSelectedBidsTask] = useState(null);
  const [taskBidsList, setTaskBidsList] = useState([]);
  const [loadingBids, setLoadingBids] = useState(false);

  const handleOpenBidsModal = async (task) => {
    setSelectedBidsTask(task);
    setLoadingBids(true);
    const bids = await fetchTaskBids(task.id);
    setTaskBidsList(bids);
    setLoadingBids(false);
  };

  useEffect(() => {
    let active = true;
    fetchMyPostedTasks(userEmail).then((tasks) => {
      if (active) {
        setMyTasks(tasks);
        setIsLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [userEmail]);

  const handleDeleteTask = async (task) => {
    const confirmed = await confirmDeleteDialog(
      'Delete Posted Task?',
      `Are you sure you want to delete "${task.title}"?`
    );
    if (!confirmed) return;

    await deleteTaskById(task.id);
    setMyTasks((prev) => prev.filter((t) => String(t.id) !== String(task.id)));
    notifySuccess('Task deleted from database.');
  };

  const handleWithdrawBid = (bidId) => {
    const { updatedBids } = withdrawBid(bidId);
    setMyBids(updatedBids);
    notifySuccess('Proposal withdrawn.');
  };

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-6 md:p-8 shadow-xl mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500" />
          <div>
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              My Posted Tasks & Workspace
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Signed in as <span className="font-bold text-slate-700 dark:text-slate-200">{userName}</span> ({userEmail})
            </p>
          </div>
          <Link
            to="/add-task"
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-sm"
          >
            <PlusCircle className="w-4 h-4" /> Add New Task
          </Link>
        </div>

        <div className="flex border-b border-slate-200 dark:border-slate-800 mb-8 gap-6">
          <button
            type="button"
            onClick={() => setActiveTab('posted')}
            className={`pb-4 px-1 text-sm font-bold transition-all relative cursor-pointer ${
              activeTab === 'posted'
                ? 'text-emerald-600'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            My Posted Tasks ({myTasks.length})
            {activeTab === 'posted' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-full" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('bids')}
            className={`pb-4 px-1 text-sm font-bold transition-all relative cursor-pointer ${
              activeTab === 'bids'
                ? 'text-emerald-600'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            My Submitted Bids ({myBids.length})
            {activeTab === 'bids' && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-full" />
            )}
          </button>
        </div>

        {activeTab === 'posted' ? (
          isLoading ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-16">
              <LoadingSpinner label="Loading your posted tasks..." />
            </div>
          ) : myTasks.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-16 text-center shadow-xl">
              <FolderKanban className="w-10 h-10 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                No Posted Tasks Found
              </h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
                You haven&apos;t posted any tasks under {userEmail || 'your account'} yet.
              </p>
              <Link
                to="/add-task"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition inline-block"
              >
                Post Your First Task
              </Link>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200/60 dark:border-slate-800 text-[11px] uppercase font-bold text-slate-500 tracking-wider">
                      <th className="px-6 py-4">Task Title</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Deadline</th>
                      <th className="px-6 py-4">Budget</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                    {myTasks.map((task) => (
                      <tr key={task.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition">
                        <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-100">
                          <Link to={`/tasks/${task.id}`} className="hover:text-emerald-600 transition">
                            {task.title}
                          </Link>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                            {formatCategoryLabel(task.category)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-medium whitespace-nowrap">
                          {task.deadline || task.duration || 'TBD'}
                        </td>
                        <td className="px-6 py-4 font-extrabold text-emerald-600 whitespace-nowrap">
                          {task.budget}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              to={`/update-task/${task.id}`}
                              data-tooltip-id="task-actions-tooltip"
                              data-tooltip-content="Edit this posted task"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                            >
                              <Pencil className="w-3.5 h-3.5" /> Update
                            </Link>
                            <button
                              type="button"
                              onClick={() => handleDeleteTask(task)}
                              data-tooltip-id="task-actions-tooltip"
                              data-tooltip-content="Delete this task permanently"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenBidsModal(task)}
                              data-tooltip-id="task-actions-tooltip"
                              data-tooltip-content="View submitted bids on this task"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" /> Bids ({task.bids || 0})
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )
        ) : myBids.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-16 text-center shadow-xl">
            <DollarSign className="w-10 h-10 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">No Active Proposals</h3>
            <p className="text-slate-500 text-sm max-w-sm mx-auto mb-6">
              You haven&apos;t placed any bids yet. Explore active tasks to submit a proposal!
            </p>
            <Link
              to="/browse-tasks"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition inline-block"
            >
              Browse Tasks
            </Link>
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/60 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200/60 dark:border-slate-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    <th className="px-6 py-4">Job Title</th>
                    <th className="px-6 py-4">Client Name</th>
                    <th className="px-6 py-4">My Bid Rate</th>
                    <th className="px-6 py-4">Delivery</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {myBids.map((bid) => (
                    <tr key={bid.bidId} className="hover:bg-slate-50/50 transition">
                      <td className="px-6 py-4 font-bold text-slate-800 dark:text-slate-100">{bid.taskTitle}</td>
                      <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{bid.clientName}</td>
                      <td className="px-6 py-4 font-extrabold text-emerald-600">{bid.bidAmount}</td>
                      <td className="px-6 py-4 font-semibold text-slate-500">{bid.deliveryDays}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-100 text-amber-700 text-xs font-bold">
                          <Clock className="w-3.5 h-3.5" /> {bid.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleWithdrawBid(bid.bidId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Withdraw
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {selectedBidsTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 md:p-8 w-full max-w-lg relative">
            <button
              type="button"
              onClick={() => setSelectedBidsTask(null)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 absolute top-4 right-4 text-slate-400 cursor-pointer"
              aria-label="Close bids modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Users className="w-4 h-4" /> Task Bids Summary
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-2">
              {selectedBidsTask.title}
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Total Bids Received: <strong className="text-emerald-600">{selectedBidsTask.bids || 0}</strong> · Budget:{' '}
              <strong className="text-slate-700 dark:text-slate-200">{selectedBidsTask.budget}</strong>
            </p>

            <div className="space-y-3 max-h-64 overflow-y-auto">
              {loadingBids ? (
                <LoadingSpinner label="Loading bids..." />
              ) : taskBidsList.length > 0 ? (
                taskBidsList.map((bid, idx) => (
                  <div
                    key={bid._id || bid.bidId || idx}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-xs"
                  >
                    <div className="flex justify-between font-bold text-slate-800 dark:text-slate-100 mb-1">
                      <span>{bid.freelancerName || 'Freelancer'}</span>
                      <span className="text-emerald-600">{bid.bidAmount}</span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400">
                      Delivery: {bid.deliveryDays} · {bid.proposal}
                    </p>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
                  {(selectedBidsTask.bids || 0) > 0
                    ? `${selectedBidsTask.bids} bid(s) recorded on this task.`
                    : 'No bids have been placed on this task yet.'}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedBidsTask(null)}
              className="mt-5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
      <Tooltip id="task-actions-tooltip" place="top" />
    </div>
  );
};

export default MyTask;
