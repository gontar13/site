// Плавная прокрутка к якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 140,
                behavior: 'smooth'
            });
            
            // Добавляем активный класс к навигационной ссылке
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// Обработка кликов на скриншотах
document.querySelectorAll('.screenshot-preview').forEach(preview => {
    preview.addEventListener('click', function() {
        const imageUrl = this.getAttribute('data-image');
        const caption = this.querySelector('p').textContent;
        
        // Устанавливаем изображение в модальное окно
        document.getElementById('modalImage').src = imageUrl;
        document.getElementById('modalCaption').textContent = caption;
        
        // Показываем модальное окно
        document.getElementById('screenshotModal').style.display = 'block';
    });
});

// Закрытие модального окна
document.querySelector('.close-modal').addEventListener('click', function() {
    document.getElementById('screenshotModal').style.display = 'none';
});

// Закрытие модального окна при клике вне изображения
window.addEventListener('click', function(e) {
    const modal = document.getElementById('screenshotModal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Закрытие модального окна клавишей ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.getElementById('screenshotModal').style.display = 'none';
    }
});

// Подсветка активного раздела при прокрутке
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Имитация загрузки скриншотов (в реальном проекте здесь будут реальные изображения)
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт отчета по учебной практике загружен');
    console.log('Структура файлов скриншотов:');
    console.log('AIS издательство:');
    console.log('01_main_screen.png - Главный экран');
    console.log('02_orders_screen.png - Экран заказов');
    console.log('03_order_status.png - Статус заказа');
    console.log('04_new_order.png - Создание нового заказа');
    console.log('05_reports.png - Отчеты');
    console.log('06_quick_start.png - Быстрый старт');
    console.log('07_user_manual.png - Руководство пользователя');
    console.log('08_about.png - О программе');
    console.log('');
    console.log('Мобильное приложение:');
    console.log('01_main_screen.png - Главный экран');
    console.log('02_add_book.png - Экран добавления книги');
    console.log('03_book_catalog.png - Каталог книг');
    console.log('04_statistics.png - Статистика');
});