// script.js

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initForm();
    initSearch();
    initSlider();
    initChart();
    fetchWeather();
    loadUsers();
});

let allUsers = [];

// Модуль 1: Fetch API
async function fetchData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        showToast('Помилка завантаження даних з сервера');
        return [];
    }
}

function renderGallery(users) {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = '';
    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${user.name}</h3>
            <p>${user.email}</p>
            <p>${user.phone}</p>
        `;
        gallery.appendChild(card);
    });
}

async function loadUsers() {
    const loader = document.getElementById('loader');
    loader.style.display = 'block';
    allUsers = await fetchData();
    loader.style.display = 'none';
    renderGallery(allUsers);
}

// Модуль 2: Фільтрація та Пошук
function initSearch() {
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase();
        const filtered = allUsers.filter(user => user.name.toLowerCase().includes(query));
        renderGallery(filtered);
        if (filtered.length === 0 && query) {
            document.getElementById('gallery').innerHTML = '<p>Нічого не знайдено</p>';
        }
    });
}

// Модуль 3: LocalStorage
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.classList.add(savedTheme + '-theme');
    themeToggle.addEventListener('click', () => {
        const current = body.classList.contains('light-theme') ? 'light' : 'dark';
        const newTheme = current === 'light' ? 'dark' : 'light';
        body.classList.remove(current + '-theme');
        body.classList.add(newTheme + '-theme');
        localStorage.setItem('theme', newTheme);
    });
}

function initForm() {
    const userNameInput = document.getElementById('user-name');
    const savedName = localStorage.getItem('userName');
    if (savedName) userNameInput.value = savedName;
    userNameInput.addEventListener('input', () => {
        localStorage.setItem('userName', userNameInput.value);
    });
    // Валідація
    userNameInput.addEventListener('blur', () => {
        if (userNameInput.value.length > 2) {
            userNameInput.classList.add('valid');
            userNameInput.classList.remove('invalid');
        } else {
            userNameInput.classList.add('invalid');
            userNameInput.classList.remove('valid');
        }
    });
}

// Модуль 4: Слайдер
function initSlider() {
    // Додати слайди динамічно після завантаження користувачів
    setTimeout(() => {
        const swiperWrapper = document.querySelector('.swiper-wrapper');
        allUsers.slice(0, 5).forEach(user => {
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';
            slide.innerHTML = `<h3>${user.name}</h3><p>${user.email}</p>`;
            swiperWrapper.appendChild(slide);
        });
        const swiper = new Swiper('.swiper', {
            direction: 'horizontal',
            loop: true,
            pagination: { el: '.swiper-pagination' },
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
        });
    }, 1000); // Затримка для завантаження
}

// Графік
function initChart() {
    const ctx = document.getElementById('myChart').getContext('2d');
    const myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Користувач 1', 'Користувач 2', 'Користувач 3', 'Користувач 4', 'Користувач 5'],
            datasets: [{
                label: 'Статистика',
                data: [12, 19, 3, 5, 2],
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: { y: { beginAtZero: true } }
        }
    });
}

// Погода
async function fetchWeather() {
    try {
        // Використовуємо безкоштовний API без ключа для демонстрації
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=50.45&longitude=30.52&current_weather=true');
        const data = await response.json();
        document.getElementById('weather-widget').innerHTML = `Погода в Києві: ${data.current_weather.temperature}°C`;
    } catch (error) {
        document.getElementById('weather-widget').innerHTML = 'Не вдалося завантажити погоду';
    }
}

// Toast повідомлення
function showToast(message) {
    alert(message); // Простий alert, можна замінити на toast
}