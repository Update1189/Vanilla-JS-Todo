(() => {
  const listEl   = document.getElementById('list');
  const leftEl   = document.getElementById('left');
  const form     = document.getElementById('newItem');
  const input    = document.getElementById('title');
  const clearBtn = document.getElementById('clear');
  const filterBtns = document.querySelectorAll('.filters [data-filter]');

  const KEY = 'olanrewaju-todo-v1';
  let items = JSON.parse(localStorage.getItem(KEY) || '[]');
  let filter = 'all';

  function save(){ localStorage.setItem(KEY, JSON.stringify(items)); }

  function render(){
    listEl.innerHTML = '';
    const visible = items.filter(i => filter === 'all' || (filter === 'active' ? !i.done : i.done));
    visible.forEach(item => listEl.appendChild(renderItem(item)));
    leftEl.textContent = String(items.filter(i => !i.done).length);
  }

  function renderItem(item){
    const li = document.createElement('li');
    li.className = 'item' + (item.done ? ' done' : '');
    li.dataset.id = item.id;

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = item.done;
    cb.addEventListener('change', () => { item.done = cb.checked; save(); render(); });

    const title = document.createElement('p');
    title.className = 'title';
    title.textContent = item.title;

    const actions = document.createElement('div');
    actions.className = 'actions';

    const edit = document.createElement('button');
    edit.className = 'btn';
    edit.textContent = 'Edit';
    edit.addEventListener('click', () => {
      const n = prompt('Edit task:', item.title);
      if (n !== null){
        const v = n.trim();
        if (v) { item.title = v; save(); render(); }
      }
    });

    const del = document.createElement('button');
    del.className = 'btn';
    del.textContent = 'Delete';
    del.addEventListener('click', () => {
      items = items.filter(i => i.id !== item.id);
      save(); render();
    });

    actions.append(edit, del);
    li.append(cb, title, actions);
    return li;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const t = input.value.trim();
    if (!t) return;
    items.unshift({ id: crypto.randomUUID(), title: t, done: false, created: Date.now() });
    input.value = '';
    save(); render();
  });

  clearBtn.addEventListener('click', () => {
    items = items.filter(i => !i.done);
    save(); render();
  });

  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    filter = btn.dataset.filter || 'all';
    render();
  }));

  render();
})();
