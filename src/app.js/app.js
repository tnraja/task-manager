class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.initEventListeners();
        this.renderTasks();
    }

    initEventListeners() {
        // Add task button
        document.getElementById('addBtn').addEventListener('click', () => {
            this.addTask();
        });

        // Enter key in input
        document.getElementById('taskInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTask();
            }
        });

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });
    }

    addTask() {
        const input = document.getElementById('taskInput');
        const text = input.value.trim();

        if (!text) {
            alert('Please enter a task!');
            return;
        }

        const task = {
            id: generateId(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.push(task);
        this.saveTasks();
        this.renderTasks();
        input.value = '';

        console.log('Task added:', task);
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            task.completedAt = task.completed ? new Date().toISOString() : null;
            this.saveTasks();
            this.renderTasks();
            console.log('Task toggled:', task);
        }
    }

    deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(t => t.id !== id);
            this.saveTasks();
            this.renderTasks();
            console.log('Task deleted:', id);
        }
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');
        
        this.renderTasks();
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'pending':
                return this.tasks.filter(task => !task.completed);
            case 'completed':
                return this.tasks.filter(task => task.completed);
            default:
                return this.tasks;
        }
    }

    renderTasks() {
        const taskList = document.getElementById('taskList');
        const filteredTasks = this.getFilteredTasks();

        if (filteredTasks.length === 0) {
            taskList.innerHTML = `
                <li class="task-item">
                    <span class="task-text">No tasks found. Add one above!</span>
                </li>
            `;
            return;
        }

        taskList.innerHTML = filteredTasks.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}">
                <input type="checkbox" ${task.completed ? 'checked' : ''} 
                       onchange="taskManager.toggleTask('${task.id}')">
                <span class="task-text">${escapeHtml(task.text)}</span>
                <div class="task-actions">
                    <button class="btn btn-complete" onclick="taskManager.toggleTask('${task.id}')">
                        ${task.completed ? 'Undo' : 'Complete'}
                    </button>
                    <button class="btn btn-delete" onclick="taskManager.deleteTask('${task.id}')">
                        Delete
                    </button>
                </div>
            </li>
        `).join('');
    }

    loadTasks() {
        try {
            const saved = localStorage.getItem('tasks');
            return saved ? JSON.parse(saved) : this.getDefaultTasks();
        } catch (error) {
            console.error('Error loading tasks:', error);
            return this.getDefaultTasks();
        }
    }

    saveTasks() {
        try {
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
        } catch (error) {
            console.error('Error saving tasks:', error);
        }
    }

    getDefaultTasks() {
        return [
            {
                id: generateId(),
                text: 'Learn Git basics',
                completed: true,
                createdAt: new Date().toISOString(),
                completedAt: new Date().toISOString()
            },
            {
                id: generateId(),
                text: 'Create a GitHub repository',
                completed: false,
                createdAt: new Date().toISOString()
            },
            {
                id: generateId(),
                text: 'Practice branching and merging',
                completed: false,
                createdAt: new Date().toISOString()
            }
        ];
    }

    // Export tasks for backup
    exportTasks() {
        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'tasks-backup.json';
        link.click();
        URL.revokeObjectURL(url);
    }

    // Get task statistics
    getStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;
        
        return { total, completed, pending };
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManager();
    console.log('Task Manager initialized!');
});