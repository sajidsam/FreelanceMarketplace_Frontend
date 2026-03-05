import axios from 'axios';
import { DEFAULT_TASKS } from '../data/defaultTasks';

const TASKS_KEY = 'kajkori_tasks';
const BIDS_KEY = 'kajkori_my_bids';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  timeout: 3000,
});

const normalizeTask = (task) => ({
  ...task,
  id: task.id || task._id,
  bids: task.bids ?? task.bids_count ?? 0,
  skills: Array.isArray(task.skills) ? task.skills : ['General', 'Freelance'],
  clientRating: task.clientRating ?? 5.0,
});

export function getLocalTasks() {
  const stored = localStorage.getItem(TASKS_KEY);
  if (!stored) {
    localStorage.setItem(TASKS_KEY, JSON.stringify(DEFAULT_TASKS));
    return DEFAULT_TASKS;
  }
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : DEFAULT_TASKS;
  } catch {
    return DEFAULT_TASKS;
  }
}

export function saveLocalTasks(tasks) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

export function getLocalBids() {
  try {
    const stored = JSON.parse(localStorage.getItem(BIDS_KEY) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

export function saveLocalBids(bids) {
  localStorage.setItem(BIDS_KEY, JSON.stringify(bids));
}

export async function fetchAllTasks() {
  try {
    if (import.meta.env.VITE_API_URL) {
      const { data } = await api.get('/tasks');
      if (Array.isArray(data) && data.length > 0) {
        const normalized = data.map(normalizeTask);
        saveLocalTasks(normalized);
        return normalized;
      }
    }
  } catch {
    // Fallback to localStorage when backend is unavailable
  }
  return getLocalTasks();
}

export async function fetchTaskById(taskId) {
  const local = getLocalTasks().find((t) => String(t.id) === String(taskId));
  try {
    if (import.meta.env.VITE_API_URL && taskId && !String(taskId).startsWith('task_')) {
      const { data } = await api.get(`/tasks/${taskId}`);
      if (data) return normalizeTask(data);
    }
  } catch {
    // Fallback to localStorage match
  }
  return local || null;
}

export async function createTask(taskPayload) {
  const localTask = normalizeTask({
    id: 'task_' + Date.now(),
    ...taskPayload,
    bids: 0,
    status: 'open',
    createdAt: new Date().toISOString(),
  });

  const existing = getLocalTasks();
  saveLocalTasks([localTask, ...existing]);

  try {
    if (import.meta.env.VITE_API_URL) {
      await api.post('/tasks', taskPayload);
    }
  } catch {
    // Local task is already saved
  }

  return localTask;
}

export async function submitBidForTask(task, bidInput) {
  const existingTasks = getLocalTasks();
  const updatedTasks = existingTasks.map((t) =>
    String(t.id) === String(task.id) ? { ...t, bids: (t.bids || 0) + 1 } : t
  );
  saveLocalTasks(updatedTasks);

  const newBid = {
    bidId: 'bid_' + Date.now(),
    taskId: task.id,
    taskTitle: task.title,
    taskCategory: task.category,
    budget: task.budget,
    bidAmount: `$${bidInput.bidAmount}`,
    deliveryDays: bidInput.deliveryDays,
    proposal: bidInput.proposal.trim(),
    status: 'Pending Approval',
    clientName: task.client,
    submittedAt: new Date().toISOString(),
  };

  const existingBids = getLocalBids();
  saveLocalBids([newBid, ...existingBids]);

  try {
    if (import.meta.env.VITE_API_URL && !String(task.id).startsWith('task_')) {
      await api.post(`/tasks/${task.id}/bids`, bidInput);
    }
  } catch {
    // Local bid is already saved
  }

  return { updatedTasks, newBid };
}
