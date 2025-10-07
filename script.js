const taskInput = document.getElementById('taskInput');
const taskDate = document.getElementById('taskDate');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');

let tasks = JSON.parse(localStorage.getItem('tasks_v5') || '[]');

function saveTasks(){ localStorage.setItem('tasks_v5', JSON.stringify(tasks)); }

function formatDateISO(d){
  if(!d) return '';
  // keep YYYY-MM-DD
  return d;
}

function renderTasks(){
  taskList.innerHTML = '';
  tasks.forEach((t, i) => {
    const li = document.createElement('li');
    li.className = 'task';

    const left = document.createElement('div');
    left.className = 'task-left';

    const txt = document.createElement('div');
    txt.className = 'task-text';
    txt.textContent = t.text;
    if(t.completed) txt.classList.add('completed');

    const meta = document.createElement('div');
    meta.className = 'task-meta';
    meta.textContent = ''; // reserved

    left.appendChild(txt);
    left.appendChild(meta);

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-check';
    checkbox.checked = !!t.completed;
    checkbox.addEventListener('change', () => {
      tasks[i].completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const dateSpan = document.createElement('span');
    dateSpan.className = 'task-date';
    dateSpan.textContent = t.date ? `📅 ${formatDateISO(t.date)}` : '';

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = '❌';
    del.addEventListener('click', () => {
      tasks.splice(i,1); saveTasks(); renderTasks();
    });

    actions.appendChild(checkbox);
    actions.appendChild(dateSpan);
    actions.appendChild(del);

    li.appendChild(left);
    li.appendChild(actions);

    taskList.appendChild(li);

    // animate in
    requestAnimationFrame(() => {
      li.classList.add('show');
      li.style.animation = 'popIn 260ms ease';
    });
  });
  updateProgress();
}

function updateProgress(){
  const total = tasks.length;
  const done = tasks.filter(t=>t.completed).length;
  const pct = total ? Math.round((done/total)*100) : 0;
  progressBar.style.width = pct + '%';
  progressText.textContent = `${done} / ${total} completed`;
}

function addTaskFromInputs(){
  const text = taskInput.value.trim();
  const date = taskDate.value || '';
  if(!text) return;
  tasks.push({ text, date, completed:false });
  saveTasks();
  renderTasks();
  taskInput.value = ''; taskDate.value = '';
  taskInput.focus();
}

// Add on button
addBtn.addEventListener('click', (e) => { e.preventDefault(); addTaskFromInputs(); });

// Add on Enter in text input
taskInput.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') { e.preventDefault(); addTaskFromInputs(); }
});
// Also allow Enter when focus inside date input (pressing Enter adds task)
taskDate.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') { e.preventDefault(); addTaskFromInputs(); }
});

// initial render
renderTasks();
