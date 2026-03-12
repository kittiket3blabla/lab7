let habits = [
    { id: '1', name: 'Зарядка', streak: 9, done: true },
    { id: '2', name: 'Медитация', streak: 12, done: true },
    { id: '3', name: 'Чтение', streak: 10, done: false },
    { id: '4', name: 'Вода 2л', streak: 8, done: false }
];

let profile = {
    name: 'Тихон Жизневский',
    username: '@tihon_dev',
    email: 'Tihon@example.com',
    city: 'Санкт-Петербург',
    goal: '10,000 шагов в день'
};

document.addEventListener('DOMContentLoaded', () => {
    renderHabits();
    updateStats();
    setupNavigation();
    
    // Добавление новой привычки
    document.getElementById('addHabitBtn').onclick = () => {
        const input = document.getElementById('habitInput');
        if (input.value.trim()) {
            habits.push({
                id: Date.now().toString(),
                name: input.value,
                streak: 0,
                done: false
            });
            input.value = '';
            renderHabits();
            updateStats();
        }
    };
});

function renderHabits() {
    const container = document.getElementById('habitsContainer');
    container.innerHTML = '';
    
    habits.forEach(habit => {
        const div = document.createElement('div');
        div.className = 'habit-card';
        div.innerHTML = `
            <div>
                <span class="habit-name">${habit.name}</span>
                <span class="habit-streak">🔥 ${habit.streak} дней</span>
            </div>
            <input type="checkbox" class="habit-check" ${habit.done ? 'checked' : ''}>
        `;
        
        div.querySelector('input').onchange = (e) => {
            habit.done = e.target.checked;
            updateStats();
        };
        
        container.appendChild(div);
    });
}

function updateStats() {
    const done = habits.filter(h => h.done).length;
    document.getElementById('completedToday').innerText = done;
    document.getElementById('totalHabits').innerText = habits.length;
    
    // Круговой прогресс
    const percent = Math.round((done / habits.length) * 100) || 0;
    const circle = document.getElementById('progressCircle');
    if(circle) {
        const offset = 339.292 - (percent / 100) * 339.292;
        circle.style.strokeDashoffset = offset;
        document.getElementById('progressPercent').innerText = percent + '%';
    }
}

function setupNavigation() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            
            const screenId = 'screen' + btn.dataset.screen.charAt(0).toUpperCase() + btn.dataset.screen.slice(1);
            document.getElementById(screenId).classList.add('active');
            btn.classList.add('active');
        };
    });
}