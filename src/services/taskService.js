import axios from 'axios';
import { DEFAULT_TASKS } from '../data/defaultTasks';

const TASKS_KEY = 'kajkori_tasks';
const BIDS_KEY = 'kajkori_my_bids';
const USER_BIDS_COUNT_KEY = 'kajkori_user_bids_count';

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

export async function fetchFeaturedTasks() {
  try {
    if (import.meta.env.VITE_API_URL) {
      const { data } = await api.get('/tasks/featured');
      if (Array.isArray(data) && data.length > 0) {
        return data.map(normalizeTask).slice(0, 6);
      }
    }
  } catch {
    // Fallback to localStorage sorted by nearest deadline
  }

  return [...getLocalTasks()]
    .sort((a, b) => {
      const da = a.deadline ? new Date(a.deadline).getTime() : Number.MAX_SAFE_INTEGER;
      const db = b.deadline ? new Date(b.deadline).getTime() : Number.MAX_SAFE_INTEGER;
      return da - db;
    })
    .slice(0, 6);
}

export async function fetchMyPostedTasks(email) {
  if (!email) return [];
  try {
    if (import.meta.env.VITE_API_URL) {
      const { data } = await api.get(`/tasks/my-posted/${encodeURIComponent(email)}`);
      if (Array.isArray(data)) {
        return data.map(normalizeTask);
      }
    }
  } catch {
    // Fallback to localStorage filtered by user email
  }

  const normalizedEmail = email.toLowerCase();
  return getLocalTasks().filter((t) => {
    const owner = (t.buyer_email || t.userEmail || '').toLowerCase();
    return owner === normalizedEmail;
  });
}

export async function deleteTaskById(taskId) {
  const existing = getLocalTasks();
  const updatedTasks = existing.filter((t) => String(t.id) !== String(taskId));
  saveLocalTasks(updatedTasks);

  try {
    if (import.meta.env.VITE_API_URL && !String(taskId).startsWith('task_')) {
      await api.delete(`/tasks/${taskId}`);
    }
  } catch {
    // Local task already deleted
  }

  return updatedTasks;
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
  const nextBidsCount = incrementUserBidsCount();

  try {
    if (import.meta.env.VITE_API_URL && !String(task.id).startsWith('task_')) {
      await api.post(`/tasks/${task.id}/bids`, bidInput);
    }
  } catch {
    // Local bid is already saved
  }

  return { updatedTasks, newBid, nextBidsCount };
}

export function withdrawBid(bidId) {
  const existingBids = getLocalBids();
  const target = existingBids.find((b) => b.bidId === bidId);
  const updatedBids = existingBids.filter((b) => b.bidId !== bidId);
  saveLocalBids(updatedBids);

  let updatedTasks = getLocalTasks();
  if (target?.taskId) {
    updatedTasks = updatedTasks.map((t) =>
      String(t.id) === String(target.taskId)
        ? { ...t, bids: Math.max(0, (t.bids || 1) - 1) }
        : t
    );
    saveLocalTasks(updatedTasks);
  }

  return { updatedBids, updatedTasks };
}

export function getUserBidsCount() {
  const stored = parseInt(localStorage.getItem(USER_BIDS_COUNT_KEY) || '', 10);
  if (!Number.isNaN(stored)) return stored;
  return getLocalBids().length;
}

export function incrementUserBidsCount() {
  const next = getUserBidsCount() + 1;
  localStorage.setItem(USER_BIDS_COUNT_KEY, String(next));
  return next;
}

export async function placeQuickBid(task) {
  const existingTasks = getLocalTasks();
  const updatedTasks = existingTasks.map((t) =>
    String(t.id) === String(task.id) ? { ...t, bids: (t.bids || 0) + 1 } : t
  );
  saveLocalTasks(updatedTasks);
  const nextBidsCount = incrementUserBidsCount();

  try {
    if (import.meta.env.VITE_API_URL && !String(task.id).startsWith('task_')) {
      await api.patch(`/tasks/${task.id}/bid`);
    }
  } catch {
    // Local count already incremented
  }

  return { updatedTasks, nextBidsCount };
}

export async function fetchTaskBids(taskId) {
  try {
    if (import.meta.env.VITE_API_URL && taskId && !String(taskId).startsWith('task_')) {
      const { data } = await api.get(`/tasks/${taskId}/bids`);
      if (Array.isArray(data)) return data;
    }
  } catch {
    // Fallback to localStorage bids
  }
  return getLocalBids().filter((b) => String(b.taskId) === String(taskId));
}

export async function updateTaskDetails(taskId, updates) {
  const existingTasks = getLocalTasks();
  const updatedTasks = existingTasks.map((t) =>
    String(t.id) === String(taskId) ? { ...t, ...updates } : t
  );
  saveLocalTasks(updatedTasks);

  try {
    if (import.meta.env.VITE_API_URL && !String(taskId).startsWith('task_')) {
      await api.put(`/tasks/${taskId}`, updates);
    }
  } catch {
    // Local task is already updated
  }

  return updatedTasks;
}
