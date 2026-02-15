import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, DollarSign, Layers, Mail, Save, User } from "lucide-react";
import { fetchTaskById, updateTaskDetails } from "../services/taskService";
import { TASK_CATEGORIES } from "../data/defaultTasks";
import { useAuthUser } from "../hooks/useAuthUser";
import { AuthContext } from "../Providers/AuthContext";
import LoadingSpinner from "../Components/LoadingSpinner";
import { notifyError, notifySuccess } from "../utils/notify";

const stripCurrency = (budgetVal) => {
  if (!budgetVal) return "";
  const match = String(budgetVal).replace(/,/g, "").match(/\d+/);
  return match ? match[0] : "";
};

const UpdateTask = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const storedUser = useAuthUser();
  const auth = useContext(AuthContext);

  const userName =
    auth?.user?.displayName ||
    storedUser?.displayName ||
    storedUser?.name ||
    "KajKori Member";
  const userEmail = auth?.user?.email || storedUser?.email || "";

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [description, setDescription] = useState("");
  const [deadline, setDeadline] = useState("");
  const [budget, setBudget] = useState("");

  useEffect(() => {
    let active = true;
    fetchTaskById(id).then((task) => {
      if (!active) return;
      if (!task) {
        setNotFound(true);
        setLoading(false);
        return;
      }
      setTitle(task.title || "");
      setCategory(
        TASK_CATEGORIES.includes(task.category) ? task.category : "Web Development"
      );
      setDescription(task.description || "");
      setDeadline(task.deadline || "");
      setBudget(stripCurrency(task.budget));
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !deadline || !budget) {
      notifyError("All task fields including deadline and budget are required.");
      return;
    }

    setIsSaving(true);
    await updateTaskDetails(id, {
      title: title.trim(),
      category,
      description: description.trim(),
      deadline,
      budget: `$${budget}`,
    });
    setIsSaving(false);
    notifySuccess("Task updated successfully!");
    navigate("/my-tasks");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
        <LoadingSpinner label="Loading task details..." />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-10 text-center max-w-md w-full shadow-xl">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Task Not Found
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            Could not locate the task you requested to update.
          </p>
          <Link
            to="/my-tasks"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" /> Back to My Posted Tasks
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/my-tasks"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-emerald-600 mb-6 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Posted Tasks
        </Link>

        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/60 dark:border-slate-800 p-6 md:p-8 shadow-xl">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-1">
            Update Task
          </h1>
          <p className="text-xs text-slate-500 mb-6">
            Modify your posted task requirements and save updates to the database.
          </p>

          <form onSubmit={handleUpdate} className="space-y-5">
            <div>
              <label htmlFor="update-title" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                Task Title
              </label>
              <input
                id="update-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-sm font-medium focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="update-category" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                  Category
                </label>
                <div className="relative">
                  <Layers className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <select
                    id="update-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-700 text-sm font-medium focus:outline-none focus:border-emerald-500 cursor-pointer"
                  >
                    {TASK_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="update-deadline" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                  Deadline
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    id="update-deadline"
                    type="date"
                    required
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-sm font-medium focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="update-budget" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                Budget (USD)
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="update-budget"
                  type="number"
                  min={1}
                  required
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-sm font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                  User Name (Read Only)
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={userName}
                    readOnly
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 text-sm font-semibold cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                  User Email (Read Only)
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    value={userEmail}
                    readOnly
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 text-sm font-semibold cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="update-desc" className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">
                Description
              </label>
              <textarea
                id="update-desc"
                rows={5}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-sm font-medium focus:outline-none focus:border-emerald-500 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-100"
            >
              <Save className="w-4 h-4" />
              {isSaving ? "Updating..." : "Update"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateTask;
