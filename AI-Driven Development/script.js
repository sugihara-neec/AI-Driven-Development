// 1. タスクの追加機能 (バグあり: 空文字でも追加できてしまう)
function addTask() {
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');

    const taskText = input.value.trim();
    if (!taskText) {
        return;
    }

    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = taskText;
    li.appendChild(span);

    // 削除ボタンを作成
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '削除';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', function() {
        li.remove();
        updateTaskCount();
    });
    li.appendChild(deleteBtn);

    list.appendChild(li);
    input.value = '';
    updateTaskCount();
}

function updateTaskCount() {
    const list = document.getElementById('todo-list');
    const count = list.querySelectorAll('li').length;
    document.getElementById('task-count').textContent = count;
}

document.getElementById('add-btn').addEventListener('click', addTask);
document.getElementById('todo-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});