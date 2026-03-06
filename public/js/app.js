(function () {
  const API = '/api';

  function getBaby() {
    return fetch(API + '/baby').then(r => r.json());
  }

  function saveBaby(data) {
    return fetch(API + '/baby', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(r => r.json());
  }

  function getRules() {
    return fetch(API + '/rules').then(r => r.json());
  }

  function addRule(content) {
    return fetch(API + '/rules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content })
    }).then(r => r.json());
  }

  function getNotes() {
    return fetch(API + '/notes').then(r => r.json());
  }

  function addNote(content) {
    return fetch(API + '/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content })
    }).then(r => r.json());
  }

  function formatTime(iso) {
    const d = new Date(iso);
    const now = new Date();
    const sameDay = d.toDateString() === now.toDateString();
    if (sameDay) {
      return '今天 ' + d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    }
    return d.toLocaleDateString('zh-CN') + ' ' + d.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  }

  // 导航高亮
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');

  function updateNav() {
    let current = '';
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 120) current = sec.id;
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href').slice(1);
      link.classList.toggle('active', href === current);
    });
  }

  window.addEventListener('scroll', updateNav);
  updateNav();

  // 宝宝信息
  const babyName = document.getElementById('babyName');
  const babyBirthDate = document.getElementById('babyBirthDate');
  const babyHeight = document.getElementById('babyHeight');
  const babyWeight = document.getElementById('babyWeight');
  const babyIntro = document.getElementById('babyIntro');
  const babyAvatarUrl = document.getElementById('babyAvatarUrl');
  const babyAvatar = document.getElementById('babyAvatar');
  const avatarPlaceholder = document.getElementById('avatarPlaceholder');
  const saveBabyBtn = document.getElementById('saveBaby');

  function renderBaby(data) {
    babyName.value = data.name || '';
    babyBirthDate.value = data.birthDate || '';
    babyHeight.value = data.birthHeight || '';
    babyWeight.value = data.birthWeight || '';
    babyIntro.value = data.intro || '';
    babyAvatarUrl.value = data.avatar || '';
    if (data.avatar) {
      babyAvatar.src = data.avatar;
      babyAvatar.classList.remove('hidden');
      avatarPlaceholder.classList.add('hidden');
    } else {
      babyAvatar.classList.add('hidden');
      avatarPlaceholder.classList.remove('hidden');
    }
  }

  getBaby().then(renderBaby).catch(() => {});

  saveBabyBtn.addEventListener('click', () => {
    const data = {
      name: babyName.value.trim(),
      birthDate: babyBirthDate.value,
      birthHeight: babyHeight.value.trim(),
      birthWeight: babyWeight.value.trim(),
      intro: babyIntro.value.trim(),
      avatar: babyAvatarUrl.value.trim()
    };
    saveBaby(data).then(() => {
      renderBaby(data);
      if (data.avatar) {
        babyAvatar.src = data.avatar;
        babyAvatar.classList.remove('hidden');
        avatarPlaceholder.classList.add('hidden');
      }
      alert('保存成功');
    }).catch(() => alert('保存失败'));
  });

  // 育儿军规
  const ruleInput = document.getElementById('ruleInput');
  const addRuleBtn = document.getElementById('addRule');
  const rulesList = document.getElementById('rulesList');

  function renderRules(list) {
    if (!list || list.length === 0) {
      rulesList.innerHTML = '<li class="empty">还没有军规，来写第一条吧～</li>';
      return;
    }
    rulesList.innerHTML = list.map(item =>
      '<li><span class="content">' + escapeHtml(item.content) + '</span><div class="time">' + formatTime(item.time) + '</div></li>'
    ).join('');
  }

  getRules().then(renderRules).catch(() => { rulesList.innerHTML = '<li class="empty">加载失败</li>'; });

  addRuleBtn.addEventListener('click', () => {
    const content = ruleInput.value.trim();
    if (!content) return;
    addRule(content).then(() => {
      ruleInput.value = '';
      return getRules();
    }).then(renderRules).catch(() => alert('添加失败'));
  });

  // 爱的碎碎念
  const noteInput = document.getElementById('noteInput');
  const addNoteBtn = document.getElementById('addNote');
  const notesList = document.getElementById('notesList');

  function renderNotes(list) {
    if (!list || list.length === 0) {
      notesList.innerHTML = '<li class="empty">还没有碎碎念，写一句给宝宝的话吧～</li>';
      return;
    }
    notesList.innerHTML = list.map(item =>
      '<li><span class="content">' + escapeHtml(item.content) + '</span><div class="time">' + formatTime(item.time) + '</div></li>'
    ).join('');
  }

  function escapeHtml(s) {
    const div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  getNotes().then(renderNotes).catch(() => { notesList.innerHTML = '<li class="empty">加载失败</li>'; });

  addNoteBtn.addEventListener('click', () => {
    const content = noteInput.value.trim();
    if (!content) return;
    addNote(content).then(() => {
      noteInput.value = '';
      return getNotes();
    }).then(renderNotes).catch(() => alert('添加失败'));
  });
})();
