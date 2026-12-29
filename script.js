'use strict';

const key = 'agenda-local.v2';
const examples = [
  ['Ana Lima', 'ana', 'Estudos'], ['Bruno Sá', 'bruno', 'Trabalho'],
  ['Clara Luz', 'clara', 'Pessoal'], ['Davi Reis', 'davi', 'Estudos'],
  ['Elisa Cruz', 'elisa', 'Trabalho'], ['Fábio Dias', 'fabio', 'Pessoal']
].map(([name, alias, group], id) => ({id: String(id), name, email: alias + '@example.com', group, favorite:id === 1 || id === 3}));

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
}
function filterContacts(items, query, starred) {
  return items.filter(item => (!starred || item.favorite) &&
    normalize(item.name + ' ' + item.email).includes(normalize(query)))
    .sort((a,b) => a.name.localeCompare(b.name, 'pt-BR'));
}

function start() {
  const $ = id => document.getElementById(id);
  const dialog = document.querySelector('dialog');
  let items = examples, starred = false, editing = null;
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(stored)) items = stored;
    document.body.classList.toggle('dark', localStorage.getItem(key + '.dark') === '1');
  } catch { /* Os exemplos funcionam mesmo sem armazenamento local. */ }

  function persist(next) {
    try { localStorage.setItem(key, JSON.stringify(next)); }
    catch { alert('Não foi possível salvar neste navegador.'); return false; }
    items = next;
    render();
    return true;
  }
  function openEditor(item) {
    editing = item?.id ?? null;
    $('title').textContent = item ? 'Editar contato' : 'Novo contato';
    $('name').value = item?.name || '';
    $('email').value = item?.email || '';
    $('group').value = item?.group || 'Estudos';
    dialog.showModal();
    $('name').focus();
  }
  function render() {
    const list = filterContacts(items, $('search').value, starred);
    $('all').setAttribute('aria-pressed', String(!starred));
    $('favorites').setAttribute('aria-pressed', String(starred));
    $('reset').hidden = !starred && !$('search').value;
    $('status').textContent = list.length ? list.length + (list.length === 1 ? ' contato' : ' contatos') : 'Nenhum contato encontrado.';
    $('cards').replaceChildren();
    for (const item of list) {
      const card = $('card').content.firstElementChild.cloneNode(true);
      const find = selector => card.querySelector(selector);
      find('.avatar').textContent = item.name.split(/\s+/).slice(0,2).map(part => part[0]).join('').toUpperCase();
      find('h2').textContent = item.name;
      find('p').textContent = item.email;
      find('small').textContent = item.group;
      card.dataset.group = item.group;
      const star = find('.star');
      star.textContent = item.favorite ? '★' : '☆';
      star.setAttribute('aria-label','Favorito ' + item.name);
      star.setAttribute('aria-pressed',String(item.favorite));
      star.onclick = () => persist(items.map(p => p === item ? {...p, favorite:!p.favorite} : p));
      find('.edit').onclick = () => openEditor(item);
      find('.remove').onclick = () => {
        if (confirm('Excluir ' + item.name + ' desta agenda local?')) persist(items.filter(p => p !== item));
      };
      $('cards').append(card);
    }
  }
  function reset() {
    starred = false;
    $('search').value = '';
    render();
  }
  $('editor').onsubmit = event => {
    event.preventDefault();
    const current = items.find(item => item.id === editing);
    const entry = {id: current?.id ?? crypto.randomUUID(), name:$('name').value.trim(),
      email:$('email').value.trim(), group:$('group').value, favorite:current?.favorite ?? false};
    if (!entry.name) return;
    if (persist(current ? items.map(p => p === current ? entry : p) : [...items,entry])) {
      dialog.close();
      reset();
    }
  };
  $('add').onclick = () => openEditor();
  $('cancel').onclick = () => dialog.close();
  $('search').oninput = render;
  $('reset').onclick = reset;
  $('all').onclick = () => { starred = false; render(); };
  $('favorites').onclick = () => { starred = true; render(); };
  function themeLabel() {
    $('theme').textContent = document.body.classList.contains('dark') ? '☀ Tema claro' : '☾ Tema escuro';
  }
  $('theme').onclick = () => {
    const dark = document.body.classList.toggle('dark');
    themeLabel();
    try { localStorage.setItem(key + '.dark', dark ? '1' : '0'); } catch {}
  };
  themeLabel();
  render();
}

if (typeof module !== 'undefined') module.exports = {examples, filterContacts};
else start();
