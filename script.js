const taskForm = document.querySelector('#taskForm');
const taskList = document.querySelector('#taskList');
const demoBtn = document.querySelector('#demoBtn');
const template = document.querySelector('#taskItemTemplate');

const totalCount = document.querySelector('#totalCount');
const highCount = document.querySelector('#highCount');
const todayCount = document.querySelector('#todayCount');

const tasks = [];

function isToday(dateText) {
  if (!dateText) return false;
  const today = new Date().toISOString().slice(0, 10);
  return dateText === today;
}

function renderStats() {
  totalCount.textContent = String(tasks.length);
  highCount.textContent = String(tasks.filter((task) => task.priority === 'Yüksek').length);
  todayCount.textContent = String(tasks.filter((task) => isToday(task.date)).length);
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const item = template.content.firstElementChild.cloneNode(true);
    item.querySelector('.task-type').textContent = task.taskType;
    item.querySelector('.task-meta').textContent = `${task.date} ${task.time} • ${task.lawyer} • ${task.institution}`;
    item.querySelector('.task-desc').textContent = task.description || 'Açıklama eklenmedi.';

    const pill = item.querySelector('.pill');
    pill.dataset.priority = task.priority;
    pill.textContent = task.priority;

    taskList.appendChild(item);
  });

  renderStats();
}

function addTaskFromData(formData) {
  tasks.unshift({
    taskType: formData.get('taskType'),
    priority: formData.get('priority'),
    date: formData.get('date'),
    time: formData.get('time'),
    lawyer: formData.get('lawyer'),
    institution: formData.get('institution'),
    description: formData.get('description')
  });
  renderTasks();
}

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(taskForm);
  addTaskFromData(formData);
  taskForm.reset();
});

demoBtn.addEventListener('click', () => {
  const sampleTasks = [
    {
      taskType: 'CMK Müdafi Ataması',
      priority: 'Yüksek',
      date: new Date().toISOString().slice(0, 10),
      time: '14:30',
      lawyer: 'Av. Murat Demir',
      institution: 'Ankara 2. Sulh Ceza Hakimliği',
      description: 'Şüpheli ifade işlemi için acil görevlendirme.'
    },
    {
      taskType: 'Nöbet Görevi',
      priority: 'Orta',
      date: new Date().toISOString().slice(0, 10),
      time: '20:00',
      lawyer: 'Av. Elif Korkmaz',
      institution: 'İstanbul Adliyesi',
      description: 'Akşam nöbet planı güncellendi.'
    }
  ];

  sampleTasks.reverse().forEach((task) => {
    const formData = new FormData();
    Object.entries(task).forEach(([key, value]) => formData.set(key, value));
    addTaskFromData(formData);
  });
});

renderStats();
