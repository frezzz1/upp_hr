const candidates = [
    { 
        id: 1, name: 'Шереметьев Павел', role: 'Backend', level: 'SENIOR', score: 92, date: '2ч назад', exp: '5 лет',
        summary: 'Идеальное попадание в стек. Глубокие знания инфраструктуры и паттернов проектирования.',
        recommendation: 'Срочно назначать техническое интервью. Потенциальный техлид.',
        raw: 'Python Backend Developer. Stack: FastAPI, PostgreSQL, Kafka, Redis, Docker, Kubernetes...',
        matched: ['Python', 'FastAPI', 'PostgreSQL', 'Kafka'],
        missing: [{name: 'English C1', type: 'Nice'}]
    },
    { 
        id: 2, name: 'Ильин Артем', role: 'Frontend', level: 'MIDDLE', score: 65, date: '5ч назад', exp: '2 года',
        summary: 'Хороший опыт работы с Vue.js, но есть пробелы в архитектуре и тестировании.',
        recommendation: 'Можно рассмотреть на позицию Middle с испытательным сроком.',
        raw: 'Frontend Engineer. Vue 3, Pinia, Tailwind, Webpack, JS/TS...',
        matched: ['Vue 3', 'TypeScript'],
        missing: [{name: 'Unit Testing', type: 'Crit'}]
    },
    { 
        id: 3, name: 'Бариев Даниил', role: 'Backend', level: 'MIDDLE', score: 88, date: '1д назад', exp: '3 года',
        summary: 'Уверенный Middle специалист с хорошим знанием Django.',
        recommendation: 'Подходит для продуктовой разработки.',
        raw: 'Python/Django Developer...',
        matched: ['Python', 'Django', 'SQL'],
        missing: [{name: 'FastAPI', type: 'Nice'}]
    }
];

let selectedId = null;

function init() {
    renderList();
    updateStats();

    document.getElementById('btnInterview').addEventListener('click', openModal);
    document.querySelector('.modal__close').addEventListener('click', closeModal);
    document.querySelector('.modal__overlay').addEventListener('click', closeModal);
    document.getElementById('btnModalCancel').addEventListener('click', closeModal);
    document.getElementById('btnModalSubmit').addEventListener('click', () => {
        alert('Приглашение отправлено!');
        closeModal();
    });
}

function updateStats() {
    document.getElementById('statTotal').innerText = candidates.length;
    document.getElementById('statTop').innerText = candidates.filter(c => c.score > 80).length;
    document.getElementById('foundCount').innerText = candidates.length;
}

function renderList() {
    const list = document.getElementById('candidatesList');
    list.innerHTML = '';

    candidates.forEach(c => {
        const item = document.createElement('div');
        const isActive = c.id === selectedId;
        const scoreClass = c.score > 80 ? 'candidate-card__score--high' : 'candidate-card__score--medium';

        item.className = `candidate-card ${isActive ? 'candidate-card--active' : ''}`;
        item.innerHTML = `
            <div class="candidate-card__header">
                <span class="candidate-card__name">${c.name}</span>
                <span class="candidate-card__score ${scoreClass}">${c.score}%</span>
            </div>
            <div class="candidate-card__footer">
                <span>${c.role}</span>
                <span>${c.date}</span>
            </div>
        `;
        item.onclick = () => selectCandidate(c.id);
        list.appendChild(item);
    });
}

function selectCandidate(id) {
    selectedId = id;
    renderList();

    const c = candidates.find(item => item.id === id);
    
    document.getElementById('emptyState').style.display = 'none';
    const view = document.getElementById('detailsView');
    view.classList.remove('details--hidden');

    document.getElementById('dName').innerText = c.name;
    document.getElementById('dAvatar').innerText = c.name[0];
    document.getElementById('mCandidateName').innerText = c.name;
    document.getElementById('dLevel').innerText = c.level;
    document.getElementById('dRole').innerText = c.role;
    document.getElementById('dScore').innerText = c.score + '%';
    document.getElementById('dTime').innerText = c.date;
    document.getElementById('dSummary').innerText = c.summary;
    document.getElementById('dRecommendation').innerText = c.recommendation;
    document.getElementById('dRaw').innerText = c.raw;

    const matchedContainer = document.getElementById('dTagsMatched');
    matchedContainer.innerHTML = c.matched.map(t => `<span class="tag">${t}</span>`).join('');
    document.getElementById('dMatchCount').innerText = c.matched.length;

    const missingContainer = document.getElementById('dTagsMissing');
    missingContainer.innerHTML = c.missing.map(m => `
        <div class="tag-item">
            <span>${m.name}</span>
            <span class="tag-item__badge">${m.type}</span>
        </div>
    `).join('');
}

function openModal() {
    document.getElementById('modalInterview').classList.add('modal--active');
}

function closeModal() {
    document.getElementById('modalInterview').classList.remove('modal--active');
}

init();