var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Référence aux éléments du DOM
const titleInput = document.getElementById('titre');
const descriptionInput = document.getElementById('description');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const statusDiv = document.getElementById('status');
// Afficher un message de statut
function showStatus(message, type) {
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
function fetchTodos() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            showStatus('Chargement des tâches...', 'loading');
            const response = yield fetch('/api/todos');
            if (!response.ok)
                throw new Error('Erreur lors de la récupération');
            const todos = yield response.json();
            renderTodos(todos);
            showStatus('', 'success');
        }
        catch (error) {
            showStatus('Erreur lors du chargement des tâches', 'error');
            console.error(error);
        }
    });
}
// Afficher les todos dans la liste
function renderTodos(todos) {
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
function addTodo() {
    return __awaiter(this, void 0, void 0, function* () {
        const titre = titleInput.value.trim();
        const description = descriptionInput.value.trim();
        if (!titre) {
            showStatus('Veuillez entrer un titre', 'error');
            return;
        }
        try {
            showStatus('Ajout de la tâche...', 'loading');
            const response = yield fetch('/api/todos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ titre, description }),
            });
            if (!response.ok)
                throw new Error('Erreur lors de la création');
            titleInput.value = '';
            descriptionInput.value = '';
            showStatus('Tâche ajoutée avec succès!', 'success');
            fetchTodos();
        }
        catch (error) {
            showStatus('Erreur lors de l\'ajout de la tâche', 'error');
            console.error(error);
        }
    });
}
// Supprimer un todo
function deleteTodo(id) {
    return __awaiter(this, void 0, void 0, function* () {
        if (!confirm('Êtes-vous sûr de vouloir supprimer cette tâche?'))
            return;
        try {
            showStatus('Suppression en cours...', 'loading');
            const response = yield fetch(`/api/todos/${id}`, { method: 'DELETE' });
            if (!response.ok)
                throw new Error('Erreur lors de la suppression');
            showStatus('Tâche supprimée avec succès!', 'success');
            fetchTodos();
        }
        catch (error) {
            showStatus('Erreur lors de la suppression', 'error');
            console.error(error);
        }
    });
}
// Échapper les caractères HTML pour éviter les injections
function escapeHtml(text) {
    const map = {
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
    if (e.key === 'Enter')
        addTodo();
});
// Charger les todos au démarrage
document.addEventListener('DOMContentLoaded', () => {
    fetchTodos();
});
