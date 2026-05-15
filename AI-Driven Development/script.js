// 1. タスクの追加機能 (バグあり: 空文字でも追加できてしまう)
function addTask() {
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');

    const taskText = input.value.trim();
    if (!taskText) {
        return;
    }

    const li = document.createElement('li');
    li.textContent = taskText;
    list.appendChild(li);
    input.value = '';
}

document.getElementById('add-btn').addEventListener('click', addTask);

// 2. 削除機能 (未実装)
// TODO: 各タスクに削除ボタンを付けて、クリックしたら消えるようにする

// 3. カウント機能 (未実装)
// TODO: タスクの数に応じて「残りタスク」の数字を更新する