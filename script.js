const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const countEl = document.getElementById('count');
const clearBtn = document.getElementById('clear-completed');

/** Load + save **/
let todos = [];
try { todos = JSON.parse(localStorage.getItem('todos-basic') || '[]'); } catch { todos = []; }
const save = () => localStorage.setItem('todos-basic', JSON.stringify(todos));

/** Render **/
function render() {
    list.innerHTML = '';
    todos.forEach((t, i) => {
        const li = document.createElement('li');
        li.className = 'todo' + (t.done ? ' done' : '');
        li.dataset.index = i;

        const toggle = document.createElement('input');
        toggle.type = 'checkbox';
        toggle.className = 'toggle';
        toggle.checked = !!t.done;
        toggle.setAttribute('aria-label', `Mark ${t.text} as ${t.done ? 'not done' : 'done'}`);

        const text = document.createElement('span');
        text.textContent = t.text;

        const del = document.createElement('button');
        del.className = 'delete';
        del.type = 'button';
        del.setAttribute('aria-label', `Delete ${t.text}`);
        del.textContent = '✕';

        li.append(toggle, text, del);
        list.appendChild(li);
    });

    const remaining = todos.filter(t => !t.done).length;
    countEl.textContent = `${todos.length} item${todos.length !== 1 ? 's' : ''} · ${remaining} left`;
}

/** Add **/
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    todos.push({ text, done: false });
    input.value = '';
    save();
    render();
    input.focus();
});

/** Toggle / Delete via event delegation **/
list.addEventListener('click', (e) => {
    const li = e.target.closest('li.todo');
    if (!li) return;
    const idx = Number(li.dataset.index);
    if (Number.isNaN(idx)) return;

    if (e.target.matches('input.toggle')) {
        todos[idx].done = e.target.checked;
        save();
        render();
    }
    if (e.target.matches('button.delete')) {
        todos.splice(idx, 1);
        save();
        render();
    }
});

/** Clear completed **/
clearBtn.addEventListener('click', () => {
    const hadCompleted = todos.some(t => t.done);
    if (!hadCompleted) return;
    todos = todos.filter(t => !t.done);
    save();
    render();
});

/** Init **/
render();