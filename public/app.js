const tasksContainer = document.getElementById('tasks');
const form = document.getElementById('task-form');
const refreshBtn = document.getElementById('refresh');

async function fetchTasks() {
  const response = await fetch('/tasks');
  return response.json();
}

function renderTasks(tasks) {
  tasksContainer.innerHTML = '';

  if (!tasks.length) {
    tasksContainer.innerHTML = '<p>Nenhuma tarefa criada ainda.</p>';
    return;
  }

  tasks.forEach(task => {
    const card = document.createElement('div');
    card.className = 'task';

    const title = document.createElement('h3');
    title.textContent = task.title;

    const desc = document.createElement('p');
    desc.textContent = task.description || 'Sem descrição.';

    const footer = document.createElement('div');
    footer.className = 'task-footer';

    const meta = document.createElement('span');
    meta.textContent = `Status: ${task.status} | Criada em: ${new Date(task.createdAt).toLocaleString()}`;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const statusSelect = document.createElement('select');
    ['pending', 'in progress', 'completed'].forEach(status => {
      const option = document.createElement('option');
      option.value = status;
      option.textContent = status;
      if (status === task.status) option.selected = true;
      statusSelect.appendChild(option);
    });

    const updateBtn = document.createElement('button');
    updateBtn.textContent = 'Atualizar';

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Deletar';

    updateBtn.addEventListener('click', async () => {
      await fetch(`/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: statusSelect.value })
      });
      await loadTasks();
    });

    deleteBtn.addEventListener('click', async () => {
      await fetch(`/tasks/${task.id}`, { method: 'DELETE' });
      await loadTasks();
    });

    actions.appendChild(statusSelect);
    actions.appendChild(updateBtn);
    actions.appendChild(deleteBtn);

    footer.appendChild(meta);
    footer.appendChild(actions);

    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(footer);

    tasksContainer.appendChild(card);
  });
}

async function loadTasks() {
  try {
    const tasks = await fetchTasks();
    renderTasks(tasks);
  } catch (error) {
    tasksContainer.innerHTML = '<p>Erro ao carregar tarefas.</p>';
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();

  const formData = new FormData(form);
  const payload = {
    title: formData.get('title'),
    description: formData.get('description'),
    status: formData.get('status')
  };

  const response = await fetch('/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (response.ok) {
    form.reset();
    await loadTasks();
  } else {
    const data = await response.json();
    alert(data.error || 'Erro ao criar tarefa');
  }
});

refreshBtn.addEventListener('click', loadTasks);

loadTasks();
