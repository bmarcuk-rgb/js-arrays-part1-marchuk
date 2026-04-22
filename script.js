const marchuk_students = [
    { id: 101, name: "Богдан Марчук", age: 21, grade: 98.2, faculty: "IT" },
    { id: 102, name: "Артем Черніков", age: 19, grade: 85.0, faculty: "IT" },
    { id: 103, name: "Ольга Сумська", age: 22, grade: 91.5, faculty: "Design" },
    { id: 104, name: "Ігор Пластун", age: 20, grade: 74.0, faculty: "Management" },
    { id: 105, name: "Віра Холодна", age: 19, grade: 93.0, faculty: "Design" },
    { id: 106, name: "Олександр Довженко", age: 21, grade: 89.5, faculty: "IT" }
];

const container = document.getElementById('studentCards');
const analytics = document.getElementById('analytics');

const renderCards = (data) => {
    container.innerHTML = data.map(s => `
        <div class="card">
            <span class="tag">ID: ${s.id}</span>
            <h3>${s.name}</h3>
            <div class="grade">${s.grade}</div>
            <p>Вік: ${s.age} | Факультет: ${s.faculty}</p>
        </div>
    `).join('');
};

const setActive = (btn) => {
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    analytics.classList.add('hidden');
};

document.getElementById('viewAll').onclick = (e) => {
    setActive(e.target);
    renderCards(marchuk_students);
};

document.getElementById('filterHigh').onclick = (e) => {
    setActive(e.target);
    const high = marchuk_students.filter(s => s.grade >= 90);
    renderCards(high);
};

document.getElementById('filterIT').onclick = (e) => {
    setActive(e.target);
    const it = marchuk_students.filter(s => s.faculty === 'IT');
    renderCards(it);
};

document.getElementById('showAnalysis').onclick = (e) => {
    setActive(e.target);
    const avg = (marchuk_students.reduce((s, st) => s + st.grade, 0) / marchuk_students.length).toFixed(1);
    const best = marchuk_students.sort((a, b) => b.grade - a.grade)[0];
    
    analytics.innerHTML = `
        <div class="stat-item"><h3>${avg}</h3><p>Середній бал</p></div>
        <div class="stat-item"><h3>${best.name}</h3><p>Лідер рейтингу</p></div>
        <div class="stat-item"><h3>${marchuk_students.length}</h3><p>Всього учнів</p></div>
    `;
    analytics.classList.remove('hidden');
    container.innerHTML = '';
};

renderCards(marchuk_students);