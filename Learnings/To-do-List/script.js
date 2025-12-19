document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    // Add Task Functionality
    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') return;

        const li = document.createElement('li');
        li.className = 'task-item';

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = taskText;

        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.textContent = 'Edit';

        li.appendChild(span);
        li.appendChild(editBtn);
        taskList.appendChild(li);

        // Edit Task Functionality
        editBtn.addEventListener('click', () => {
            if (editBtn.textContent === 'Edit') {
                // Switch to Edit Mode
                const input = document.createElement('input');
                input.type = 'text';
                input.className = 'edit-input';
                input.value = span.textContent;

                li.insertBefore(input, span);
                li.removeChild(span);

                editBtn.textContent = 'Save';
                editBtn.classList.add('save-btn');
                input.focus();
            } else {
                // Save Changes
                const input = li.querySelector('.edit-input');
                const newText = input.value.trim();

                if (newText !== '') {
                    span.textContent = newText;
                    li.insertBefore(span, input);
                    li.removeChild(input);

                    editBtn.textContent = 'Edit';
                    editBtn.classList.remove('save-btn');
                }
            }
        });

        taskInput.value = '';
    }

    addBtn.addEventListener('click', addTask);

    // Allow pressing Enter to add task
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});
