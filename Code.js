/* ===================================
   STUDENT TASK MANAGER — app.js
   =================================== */

'use strict';

// ─── State ────────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'student_tasks_v1';

let tasks = loadTasks();        // Array of task objects
let currentFilter = 'all';     // 'all' | 'pending' | 'completed'

// ─── DOM References ───────────────────────────────────────────────────────────

const taskInput      = document.getElementById('taskInput');
const categorySelect = document.getElementById('categorySelect');
const addBtn         = document.getElementById('addBtn');
const taskList       = document.getElementById('taskList');
const emptyState     = document.getElementById('emptyState');
const filterBtns     = document.querySelectorAll('.filter-btn');
const clearDoneBtn   = document.getElementById('clearDoneBtn');
const totalCount     = document.getElementById('totalCount');
const doneCount      = document.getElementById('doneCount');
const pendingCount   = document.getElementById('pendingCount');

// ─── Task Factory ─────────────────────────────────────────────────────────────

function createTask(text, category) {
  return {
    id: `task_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    text: text.trim(),
    category,
    completed: false,
    createdAt: Date.now(),
  };
}

// ─── Storage ──────────────────────────────────────────────────────────────────

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ─── Core Actions ─────────────────────────────────────────────────────────────

function addTask() {
  const text = taskInput.value.trim();
  if (!text) {
    shakInput();
    return;
  }

  const task = createTask(text, categorySelect.value);
  tasks.unshift(task);        // Newest on top
  saveTasks();
  renderAll();

  taskInput.value = '';
  taskInput.focus();
}

function deleteTask(id) {
  const item = taskList.querySelector(`[data-id="${id}"]`);
  if (item) {
    item.classList.add('removing');
    item.addEventListener('animationend', () => {
      tasks = tasks.filter(t => t.id !== id);
      saveTasks();
      renderAll();
    }, { once: true });
  }
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;

  task.completed = !task.completed;
  saveTasks();
  renderAll();

  // Bump the stat counter for visual feedback
  bumpStat(task.completed ? doneCount : pendingCount);
}

function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  renderAll();
}

// ─── Render ───────────────────────────────────────────────────────────────────

function getFilteredTasks() {
  if (currentFilter === 'pending')   return tasks.filter(t => !t.completed);
  if (currentFilter === 'completed') return tasks.filter(t => t.completed);
  return tasks;
}

function renderAll() {
  updateStats();
  renderList();
}

function renderList() {
  const visible = getFilteredTasks();
  taskList.innerHTML = '';

  if (visible.length === 0) {
    emptyState.classList.add('visible');
    return;
  }

  emptyState.classList.remove('visible');

  visible.forEach(task => {
    const li = createTaskElement(task);
    taskList.appendChild(li);
  });
}

function createTaskElement(task) {
  const li = document.createElement('li');
  li.className = `task-item${task.completed ? ' completed' : ''}`;
  li.dataset.id = task.id;

  const time = formatTime(task.createdAt);

  li.innerHTML = `
    <div class="task-checkbox" role="checkbox" aria-checked="${task.completed}" tabindex="0" aria-label="Mark complete">
      <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
        <path d="M1 4l3.5 3.5L11 1" stroke="#0f0e0d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
    <div class="task-content">
      <span class="task-text">${escapeHTML(task.text)}</span>
      <div class="task-meta">
        <span class="task-badge ${task.category}">${task.category}</span>
        <span class="task-time">${time}</span>
      </div>
    </div>
    <button class="delete-btn" aria-label="Delete task">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
      </svg>
    </button>
  `;

  // Checkbox click / keyboard
  const checkbox = li.querySelector('.task-checkbox');
  checkbox.addEventListener('click', () => toggleTask(task.id));
  checkbox.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTask(task.id); }
  });

  // Delete
  li.querySelector('.delete-btn').addEventListener('click', () => deleteTask(task.id));

  return li;
}

// ─── Stats ────────────────────────────────────────────────────────────────────

function updateStats() {
  const total   = tasks.length;
  const done    = tasks.filter(t => t.completed).length;
  const pending = total - done;

  totalCount.textContent   = total;
  doneCount.textContent    = done;
  pendingCount.textContent = pending;
}

function bumpStat(el) {
  el.classList.remove('bump');
  // Force reflow so re-adding the class re-triggers the animation
  void el.offsetWidth;
  el.classList.add('bump');
  el.addEventListener('transitionend', () => el.classList.remove('bump'), { once: true });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function formatTime(ts) {
  const now  = Date.now();
  const diff = Math.floor((now - ts) / 1000);

  if (diff < 60)        return 'just now';
  if (diff < 3600)      return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400)     return `${Math.floor(diff / 3600)}h ago`;
  return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function shakInput() {
  taskInput.style.animation = 'none';
  void taskInput.offsetWidth;
  taskInput.style.animation = '';
  taskInput.style.borderColor = 'var(--danger)';
  taskInput.style.boxShadow  = '0 0 0 3px var(--danger-dim)';
  setTimeout(() => {
    taskInput.style.borderColor = '';
    taskInput.style.boxShadow   = '';
  }, 800);
  taskInput.focus();
}

// ─── Event Listeners ──────────────────────────────────────────────────────────

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderList();
  });
});

clearDoneBtn.addEventListener('click', clearCompleted);

// ─── Init ─────────────────────────────────────────────────────────────────────

renderAll();