document.getElementById('addTaskForm').addEventListener('submit', handleAddTask);

document.getElementById('taskList').addEventListener('click', handleTaskAction);

async function handleAddTask(event) {
    event.preventDefault(); 

    const taskTitleInput = document.getElementById('taskTitle');
    const title = taskTitleInput.value.trim();

    const taskDueDateInput = document.getElementById('taskDueDate');
    const dueDate = taskDueDateInput.value;

    const payload = {
        title: title
    };
    if (dueDate) {
        payload.due_date = dueDate;
    }

    if (!title) {
        alert('Please enter a task title!');
        return;
    }

    try {
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error('Server responded with an error!');
        }

        const result = await response.json();
        addTaskToDOM(result.task); 
        taskTitleInput.value = ''; 
        taskDueDateInput.value = '';

    } catch (error) {
        console.error('Failed to add task:', error);
        alert('An error occurred while adding the task.');
    }
}
async function handleTaskAction(event) {
    const target = event.target;
    const listItem = target.closest('li');
    if (!listItem) return;

    const taskId = listItem.dataset.taskId;

    if (target.classList.contains('delete-btn')) {
        handleDeleteTask(taskId, listItem);
    }

    if (target.classList.contains('complete-btn')) {
        handleUpdateTaskStatus(taskId, listItem);
    }
}
async function handleDeleteTask(taskId, listItem) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        const response = await fetch(`/api/tasks/${taskId}`, { method: 'DELETE' });
        if (response.ok) {
            listItem.remove();
        } else {
            alert('Failed to delete task.');
        }
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}
async function handleUpdateTaskStatus(taskId, listItem) {
    const isCurrentlyCompleted = listItem.classList.contains('completed');
    const newStatus = !isCurrentlyCompleted;

    try {
        const response = await fetch(`/api/tasks/${taskId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ is_completed: newStatus }),
        });

        if (response.ok) {
            listItem.classList.toggle('completed');
        } else {
            alert('Failed to update task status.');
        }
    } catch (error) {
        console.error('Error updating task:', error);
    }
}
function addTaskToDOM(task) {
    const taskList = document.getElementById('taskList');
    const listItem = document.createElement('li');

    listItem.dataset.taskId = task.id;
    if (task.is_completed) {
        listItem.classList.add('completed');
    }

    let dueDateHTML = '';
    if (task.due_date) {
        const date = new Date(task.due_date);
        const formattedDate = date.toLocaleDateString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric', 
            hour: '2-digit', minute: '2-digit', hour12: true
        });
        dueDateHTML = `<small class="due-date">Due: ${formattedDate}</small>`;
    }
    listItem.innerHTML = `
        <span>${task.title}</span>
        ${dueDateHTML}
        <div class="actions">
            <button class="complete-btn">Complete</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    taskList.appendChild(listItem);
}
function updateClock() {
  const clockElement = document.getElementById('current-time-display');
  
  if (clockElement) {
    const now = new Date();
    
    const options = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    };
    
    clockElement.textContent = now.toLocaleString('en-US', options);
  }
}
updateClock();
setInterval(updateClock, 1000);