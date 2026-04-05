// Завдання 1: Запуск основної логіки після завантаження документа
document.addEventListener("DOMContentLoaded", () => {

    // Завдання 4: Робота з даними (масиви та об'єкти)
    const projectsData = [
        {
            id: 1,
            title: "Медичний чат-бот",
            desc: "Програма на C++, яка симулює спілкування з користувачем та допомагає з плануванням візитів до лікаря.",
            tags: ["C++", "Алгоритми"]
        },
        {
            id: 2,
            title: "Калькулятор калорій",
            desc: "Простенький калькулятор, який допомагає при схудненні чи набору ваги.",
            tags: ["C++", "Основи"]
        },
        {
            id: 3,
            title: "Консольна гра 'Змійка'",
            desc: "Класична гра, реалізована в терміналі з використанням структур даних.",
            tags: ["C++", "Ігри"]
        },
        {
            id: 4,
            title: "Веб-портфоліо",
            desc: "Персональний сайт-візитка, створений для демонстрації навичок.",
            tags: ["HTML", "CSS", "JavaScript"]
        }
    ];

    // Завдання 5: Керування станом інтерфейсу
    let appState = {
        searchQuery: ""
    };

    // Знаходимо необхідні елементи DOM
    const projectsGrid = document.getElementById("projects-grid");
    const projectControls = document.getElementById("project-controls");

    // Виконуємо логіку тільки якщо ми на сторінці з проєктами (index.html)
    if (projectsGrid && projectControls) {

        // Динамічне створення елементів керування
        const searchInput = document.createElement("input");
        searchInput.type = "text";
        searchInput.placeholder = "Шукати за назвою або тегом...";
        searchInput.style.padding = "10px";
        searchInput.style.width = "100%";
        searchInput.style.maxWidth = "400px";
        searchInput.style.borderRadius = "5px";
        searchInput.style.border = "1px solid #ccc";
        searchInput.style.fontSize = "16px";

        projectControls.appendChild(searchInput);

        // Завдання 2: Обробка подій користувача
        searchInput.addEventListener("input", (event) => {
            // Оновлюємо керований стан
            appState.searchQuery = event.target.value.toLowerCase().trim();
            // Викликаємо функцію рендеру для оновлення сторінки
            renderProjects();
        });

        // Завдання 3: Динамічне оновлення DOM
        function renderProjects() {
            // Очищаємо контейнер перед новим малюванням
            projectsGrid.innerHTML = "";

            // Фільтруємо дані на основі поточного стану (пошукового запиту)
            const filteredProjects = projectsData.filter(project => {
                const matchTitle = project.title.toLowerCase().includes(appState.searchQuery);
                const matchDesc = project.desc.toLowerCase().includes(appState.searchQuery);
                const matchTags = project.tags.some(tag => tag.toLowerCase().includes(appState.searchQuery));

                return matchTitle || matchDesc || matchTags;
            });

            // Якщо після фільтрації нічого не знайдено
            if (filteredProjects.length === 0) {
                projectsGrid.innerHTML = "<p style='grid-column: 1 / -1; text-align: center;'>Проєктів за вашим запитом не знайдено.</p>";
                return;
            }

            // Динамічно створюємо HTML для кожного знайденого проєкту
            filteredProjects.forEach(project => {
                const article = document.createElement("article");
                article.className = "card";

                const title = document.createElement("h3");
                title.textContent = project.title;

                const desc = document.createElement("p");
                desc.textContent = project.desc;

                const tags = document.createElement("small");
                tags.innerHTML = `<strong>Теги:</strong> ${project.tags.join(', ')}`;
                tags.style.display = "block";
                tags.style.marginTop = "10px";
                tags.style.color = "#666";

                // Додаємо елементи до картки
                article.appendChild(title);
                article.appendChild(desc);
                article.appendChild(tags);

                // Додаємо картку до сітки
                projectsGrid.appendChild(article);
            });
        }

        renderProjects();
    }
});