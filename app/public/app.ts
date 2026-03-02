// Types pour le frontend
interface Todo {
  id: number;
  titre: string;
  description: string;
  created_at?: string;
  updated_at?: string;
}

// Référence aux éléments du DOM
const titleInput = document.getElementById('titre') as HTMLInputElement;
const descriptionInput = document.getElementById('description') as HTMLTextAreaElement;
const addBtn = document.getElementById('addBtn') as HTMLButtonElement;
const todoList = document.getElementById('todoList') as HTMLUListElement;
const statusDiv = document.getElementById('status') as HTMLDivElement;

// Afficher un message de statut
function showStatus(message: string, type: 'loading' | 'error' | 'success'): void {
  statusDiv.textContent = message;
  statusDiv.className = `status ${type}`;
  if (type !== 'loading') {
    setTimeout(() => {
      statusDiv.textContent = '';
      statusDiv.className = 'status';
    }, 3000);
  }
}

// Récupérer tous les todos depuis l'API
async function fetchTodos(): Promise<void> {
  try {
    showStatus('Chargement des tâches...', 'loading');
    const response = await fetch('/api/todos');
    if (!response.ok) throw new Error('Erreur lors de la récupération');
    const todos: Todo[] = await response.json();
    renderTodos(todos);
    showStatus('', 'success');
  } catch (error) {
    showStatus('Erreur lors du chargement des tâches', 'error');
    console.error(error);
  }
}

// Afficher les todos dans la liste
function renderTodos(todos: Todo[]): void {
  todoList.innerHTML = '';
  todos.forEach((todo) => {
    const listItem = document.createElement('li');
    listItem.className = 'todo-item';
    listItem.innerHTML = `
      <div class="todo-content">
        <div class="todo-titre">${escapeHtml(todo.titre)}</div>
        <div class="todo-description">${escapeHtml(todo.description || '- Aucune description -')}</div>
      </div>
      <div class="todo-actions">
        <button class="btn-delete" onclick="deleteTodo(${todo.id})">Supprimer</button>
      </div>
    `;
    todoList.appendChild(listItem);
  });
}

// Créer un nouveau todo
async function addTodo(): Promise<void> {
  const titre = titleInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!titre) {
    showStatus('Veuillez entrer un titre', 'error');
    return;
  }

  try {
    showStatus('Ajout de la tâche...', 'loading');
    const response = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titre, description }),
    });
    if (!response.ok) throw new Error('Erreur lors de la création');
    titleInput.value = '';
    descriptionInput.value = '';
    showStatus('Tâche ajoutée avec succès!', 'success');
    fetchTodos();
  } catch (error) {
    showStatus('Erreur lors de l\'ajout de la tâche', 'error');
    console.error(error);
  }
}

// Supprimer un todo
async function deleteTodo(id: number): Promise<void> {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette tâche?')) return;

  try {
    showStatus('Suppression en cours...', 'loading');
    const response = await fetch(`/api/todos/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Erreur lors de la suppression');
    showStatus('Tâche supprimée avec succès!', 'success');
    fetchTodos();
  } catch (error) {
    showStatus('Erreur lors de la suppression', 'error');
    console.error(error);
  }
}

// Échapper les caractères HTML pour éviter les injections
function escapeHtml(text: string): string {
  const map: { [key: string]: string } = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}

// Event listeners
addBtn.addEventListener('click', addTodo);
titleInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTodo();
});

// Charger les todos au démarrage
document.addEventListener('DOMContentLoaded', () => {
  fetchTodos();
});
