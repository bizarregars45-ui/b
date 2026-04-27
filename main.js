const colorThemes = {
    teal: {
        name: 'Бирюзовая',
        light: {
            bg: '#f0fdf4', text: '#134e4a', cardBg: '#ffffff', statsBg: '#ffffff',
            accent: '#0d9488', accentLight: '#ccfbf1', accentDark: '#115e59',
            buttonGradient: 'linear-gradient(135deg, #0d9488, #2dd4bf)',
            successGradient: 'linear-gradient(135deg, #10b981, #34d399)',
            titleGradient: 'linear-gradient(135deg, #0d9488, #2dd4bf)'
        },
        dark: {
            bg: '#0a2b1a', text: '#ccfbf1', cardBg: '#134e4a', statsBg: '#134e4a',
            accent: '#2dd4bf', accentLight: '#115e59', accentDark: '#0f766e',
            buttonGradient: 'linear-gradient(135deg, #14b8a6, #2dd4bf)',
            successGradient: 'linear-gradient(135deg, #10b981, #34d399)',
            titleGradient: 'linear-gradient(135deg, #2dd4bf, #14b8a6)'
        }
    },
    blue: {
        name: 'Синяя',
        light: {
            bg: '#eff6ff', text: '#1e3a8a', cardBg: '#ffffff', statsBg: '#ffffff',
            accent: '#3b82f6', accentLight: '#dbeafe', accentDark: '#1e3a8a',
            buttonGradient: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
            successGradient: 'linear-gradient(135deg, #06b6d4, #22d3ee)',
            titleGradient: 'linear-gradient(135deg, #3b82f6, #60a5fa)'
        },
        dark: {
            bg: '#0f172a', text: '#93c5fd', cardBg: '#1e293b', statsBg: '#1e293b',
            accent: '#60a5fa', accentLight: '#1e3a8a', accentDark: '#3b82f6',
            buttonGradient: 'linear-gradient(135deg, #3b82f6, #818cf8)',
            successGradient: 'linear-gradient(135deg, #06b6d4, #22d3ee)',
            titleGradient: 'linear-gradient(135deg, #60a5fa, #818cf8)'
        }
    },
    purple: {
        name: 'Фиолетовая',
        light: {
            bg: '#faf5ff', text: '#4a1d6d', cardBg: '#ffffff', statsBg: '#ffffff',
            accent: '#8b5cf6', accentLight: '#f3e8ff', accentDark: '#6d28d9',
            buttonGradient: 'linear-gradient(135deg, #8b5cf6, #c084fc)',
            successGradient: 'linear-gradient(135deg, #10b981, #34d399)',
            titleGradient: 'linear-gradient(135deg, #8b5cf6, #c084fc)'
        },
        dark: {
            bg: '#1a0b2e', text: '#e9d5ff', cardBg: '#2d1b4e', statsBg: '#2d1b4e',
            accent: '#a78bfa', accentLight: '#4c1d95', accentDark: '#5b21b6',
            buttonGradient: 'linear-gradient(135deg, #a855f7, #c084fc)',
            successGradient: 'linear-gradient(135deg, #10b981, #34d399)',
            titleGradient: 'linear-gradient(135deg, #a855f7, #c084fc)'
        }
    },
    warm: {
        name: 'Тёплая',
        light: {
            bg: '#fef3c7', text: '#78350f', cardBg: '#ffffff', statsBg: '#ffffff',
            accent: '#d97706', accentLight: '#fef3c7', accentDark: '#b45309',
            buttonGradient: 'linear-gradient(135deg, #d97706, #fbbf24)',
            successGradient: 'linear-gradient(135deg, #78716c, #a8a29e)',
            titleGradient: 'linear-gradient(135deg, #d97706, #fbbf24)'
        },
        dark: {
            bg: '#1c1917', text: '#fed7aa', cardBg: '#292524', statsBg: '#292524',
            accent: '#fbbf24', accentLight: '#78350f', accentDark: '#d97706',
            buttonGradient: 'linear-gradient(135deg, #d97706, #fbbf24)',
            successGradient: 'linear-gradient(135deg, #78716c, #a8a29e)',
            titleGradient: 'linear-gradient(135deg, #fbbf24, #f59e0b)'
        }
    },
    green: {
        name: 'Зелёная',
        light: {
            bg: '#f0fdf4', text: '#14532d', cardBg: '#ffffff', statsBg: '#ffffff',
            accent: '#16a34a', accentLight: '#dcfce7', accentDark: '#15803d',
            buttonGradient: 'linear-gradient(135deg, #16a34a, #4ade80)',
            successGradient: 'linear-gradient(135deg, #facc15, #fde047)',
            titleGradient: 'linear-gradient(135deg, #16a34a, #4ade80)'
        },
        dark: {
            bg: '#0a2b1a', text: '#bbf7d0', cardBg: '#166534', statsBg: '#166534',
            accent: '#4ade80', accentLight: '#14532d', accentDark: '#16a34a',
            buttonGradient: 'linear-gradient(135deg, #16a34a, #4ade80)',
            successGradient: 'linear-gradient(135deg, #facc15, #fde047)',
            titleGradient: 'linear-gradient(135deg, #4ade80, #22c55e)'
        }
    }
};

let currentColorTheme = localStorage.getItem('colorTheme') || 'teal';
let isDarkTheme = localStorage.getItem('isDarkTheme') === 'true';

function applyColorTheme() {
    const theme = colorThemes[currentColorTheme];
    const mode = isDarkTheme ? 'dark' : 'light';
    const colors = theme[mode];
    
    document.body.style.backgroundColor = colors.bg;
    document.body.style.color = colors.text;
    
    const statsEl = document.querySelector('.stats');
    if (statsEl) {
        statsEl.style.backgroundColor = colors.statsBg;
        statsEl.style.color = colors.text;
    }
    
    document.querySelectorAll('.card').forEach(card => {
        card.style.backgroundColor = colors.cardBg;
    });
    
    document.querySelectorAll('.card-body').forEach(body => {
        body.style.backgroundColor = colors.cardBg;
    });
    
    const primaryHeader = document.querySelector('.card-header.bg-primary');
    if (primaryHeader) primaryHeader.style.background = colors.buttonGradient;
    
    const successHeader = document.querySelector('.card-header.bg-success');
    if (successHeader) successHeader.style.background = colors.successGradient;
    
    const crosswordBg = document.querySelector('.crossword-bg');
    if (crosswordBg) {
        crosswordBg.style.backgroundColor = isDarkTheme ? colors.bg : '#ffffff';
        crosswordBg.style.borderColor = colors.accentLight;
    }
    
    const primaryBtn = document.querySelector('.btn-primary');
    if (primaryBtn) primaryBtn.style.background = colors.buttonGradient;
    
    const successBtn = document.querySelector('.btn-success');
    if (successBtn) successBtn.style.background = colors.successGradient;
    
    const h1 = document.querySelector('h1');
    if (h1) {
        h1.style.background = colors.titleGradient;
        h1.style.webkitBackgroundClip = 'text';
        h1.style.backgroundClip = 'text';
        h1.style.color = 'transparent';
    }
    
    document.querySelectorAll('.black-cell').forEach(cell => {
        cell.style.backgroundColor = colors.accentDark;
    });
    
    const style = document.createElement('style');
    style.textContent = `
        .numbered-cell::before { color: ${colors.accent} !important; }
        .clue-item:hover { background-color: ${colors.accentLight} !important; }
        .clue-item.selected { background-color: ${colors.accentLight} !important; border-left-color: ${colors.accent} !important; }
        .table-primary { background-color: ${colors.accentLight} !important; }
        .progress-bar { background: ${colors.buttonGradient} !important; }
        .crossword-cell input:focus { background-color: ${colors.accentLight} !important; }
    `;
    const oldStyle = document.getElementById('dynamic-theme-style');
    if (oldStyle) oldStyle.remove();
    style.id = 'dynamic-theme-style';
    document.head.appendChild(style);
}

function setColorTheme(themeName) {
    currentColorTheme = themeName;
    localStorage.setItem('colorTheme', themeName);
    applyColorTheme();
}

function toggleDarkMode() {
    isDarkTheme = !isDarkTheme;
    localStorage.setItem('isDarkTheme', isDarkTheme);
    document.body.classList.toggle('dark-theme', isDarkTheme);
    const toggleBtn = document.getElementById('themeToggleBtn');
    if (toggleBtn) {
        toggleBtn.textContent = isDarkTheme ? 'Светлая тема' : 'Тёмная тема';
    }
    applyColorTheme();
}

// ========== БАЗА ДАННЫХ: СЛОВА И ОПРЕДЕЛЕНИЯ ==========
const wordDatabase = [
    { word: "КОТ", definition: "Домашнее животное семейства кошачьих", topic: "animals", length: 3 },
    { word: "СОБАКА", definition: "Домашнее животное, друг человека", topic: "animals", length: 6 },
    { word: "МЕДВЕДЬ", definition: "Крупный лесной зверь с густым мехом", topic: "animals", length: 7 },
    { word: "ЛИСА", definition: "Хищное животное с рыжим мехом и пушистым хвостом", topic: "animals", length: 4 },
    { word: "ВОЛК", definition: "Хищное животное, предок домашней собаки", topic: "animals", length: 4 },
    { word: "ЗАЯЦ", definition: "Пушистый зверёк с длинными ушами", topic: "animals", length: 5 },
    { word: "ТИГР", definition: "Крупная дикая кошка с полосатой шкурой", topic: "animals", length: 4 },
    { word: "ЛЕВ", definition: "Царь зверей, крупная кошка с гривой", topic: "animals", length: 3 },
    { word: "СЛОН", definition: "Крупное животное с хоботом и бивнями", topic: "animals", length: 4 },
    { word: "ЖИРАФ", definition: "Самое высокое животное на Земле", topic: "animals", length: 6 },
    { word: "ЗЕБРА", definition: "Африканское животное с полосатой окраской", topic: "animals", length: 5 },
    { word: "ОБЕЗЬЯНА", definition: "Примат, ближайший родственник человека", topic: "animals", length: 8 },
    { word: "КЕНГУРУ", definition: "Сумчатое животное, передвигающееся прыжками", topic: "animals", length: 7 },
    { word: "ПАНДА", definition: "Чёрно-белый медведь из Китая", topic: "animals", length: 5 },
    { word: "НОСОРОГ", definition: "Крупное животное с рогом на носу", topic: "animals", length: 7 },
    { word: "БЕГЕМОТ", definition: "Крупное травоядное, живущее в воде", topic: "animals", length: 8 },
    { word: "ВРАЧ", definition: "Специалист по лечению болезней", topic: "professions", length: 4 },
    { word: "УЧИТЕЛЬ", definition: "Человек, передающий знания", topic: "professions", length: 7 },
    { word: "ИНЖЕНЕР", definition: "Специалист по проектированию техники", topic: "professions", length: 7 },
    { word: "СТРОИТЕЛЬ", definition: "Человек, возводящий здания", topic: "professions", length: 9 },
    { word: "ПОВАР", definition: "Специалист по приготовлению пищи", topic: "professions", length: 5 },
    { word: "ПИЛОТ", definition: "Человек, управляющий самолётом", topic: "professions", length: 5 },
    { word: "КОСМОНАВТ", definition: "Человек, совершающий полёты в космос", topic: "professions", length: 9 },
    { word: "АРТИСТ", definition: "Человек, выступающий на сцене", topic: "professions", length: 6 },
    { word: "МУЗЫКАНТ", definition: "Человек, играющий на музыкальных инструментах", topic: "professions", length: 8 },
    { word: "ПРОГРАММИСТ", definition: "Специалист по написанию компьютерных программ", topic: "professions", length: 11 },
    { word: "АРХИТЕКТОР", definition: "Специалист по проектированию зданий", topic: "professions", length: 10 },
    { word: "АДВОКАТ", definition: "Защитник в суде", topic: "professions", length: 7 },
    { word: "ЖУРНАЛИСТ", definition: "Человек, собирающий и публикующий новости", topic: "professions", length: 9 },
    { word: "РЕКА", definition: "Естественный водный поток", topic: "geography", length: 4 },
    { word: "ОЗЕРО", definition: "Водоём, окружённый сушей", topic: "geography", length: 5 },
    { word: "ГОРА", definition: "Высокий рельеф земной поверхности", topic: "geography", length: 4 },
    { word: "МОРЕ", definition: "Часть океана, отделённая сушей", topic: "geography", length: 4 },
    { word: "ОКЕАН", definition: "Самый крупный водоём на Земле", topic: "geography", length: 5 },
    { word: "ПУСТЫНЯ", definition: "Обширная территория с засушливым климатом", topic: "geography", length: 7 },
    { word: "ЛЕС", definition: "Большая территория, заросшая деревьями", topic: "geography", length: 3 },
    { word: "СТОЛИЦА", definition: "Главный город государства", topic: "geography", length: 7 },
    { word: "ОСТРОВ", definition: "Участок суши, окружённый водой", topic: "geography", length: 6 },
    { word: "ПОЛУОСТРОВ", definition: "Часть суши, вдающаяся в море", topic: "geography", length: 10 },
    { word: "АТОМ", definition: "Наименьшая частица химического элемента", topic: "science", length: 4 },
    { word: "МОЛЕКУЛА", definition: "Частица вещества, состоящая из атомов", topic: "science", length: 8 },
    { word: "ЭЛЕКТРОН", definition: "Отрицательно заряженная элементарная частица", topic: "science", length: 8 },
    { word: "ПРОТОН", definition: "Положительно заряженная частица в ядре атома", topic: "science", length: 6 },
    { word: "НЕЙТРОН", definition: "Нейтральная частица в ядре атома", topic: "science", length: 7 },
    { word: "ДНК", definition: "Носитель генетической информации", topic: "science", length: 3 },
    { word: "ВИРУС", definition: "Неклеточный инфекционный агент", topic: "science", length: 5 },
    { word: "БАКТЕРИЯ", definition: "Одноклеточный микроорганизм", topic: "science", length: 8 },
    { word: "ГЕН", definition: "Участок ДНК, отвечающий за признак", topic: "science", length: 3 },
    { word: "ПУШКИН", definition: "Великий русский поэт, автор 'Евгения Онегина'", topic: "literature", length: 6 },
    { word: "ТОЛСТОЙ", definition: "Автор романа 'Война и мир'", topic: "literature", length: 7 },
    { word: "ЧЕХОВ", definition: "Мастер короткого рассказа, автор 'Вишнёвого сада'", topic: "literature", length: 5 },
    { word: "ГОГОЛЬ", definition: "Автор 'Мёртвых душ' и 'Ревизора'", topic: "literature", length: 6 },
    { word: "ЕСЕНИН", definition: "Русский поэт, певец родной природы", topic: "literature", length: 6 },
    { word: "КРЫЛОВ", definition: "Баснописец, автор 'Вороны и лисицы'", topic: "literature", length: 6 },
    { word: "БУЛГАКОВ", definition: "Автор романа 'Мастер и Маргарита'", topic: "literature", length: 9 },
    { word: "БАСНЯ", definition: "Короткий стихотворный рассказ с моралью", topic: "literature", length: 5 },
    { word: "ПОЭМА", definition: "Крупное стихотворное произведение", topic: "literature", length: 5 },
    { word: "РОМАН", definition: "Крупное повествовательное произведение", topic: "literature", length: 5 },
    { word: "КУЛИКОВО", definition: "Поле знаменитой битвы 1380 года", topic: "history", length: 8 },
    { word: "НЕВСКИЙ", definition: "Князь, победивший шведов на Неве", topic: "history", length: 7 },
    { word: "ПЁТР", definition: "Первый император России", topic: "history", length: 4 },
    { word: "РИМ", definition: "Древний город, столица великой империи", topic: "history", length: 3 },
    { word: "ГРЕЦИЯ", definition: "Родина Олимпийских игр и демократии", topic: "history", length: 6 },
    { word: "ЕГИПЕТ", definition: "Страна пирамид и фараонов", topic: "history", length: 6 },
    { word: "СУВОРОВ", definition: "Великий русский полководец", topic: "history", length: 7 },
    { word: "ГАГАРИН", definition: "Первый космонавт Земли", topic: "history", length: 7 },
    { word: "ТЕОРЕМА", definition: "Утверждение, требующее доказательства", topic: "mathematics", length: 7 },
    { word: "АКСИОМА", definition: "Исходное утверждение, принимаемое без доказательства", topic: "mathematics", length: 7 },
    { word: "УРАВНЕНИЕ", definition: "Равенство с неизвестным", topic: "mathematics", length: 8 },
    { word: "ФУНКЦИЯ", definition: "Зависимость одной переменной от другой", topic: "mathematics", length: 7 },
    { word: "КВАДРАТ", definition: "Прямоугольник с равными сторонами", topic: "mathematics", length: 6 },
    { word: "ТРЕУГОЛЬНИК", definition: "Геометрическая фигура с тремя углами", topic: "mathematics", length: 10 },
    { word: "ДРОБЬ", definition: "Число, состоящее из числителя и знаменателя", topic: "mathematics", length: 5 },
    { word: "КЛЕТКА", definition: "Основная структурная единица живого организма", topic: "biology", length: 6 },
    { word: "ЭВОЛЮЦИЯ", definition: "Процесс развития живой природы", topic: "biology", length: 8 },
    { word: "ГЕНЕТИКА", definition: "Наука о наследственности и изменчивости", topic: "biology", length: 8 },
    { word: "БЕЛОК", definition: "Органическое вещество, основа жизни", topic: "biology", length: 5 },
    { word: "ГРАВИТАЦИЯ", definition: "Сила притяжения тел", topic: "physics", length: 10 },
    { word: "ЭНЕРГИЯ", definition: "Способность совершать работу", topic: "physics", length: 7 },
    { word: "МАССА", definition: "Мера инертности тела", topic: "physics", length: 5 },
    { word: "ИМПУЛЬС", definition: "Произведение массы на скорость", topic: "physics", length: 7 },
    { word: "КИСЛОТА", definition: "Вещество с pH меньше 7", topic: "chemistry", length: 6 },
    { word: "ЩЕЛОЧЬ", definition: "Вещество с pH больше 7", topic: "chemistry", length: 6 },
    { word: "ИОН", definition: "Заряженная частица", topic: "chemistry", length: 3 },
    { word: "МОЛЬ", definition: "Единица количества вещества", topic: "chemistry", length: 4 },
    { word: "АЛГОРИТМ", definition: "Последовательность действий для решения задачи", topic: "informatics", length: 8 },
    { word: "ПРОГРАММА", definition: "Набор инструкций для компьютера", topic: "informatics", length: 8 },
    { word: "БАЙТ", definition: "Единица измерения информации", topic: "informatics", length: 4 },
    { word: "БРАУЗЕР", definition: "Программа для просмотра веб-страниц", topic: "informatics", length: 7 },
    { word: "РЕПИН", definition: "Художник, автор 'Бурлаки на Волге'", topic: "art", length: 5 },
    { word: "ЛЕВИТАН", definition: "Пейзажист, автор 'Золотой осени'", topic: "art", length: 7 },
    { word: "ШИШКИН", definition: "Художник, автор 'Утра в сосновом лесу'", topic: "art", length: 7 },
    { word: "КРАСКА", definition: "Материал для живописи", topic: "art", length: 6 },
    { word: "ФУТБОЛ", definition: "Командная игра с мячом, где нужно забить гол", topic: "sport", length: 6 },
    { word: "БАСКЕТБОЛ", definition: "Игра, в которой мяч забрасывают в кольцо", topic: "sport", length: 9 },
    { word: "ХОККЕЙ", definition: "Игра с шайбой на льду", topic: "sport", length: 6 },
    { word: "ТЕННИС", definition: "Игра ракеткой с мячом на корте", topic: "sport", length: 6 },
    { word: "ГАЛАКТИКА", definition: "Гигантское скопление звёзд", topic: "astronomy", length: 9 },
    { word: "ЗВЕЗДА", definition: "Небесное тело, излучающее свет", topic: "astronomy", length: 6 },
    { word: "ПЛАНЕТА", definition: "Небесное тело, вращающееся вокруг звезды", topic: "astronomy", length: 7 },
    { word: "ЛУНА", definition: "Естественный спутник Земли", topic: "astronomy", length: 4 },
    { word: "ГЛАГОЛ", definition: "Часть речи, обозначающая действие", topic: "russian", length: 6 },
    { word: "СУЩЕСТВИТЕЛЬНОЕ", definition: "Часть речи, называющая предмет", topic: "russian", length: 14 },
    { word: "ПРИЛАГАТЕЛЬНОЕ", definition: "Часть речи, обозначающая признак", topic: "russian", length: 14 },
    { word: "ПРЕДЛОГ", definition: "Служебная часть речи", topic: "russian", length: 7 },
    { word: "BOOK", definition: "Книга по-английски", topic: "english", length: 4 },
    { word: "HOUSE", definition: "Дом на английском языке", topic: "english", length: 5 },
    { word: "SCHOOL", definition: "Школа на английском языке", topic: "english", length: 6 },
    { word: "FRIEND", definition: "Друг на английском языке", topic: "english", length: 6 },
    { word: "ПРИРОДА", definition: "Окружающий мир во всём многообразии", topic: "ecology", length: 7 },
    { word: "ЭКОСИСТЕМА", definition: "Единство живых организмов и среды", topic: "ecology", length: 10 },
    { word: "ОТХОДЫ", definition: "Материалы, подлежащие утилизации", topic: "ecology", length: 6 },
    { word: "ЗАЩИТА", definition: "Комплекс мер по сохранению природы", topic: "ecology", length: 6 },
    { word: "РЫНОК", definition: "Система экономических отношений", topic: "economics", length: 5 },
    { word: "ДЕНЬГИ", definition: "Всемирный эквивалент стоимости", topic: "economics", length: 6 },
    { word: "БАНК", definition: "Финансовое учреждение", topic: "economics", length: 4 },
    { word: "КРЕДИТ", definition: "Деньги, взятые взаймы под проценты", topic: "economics", length: 6 },
    { word: "ЗАРПЛАТА", definition: "Денежное вознаграждение за труд", topic: "economics", length: 8 },
    // animals (уже было 16 — оставляем как есть)
    { word: "КОТ", definition: "Домашнее животное семейства кошачьих", topic: "animals", length: 3 },
    { word: "СОБАКА", definition: "Домашнее животное, друг человека", topic: "animals", length: 6 },
    { word: "МЕДВЕДЬ", definition: "Крупный лесной зверь с густым мехом", topic: "animals", length: 7 },
    { word: "ЛИСА", definition: "Хищное животное с рыжим мехом и пушистым хвостом", topic: "animals", length: 4 },
    { word: "ВОЛК", definition: "Хищное животное, предок домашней собаки", topic: "animals", length: 4 },
    { word: "ЗАЯЦ", definition: "Пушистый зверёк с длинными ушами", topic: "animals", length: 5 },
    { word: "ТИГР", definition: "Крупная дикая кошка с полосатой шкурой", topic: "animals", length: 4 },
    { word: "ЛЕВ", definition: "Царь зверей, крупная кошка с гривой", topic: "animals", length: 3 },
    { word: "СЛОН", definition: "Крупное животное с хоботом и бивнями", topic: "animals", length: 4 },
    { word: "ЖИРАФ", definition: "Самое высокое животное на Земле", topic: "animals", length: 6 },
    { word: "ЗЕБРА", definition: "Африканское животное с полосатой окраской", topic: "animals", length: 5 },
    { word: "ОБЕЗЬЯНА", definition: "Примат, ближайший родственник человека", topic: "animals", length: 8 },
    { word: "КЕНГУРУ", definition: "Сумчатое животное, передвигающееся прыжками", topic: "animals", length: 7 },
    { word: "ПАНДА", definition: "Чёрно-белый медведь из Китая", topic: "animals", length: 5 },
    { word: "НОСОРОГ", definition: "Крупное животное с рогом на носу", topic: "animals", length: 7 },
    { word: "БЕГЕМОТ", definition: "Крупное травоядное, живущее в воде", topic: "animals", length: 8 },

    // professions (было 12 -> добавил ещё 4)
    { word: "ВРАЧ", definition: "Специалист по лечению болезней", topic: "professions", length: 4 },
    { word: "УЧИТЕЛЬ", definition: "Человек, передающий знания", topic: "professions", length: 7 },
    { word: "ИНЖЕНЕР", definition: "Специалист по проектированию техники", topic: "professions", length: 7 },
    { word: "СТРОИТЕЛЬ", definition: "Человек, возводящий здания", topic: "professions", length: 9 },
    { word: "ПОВАР", definition: "Специалист по приготовлению пищи", topic: "professions", length: 5 },
    { word: "ПИЛОТ", definition: "Человек, управляющий самолётом", topic: "professions", length: 5 },
    { word: "КОСМОНАВТ", definition: "Человек, совершающий полёты в космос", topic: "professions", length: 9 },
    { word: "АРТИСТ", definition: "Человек, выступающий на сцене", topic: "professions", length: 6 },
    { word: "МУЗЫКАНТ", definition: "Человек, играющий на музыкальных инструментах", topic: "professions", length: 8 },
    { word: "ПРОГРАММИСТ", definition: "Специалист по написанию компьютерных программ", topic: "professions", length: 11 },
    { word: "АРХИТЕКТОР", definition: "Специалист по проектированию зданий", topic: "professions", length: 10 },
    { word: "АДВОКАТ", definition: "Защитник в суде", topic: "professions", length: 7 },
    { word: "ЖУРНАЛИСТ", definition: "Человек, собирающий и публикующий новости", topic: "professions", length: 9 },
    // ДОБАВЛЕННЫЕ
    { word: "ФЕРМЕР", definition: "Человек, работающий в сельском хозяйстве", topic: "professions", length: 6 },
    { word: "ПОЖАРНЫЙ", definition: "Специалист по тушению пожаров", topic: "professions", length: 8 },
    { word: "ТАКСИСТ", definition: "Водитель такси", topic: "professions", length: 7 },
    { word: "ПЕВЕЦ", definition: "Исполнитель вокальных произведений", topic: "professions", length: 5 },

    // geography (было 10 -> добавил 2)
    { word: "РЕКА", definition: "Естественный водный поток", topic: "geography", length: 4 },
    { word: "ОЗЕРО", definition: "Водоём, окружённый сушей", topic: "geography", length: 5 },
    { word: "ГОРА", definition: "Высокий рельеф земной поверхности", topic: "geography", length: 4 },
    { word: "МОРЕ", definition: "Часть океана, отделённая сушей", topic: "geography", length: 4 },
    { word: "ОКЕАН", definition: "Самый крупный водоём на Земле", topic: "geography", length: 5 },
    { word: "ПУСТЫНЯ", definition: "Обширная территория с засушливым климатом", topic: "geography", length: 7 },
    { word: "ЛЕС", definition: "Большая территория, заросшая деревьями", topic: "geography", length: 3 },
    { word: "СТОЛИЦА", definition: "Главный город государства", topic: "geography", length: 7 },
    { word: "ОСТРОВ", definition: "Участок суши, окружённый водой", topic: "geography", length: 6 },
    { word: "ПОЛУОСТРОВ", definition: "Часть суши, вдающаяся в море", topic: "geography", length: 10 },
    // ДОБАВЛЕННЫЕ
    { word: "ВОДОПАД", definition: "Падение воды с уступа в реке", topic: "geography", length: 7 },
    { word: "ПЕЩЕРА", definition: "Естественная полость в горах или под землёй", topic: "geography", length: 6 },

    // science (было 9 -> добавил 1)
    { word: "АТОМ", definition: "Наименьшая частица химического элемента", topic: "science", length: 4 },
    { word: "МОЛЕКУЛА", definition: "Частица вещества, состоящая из атомов", topic: "science", length: 8 },
    { word: "ЭЛЕКТРОН", definition: "Отрицательно заряженная элементарная частица", topic: "science", length: 8 },
    { word: "ПРОТОН", definition: "Положительно заряженная частица в ядре атома", topic: "science", length: 6 },
    { word: "НЕЙТРОН", definition: "Нейтральная частица в ядре атома", topic: "science", length: 7 },
    { word: "ДНК", definition: "Носитель генетической информации", topic: "science", length: 3 },
    { word: "ВИРУС", definition: "Неклеточный инфекционный агент", topic: "science", length: 5 },
    { word: "БАКТЕРИЯ", definition: "Одноклеточный микроорганизм", topic: "science", length: 8 },
    { word: "ГЕН", definition: "Участок ДНК, отвечающий за признак", topic: "science", length: 3 },
    // ДОБАВЛЕННЫЙ
    { word: "КЛЕТКА", definition: "Основная структурная единица живого", topic: "science", length: 6 },

    // literature (было 11 -> оставляем)
    { word: "ПУШКИН", definition: "Великий русский поэт, автор 'Евгения Онегина'", topic: "literature", length: 6 },
    { word: "ТОЛСТОЙ", definition: "Автор романа 'Война и мир'", topic: "literature", length: 7 },
    { word: "ЧЕХОВ", definition: "Мастер короткого рассказа, автор 'Вишнёвого сада'", topic: "literature", length: 5 },
    { word: "ГОГОЛЬ", definition: "Автор 'Мёртвых душ' и 'Ревизора'", topic: "literature", length: 6 },
    { word: "ЕСЕНИН", definition: "Русский поэт, певец родной природы", topic: "literature", length: 6 },
    { word: "КРЫЛОВ", definition: "Баснописец, автор 'Вороны и лисицы'", topic: "literature", length: 6 },
    { word: "БУЛГАКОВ", definition: "Автор романа 'Мастер и Маргарита'", topic: "literature", length: 9 },
    { word: "БАСНЯ", definition: "Короткий стихотворный рассказ с моралью", topic: "literature", length: 5 },
    { word: "ПОЭМА", definition: "Крупное стихотворное произведение", topic: "literature", length: 5 },
    { word: "РОМАН", definition: "Крупное повествовательное произведение", topic: "literature", length: 5 },
    { word: "ОЧЕРК", definition: "Небольшое литературное произведение описательного жанра", topic: "literature", length: 5 }, // был ли? добавил для ровного счёта, но в оригинале 10, сейчас 11

    // history (было 8 -> добавил 2)
    { word: "КУЛИКОВО", definition: "Поле знаменитой битвы 1380 года", topic: "history", length: 8 },
    { word: "НЕВСКИЙ", definition: "Князь, победивший шведов на Неве", topic: "history", length: 7 },
    { word: "ПЁТР", definition: "Первый император России", topic: "history", length: 4 },
    { word: "РИМ", definition: "Древний город, столица великой империи", topic: "history", length: 3 },
    { word: "ГРЕЦИЯ", definition: "Родина Олимпийских игр и демократии", topic: "history", length: 6 },
    { word: "ЕГИПЕТ", definition: "Страна пирамид и фараонов", topic: "history", length: 6 },
    { word: "СУВОРОВ", definition: "Великий русский полководец", topic: "history", length: 7 },
    { word: "ГАГАРИН", definition: "Первый космонавт Земли", topic: "history", length: 7 },
    // ДОБАВЛЕННЫЕ
    { word: "КУТУЗОВ", definition: "Русский фельдмаршал, победитель Наполеона", topic: "history", length: 7 },
    { word: "СТАЛИН", definition: "Правитель СССР в 1920-1950-х годах", topic: "history", length: 6 },

    // mathematics (было 7 -> добавил 3)
    { word: "ТЕОРЕМА", definition: "Утверждение, требующее доказательства", topic: "mathematics", length: 7 },
    { word: "АКСИОМА", definition: "Исходное утверждение, принимаемое без доказательства", topic: "mathematics", length: 7 },
    { word: "УРАВНЕНИЕ", definition: "Равенство с неизвестным", topic: "mathematics", length: 8 },
    { word: "ФУНКЦИЯ", definition: "Зависимость одной переменной от другой", topic: "mathematics", length: 7 },
    { word: "КВАДРАТ", definition: "Прямоугольник с равными сторонами", topic: "mathematics", length: 6 },
    { word: "ТРЕУГОЛЬНИК", definition: "Геометрическая фигура с тремя углами", topic: "mathematics", length: 10 },
    { word: "ДРОБЬ", definition: "Число, состоящее из числителя и знаменателя", topic: "mathematics", length: 5 },
    // ДОБАВЛЕННЫЕ
    { word: "ЧИСЛО", definition: "Основное понятие математики", topic: "mathematics", length: 5 },
    { word: "СУММА", definition: "Результат сложения", topic: "mathematics", length: 5 },
    { word: "ФОРМУЛА", definition: "Выражение, задающее правило вычисления", topic: "mathematics", length: 7 },

    // biology (было 5 -> добавил 5)
    { word: "КЛЕТКА", definition: "Основная структурная единица живого организма", topic: "biology", length: 6 },
    { word: "ЭВОЛЮЦИЯ", definition: "Процесс развития живой природы", topic: "biology", length: 8 },
    { word: "ГЕНЕТИКА", definition: "Наука о наследственности и изменчивости", topic: "biology", length: 8 },
    { word: "БЕЛОК", definition: "Органическое вещество, основа жизни", topic: "biology", length: 5 },
    // ДОБАВЛЕННЫЕ
    { word: "ОРГАНИЗМ", definition: "Живое целое", topic: "biology", length: 8 },
    { word: "ФОТОСИНТЕЗ", definition: "Процесс образования органических веществ на свету", topic: "biology", length: 10 },
    { word: "ЯДРО", definition: "Центральная часть клетки, хранящая ДНК", topic: "biology", length: 4 },
    { word: "ВИРУС", definition: "Неклеточная форма жизни", topic: "biology", length: 5 },
    { word: "БАКТЕРИЯ", definition: "Одноклеточный микроорганизм", topic: "biology", length: 8 },

    // physics (было 4 -> добавил 6)
    { word: "ГРАВИТАЦИЯ", definition: "Сила притяжения тел", topic: "physics", length: 10 },
    { word: "ЭНЕРГИЯ", definition: "Способность совершать работу", topic: "physics", length: 7 },
    { word: "МАССА", definition: "Мера инертности тела", topic: "physics", length: 5 },
    { word: "ИМПУЛЬС", definition: "Произведение массы на скорость", topic: "physics", length: 7 },
    // ДОБАВЛЕННЫЕ
    { word: "СИЛА", definition: "Причина изменения скорости", topic: "physics", length: 4 },
    { word: "СКОРОСТЬ", definition: "Быстрота движения", topic: "physics", length: 8 },
    { word: "УСКОРЕНИЕ", definition: "Изменение скорости за единицу времени", topic: "physics", length: 9 },
    { word: "РАБОТА", definition: "Произведение силы на перемещение", topic: "physics", length: 6 },
    { word: "МОЩНОСТЬ", definition: "Работа, совершённая за единицу времени", topic: "physics", length: 8 },
    { word: "ДАВЛЕНИЕ", definition: "Сила, действующая на единицу площади", topic: "physics", length: 8 },

    // chemistry (было 4 -> добавил 6)
    { word: "КИСЛОТА", definition: "Вещество с pH меньше 7", topic: "chemistry", length: 6 },
    { word: "ЩЕЛОЧЬ", definition: "Вещество с pH больше 7", topic: "chemistry", length: 6 },
    { word: "ИОН", definition: "Заряженная частица", topic: "chemistry", length: 3 },
    { word: "МОЛЬ", definition: "Единица количества вещества", topic: "chemistry", length: 4 },
    // ДОБАВЛЕННЫЕ
    { word: "СОЛЬ", definition: "Продукт нейтрализации кислоты и основания", topic: "chemistry", length: 4 },
    { word: "ОКСИД", definition: "Соединение элемента с кислородом", topic: "chemistry", length: 5 },
    { word: "РЕАКЦИЯ", definition: "Превращение одних веществ в другие", topic: "chemistry", length: 7 },
    { word: "КАТАЛИЗАТОР", definition: "Вещество, ускоряющее реакцию", topic: "chemistry", length: 11 },
    { word: "РАСТВОР", definition: "Гомогенная смесь", topic: "chemistry", length: 6 },
    { word: "АТОМ", definition: "Наименьшая частица элемента", topic: "chemistry", length: 4 },

    // informatics (было 4 -> добавил 6)
    { word: "АЛГОРИТМ", definition: "Последовательность действий для решения задачи", topic: "informatics", length: 8 },
    { word: "ПРОГРАММА", definition: "Набор инструкций для компьютера", topic: "informatics", length: 8 },
    { word: "БАЙТ", definition: "Единица измерения информации", topic: "informatics", length: 4 },
    { word: "БРАУЗЕР", definition: "Программа для просмотра веб-страниц", topic: "informatics", length: 7 },
    // ДОБАВЛЕННЫЕ
    { word: "ФАЙЛ", definition: "Область данных на диске с именем", topic: "informatics", length: 4 },
    { word: "ПИКСЕЛЬ", definition: "Минимальная точка изображения", topic: "informatics", length: 7 },
    { word: "СЕРВЕР", definition: "Компьютер, обслуживающий другие устройства", topic: "informatics", length: 6 },
    { word: "КЛИЕНТ", definition: "Программа или устройство, получающее услуги", topic: "informatics", length: 6 },
    { word: "ПАМЯТЬ", definition: "Устройство для хранения информации", topic: "informatics", length: 6 },
    { word: "СЕТЬ", definition: "Совокупность соединённых компьютеров", topic: "informatics", length: 4 },

    // art (было 4 -> добавил 6)
    { word: "РЕПИН", definition: "Художник, автор 'Бурлаки на Волге'", topic: "art", length: 5 },
    { word: "ЛЕВИТАН", definition: "Пейзажист, автор 'Золотой осени'", topic: "art", length: 7 },
    { word: "ШИШКИН", definition: "Художник, автор 'Утра в сосновом лесу'", topic: "art", length: 7 },
    { word: "КРАСКА", definition: "Материал для живописи", topic: "art", length: 6 },
    // ДОБАВЛЕННЫЕ
    { word: "БАЛЕТ", definition: "Вид сценического искусства, танец", topic: "art", length: 5 },
    { word: "ТЕАТР", definition: "Место для зрелищ и сценическое искусство", topic: "art", length: 5 },
    { word: "КИНО", definition: "Искусство движущихся изображений", topic: "art", length: 4 },
    { word: "МУЗЕЙ", definition: "Учреждение для хранения произведений искусства", topic: "art", length: 5 },
    { word: "СТУЛО", definition: "Древнегреческая ваза для вина", topic: "art", length: 5 }, // есть в искусстве
    { word: "ФРЕСКА", definition: "Роспись по сырой штукатурке", topic: "art", length: 6 },

    // sport (было 4 -> добавил 6)
    { word: "ФУТБОЛ", definition: "Командная игра с мячом, где нужно забить гол", topic: "sport", length: 6 },
    { word: "БАСКЕТБОЛ", definition: "Игра, в которой мяч забрасывают в кольцо", topic: "sport", length: 9 },
    { word: "ХОККЕЙ", definition: "Игра с шайбой на льду", topic: "sport", length: 6 },
    { word: "ТЕННИС", definition: "Игра ракеткой с мячом на корте", topic: "sport", length: 6 },
    // ДОБАВЛЕННЫЕ
    { word: "ВОЛЕЙБОЛ", definition: "Игра с мячом, где мяч нельзя ловить", topic: "sport", length: 8 },
    { word: "ПЛАВАНИЕ", definition: "Вид спорта в воде", topic: "sport", length: 8 },
    { word: "БЕГ", definition: "Легкоатлетическая дисциплина", topic: "sport", length: 3 },
    { word: "БОКС", definition: "Кулачный бой в перчатках", topic: "sport", length: 4 },
    { word: "ЛЫЖИ", definition: "Спортивный инвентарь для передвижения по снегу", topic: "sport", length: 4 },
    { word: "СТАДИОН", definition: "Сооружение для спортивных соревнований", topic: "sport", length: 7 },

    // astronomy (было 4 -> добавил 6)
    { word: "ГАЛАКТИКА", definition: "Гигантское скопление звёзд", topic: "astronomy", length: 9 },
    { word: "ЗВЕЗДА", definition: "Небесное тело, излучающее свет", topic: "astronomy", length: 6 },
    { word: "ПЛАНЕТА", definition: "Небесное тело, вращающееся вокруг звезды", topic: "astronomy", length: 7 },
    { word: "ЛУНА", definition: "Естественный спутник Земли", topic: "astronomy", length: 4 },
    // ДОБАВЛЕННЫЕ
    { word: "КОМЕТА", definition: "Небесное тело с хвостом из газа и пыли", topic: "astronomy", length: 6 },
    { word: "ТЕЛЕСКОП", definition: "Прибор для наблюдения за небесными телами", topic: "astronomy", length: 8 },
    { word: "ОРБИТА", definition: "Путь движения небесного тела", topic: "astronomy", length: 6 },
    { word: "СПУТНИК", definition: "Искусственный или естественный объект, вращающийся вокруг планеты", topic: "astronomy", length: 7 },
    { word: "АСТЕРОИД", definition: "Небольшое каменистое небесное тело", topic: "astronomy", length: 8 },
    { word: "ВСЕЛЕННАЯ", definition: "Весь существующий мир", topic: "astronomy", length: 9 },

    // russian (было 4 -> добавил 6)
    { word: "ГЛАГОЛ", definition: "Часть речи, обозначающая действие", topic: "russian", length: 6 },
    { word: "СУЩЕСТВИТЕЛЬНОЕ", definition: "Часть речи, называющая предмет", topic: "russian", length: 14 },
    { word: "ПРИЛАГАТЕЛЬНОЕ", definition: "Часть речи, обозначающая признак", topic: "russian", length: 14 },
    { word: "ПРЕДЛОГ", definition: "Служебная часть речи", topic: "russian", length: 7 },
    // ДОБАВЛЕННЫЕ
    { word: "МЕСТОИМЕНИЕ", definition: "Часть речи, указывающая на предмет, но не называющая его", topic: "russian", length: 11 },
    { word: "НАРЕЧИЕ", definition: "Неизменяемая часть речи, обозначающая признак действия", topic: "russian", length: 7 },
    { word: "ПАДЕЖ", definition: "Грамматическая категория имени", topic: "russian", length: 5 },
    { word: "РОД", definition: "Грамматический род существительных", topic: "russian", length: 3 },
    { word: "ЧИСЛО", definition: "Единственное или множественное", topic: "russian", length: 5 },
    { word: "СОЮЗ", definition: "Служебная часть речи, связывающая предложения", topic: "russian", length: 4 },

    // english (было 4 -> добавил 6)
    { word: "BOOK", definition: "Книга по-английски", topic: "english", length: 4 },
    { word: "HOUSE", definition: "Дом на английском языке", topic: "english", length: 5 },
    { word: "SCHOOL", definition: "Школа на английском языке", topic: "english", length: 6 },
    { word: "FRIEND", definition: "Друг на английском языке", topic: "english", length: 6 },
    // ДОБАВЛЕННЫЕ
    { word: "MOTHER", definition: "Мать на английском языке", topic: "english", length: 6 },
    { word: "FATHER", definition: "Отец на английском языке", topic: "english", length: 6 },
    { word: "CAT", definition: "Кот по-английски", topic: "english", length: 3 },
    { word: "DOG", definition: "Собака по-английски", topic: "english", length: 3 },
    { word: "SUN", definition: "Солнце на английском языке", topic: "english", length: 3 },
    { word: "MOON", definition: "Луна на английском языке", topic: "english", length: 4 },

    // ecology (было 4 -> добавил 6)
    { word: "ПРИРОДА", definition: "Окружающий мир во всём многообразии", topic: "ecology", length: 7 },
    { word: "ЭКОСИСТЕМА", definition: "Единство живых организмов и среды", topic: "ecology", length: 10 },
    { word: "ОТХОДЫ", definition: "Материалы, подлежащие утилизации", topic: "ecology", length: 6 },
    { word: "ЗАЩИТА", definition: "Комплекс мер по сохранению природы", topic: "ecology", length: 6 },
    // ДОБАВЛЕННЫЕ
    { word: "КЛИМАТ", definition: "Многолетний режим погоды", topic: "ecology", length: 6 },
    { word: "ЗАГРЯЗНЕНИЕ", definition: "Внесение вредных веществ в среду", topic: "ecology", length: 11 },
    { word: "РЕСУРСЫ", definition: "Природные богатства", topic: "ecology", length: 7 },
    { word: "БИОСФЕРА", definition: "Оболочка Земли, населённая живыми организмами", topic: "ecology", length: 9 },
    { word: "ЗАПОВЕДНИК", definition: "Охраняемая природная территория", topic: "ecology", length: 10 },
    { word: "ЭКОЛОГИЯ", definition: "Наука о взаимоотношениях организмов с окружающей средой", topic: "ecology", length: 8 },

    // economics (было 4 -> добавил 6)
    { word: "РЫНОК", definition: "Система экономических отношений", topic: "economics", length: 5 },
    { word: "ДЕНЬГИ", definition: "Всемирный эквивалент стоимости", topic: "economics", length: 6 },
    { word: "БАНК", definition: "Финансовое учреждение", topic: "economics", length: 4 },
    { word: "КРЕДИТ", definition: "Деньги, взятые взаймы под проценты", topic: "economics", length: 6 },
    { word: "ЗАРПЛАТА", definition: "Денежное вознаграждение за труд", topic: "economics", length: 8 },
    // ДОБАВЛЕННЫЕ
    { word: "БЮДЖЕТ", definition: "План доходов и расходов", topic: "economics", length: 6 },
    { word: "НАЛОГ", definition: "Обязательный платёж государству", topic: "economics", length: 5 },
    { word: "ПРИБЫЛЬ", definition: "Разница между доходами и расходами", topic: "economics", length: 7 },
    { word: "ФИРМА", definition: "Предприятие, ведущее экономическую деятельность", topic: "economics", length: 5 },
    { word: "КУПЮРА", definition: "Банкнота, бумажный денежный знак", topic: "economics", length: 6 }
];

const wordSet = new Set(wordDatabase.map(item => item.word.toUpperCase()));

let crosswordGrid = [];
let solutionGrid = [];
let placedWords = [];
let currentClues = { horizontal: [], vertical: [] };
let startTime;

const generateBtn = document.getElementById('generateBtn');
const downloadPuzzleBtn = document.getElementById('downloadPuzzleBtn');
const downloadSolutionBtn = document.getElementById('downloadSolutionBtn');
const sizeSelect = document.getElementById('sizeSelect');
const topicSelect = document.getElementById('topicSelect');
const difficultySelect = document.getElementById('difficultySelect');

// ========== ФИЛЬТРАЦИЯ СЛОВ ==========
function getFilteredWords() {
    const topic = topicSelect.value;
    const difficulty = difficultySelect.value;
    let filtered = [...wordDatabase];
    if (topic !== 'all') filtered = filtered.filter(item => item.topic === topic);
    if (difficulty === 'easy') filtered = filtered.filter(item => item.length >= 2 && item.length <= 8);
    else if (difficulty === 'medium') filtered = filtered.filter(item => item.length >= 4 && item.length <= 10);
    else if (difficulty === 'hard') filtered = filtered.filter(item => item.length >= 6 && item.length <= 15);
    return filtered;
}

// ========== ГЕНЕРАЦИЯ КРОССВОРДА ==========
async function generateCrossword() {
    startTime = Date.now();
    const sizeMap = { small: 8, medium: 12, large: 15 };
    const gridSize = sizeMap[sizeSelect.value];
    const progressBar = document.getElementById('progressBar');
    progressBar.style.display = 'block';
    updateProgressBar(0);
    
    crosswordGrid = Array(gridSize).fill().map(() => Array(gridSize).fill(''));
    solutionGrid = Array(gridSize).fill().map(() => Array(gridSize).fill(''));
    placedWords = [];
    currentClues = { horizontal: [], vertical: [] };
    
    let availableWords = getFilteredWords();
    if (availableWords.length === 0) {
        alert('Нет слов для выбранной тематики и сложности.');
        progressBar.style.display = 'none';
        return;
    }
    
    const shuffled = [...availableWords].sort(() => 0.5 - Math.random());
    let selectedWords = shuffled.slice(0, Math.min(availableWords.length, 40));
    if (selectedWords.length === 0) return;
    
    const firstWord = selectedWords[0];
    const startRow = Math.floor(gridSize / 2);
    const startCol = Math.floor((gridSize - firstWord.word.length) / 2);
    placeWord(firstWord.word, firstWord.definition, startRow, startCol, 'horizontal', 1);
    selectedWords = selectedWords.slice(1);
    updateProgressBar(10);
    
    let attempts = 0;
    const maxAttempts = 8000;
    for (const wordObj of selectedWords) {
        let placed = false, wordAttempts = 0;
        while (!placed && wordAttempts < 500) {
            for (let i = 0; i < placedWords.length && !placed; i++) {
                placed = tryPlaceWordWithCrossing(wordObj, placedWords[i], gridSize);
            }
            wordAttempts++;
            if (wordAttempts % 50 === 0) await new Promise(r => setTimeout(r, 0));
        }
        attempts++;
        if (attempts % 10 === 0) {
            updateProgressBar(10 + Math.min(70, (attempts / maxAttempts) * 70));
            await new Promise(r => setTimeout(r, 0));
        }
    }
    
    const shortWords = [...availableWords].filter(w => w.word.length <= 4 && !placedWords.some(p => p.word === w.word));
    for (const wordObj of shortWords.slice(0, 15)) {
        let placed = false;
        for (let row = 0; row < gridSize && !placed; row++) {
            for (let col = 0; col < gridSize && !placed; col++) {
                for (const dir of ['horizontal', 'vertical']) {
                    if (isValidPlacement(wordObj.word, row, col, dir, gridSize)) {
                        const tempGrid = JSON.parse(JSON.stringify(solutionGrid));
                        placeWordTemp(wordObj.word, row, col, dir);
                        if (verifyAllWordsInDictionary()) {
                            placeWord(wordObj.word, wordObj.definition, row, col, dir, placedWords.length + 1);
                            placed = true;
                            break;
                        } else solutionGrid = tempGrid;
                    }
                }
            }
        }
    }
    
    updateProgressBar(100);
    setTimeout(() => progressBar.style.display = 'none', 500);
    drawCrossword(gridSize);
    updateStats(gridSize);
}

function tryPlaceWordWithCrossing(wordObj, placedWord, gridSize) {
    const word = wordObj.word;
    for (let i = 0; i < word.length; i++) {
        for (let j = 0; j < placedWord.word.length; j++) {
            if (word[i] === placedWord.word[j]) {
                let row, col, direction;
                if (placedWord.direction === 'horizontal') {
                    direction = 'vertical';
                    row = placedWord.row - i;
                    col = placedWord.col + j;
                } else {
                    direction = 'horizontal';
                    row = placedWord.row + j;
                    col = placedWord.col - i;
                }
                if (isValidPlacement(word, row, col, direction, gridSize)) {
                    const tempGrid = JSON.parse(JSON.stringify(solutionGrid));
                    placeWordTemp(word, row, col, direction);
                    if (verifyAllWordsInDictionary()) {
                        placeWord(wordObj.word, wordObj.definition, row, col, direction, placedWords.length + 1);
                        return true;
                    } else solutionGrid = tempGrid;
                }
            }
        }
    }
    return false;
}

function isValidPlacement(word, row, col, direction, gridSize) {
    if (direction === 'horizontal') {
        if (col < 0 || col + word.length > gridSize) return false;
        if (row < 0 || row >= gridSize) return false;
    } else {
        if (row < 0 || row + word.length > gridSize) return false;
        if (col < 0 || col >= gridSize) return false;
    }
    let hasIntersection = false;
    for (let i = 0; i < word.length; i++) {
        const r = direction === 'horizontal' ? row : row + i;
        const c = direction === 'horizontal' ? col + i : col;
        if (solutionGrid[r][c] !== '' && solutionGrid[r][c] !== word[i]) return false;
        if (solutionGrid[r][c] === word[i]) hasIntersection = true;
    }
    return hasIntersection;
}

function placeWordTemp(word, row, col, direction) {
    for (let i = 0; i < word.length; i++) {
        const r = direction === 'horizontal' ? row : row + i;
        const c = direction === 'horizontal' ? col + i : col;
        solutionGrid[r][c] = word[i];
    }
}

function placeWord(word, definition, row, col, direction, number) {
    placedWords.push({ word, definition, row, col, direction, number });
    for (let i = 0; i < word.length; i++) {
        const r = direction === 'horizontal' ? row : row + i;
        const c = direction === 'horizontal' ? col + i : col;
        solutionGrid[r][c] = word[i];
        crosswordGrid[r][c] = '';
    }
    if (direction === 'horizontal') {
        currentClues.horizontal.push({ number, clue: definition, row, col });
    } else {
        currentClues.vertical.push({ number, clue: definition, row, col });
    }
}

function verifyAllWordsInDictionary() {
    const gridSize = crosswordGrid.length;
    for (let row = 0; row < gridSize; row++) {
        for (let col = 0; col < gridSize; col++) {
            if (solutionGrid[row][col] !== '') {
                if (col === 0 || solutionGrid[row][col-1] === '') {
                    let word = '';
                    let c = col;
                    while (c < gridSize && solutionGrid[row][c] !== '') {
                        word += solutionGrid[row][c];
                        c++;
                    }
                    if (word.length > 1 && !wordSet.has(word.toUpperCase())) return false;
                }
                if (row === 0 || solutionGrid[row-1][col] === '') {
                    let word = '';
                    let r = row;
                    while (r < gridSize && solutionGrid[r][col] !== '') {
                        word += solutionGrid[r][col];
                        r++;
                    }
                    if (word.length > 1 && !wordSet.has(word.toUpperCase())) return false;
                }
            }
        }
    }
    return true;
}

function updateStats(gridSize) {
    const totalCells = gridSize * gridSize;
    let usedCells = 0;
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            if (solutionGrid[i][j] !== '') usedCells++;
        }
    }
    const cellUsage = ((usedCells / totalCells) * 100).toFixed(1);
    const density = ((placedWords.length / totalCells) * 1000).toFixed(1);
    const timeElapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    
    document.getElementById('wordCount').textContent = placedWords.length;
    document.getElementById('cellUsage').textContent = cellUsage + '%';
    document.getElementById('density').textContent = density + '%';
    document.getElementById('timeElapsed').textContent = timeElapsed + 'с';
}

function updateProgressBar(percentage) {
    const bar = document.querySelector('.progress-bar');
    bar.style.width = Math.min(percentage, 100) + '%';
    bar.textContent = Math.floor(Math.min(percentage, 100)) + '%';
}

function drawCrossword(size) {
    const table = document.getElementById('crosswordTable');
    table.innerHTML = '';
    for (let i = 0; i < size; i++) {
        const row = document.createElement('tr');
        for (let j = 0; j < size; j++) {
            const cell = document.createElement('td');
            cell.className = 'crossword-cell';
            if (solutionGrid[i][j] === '') {
                cell.classList.add('black-cell');
            } else {
                const input = document.createElement('input');
                input.type = 'text';
                input.maxLength = 1;
                input.style.textTransform = 'uppercase';
                for (const w of placedWords) {
                    if (w.row === i && w.col === j) {
                        cell.classList.add('numbered-cell');
                        cell.setAttribute('data-number', w.number);
                        break;
                    }
                }
                cell.appendChild(input);
            }
            row.appendChild(cell);
        }
        table.appendChild(row);
    }
    drawClues();
}

function drawClues() {
    const horizList = document.getElementById('horizontalClues');
    const vertList = document.getElementById('verticalClues');
    horizList.innerHTML = '';
    vertList.innerHTML = '';
    
    currentClues.horizontal.sort((a, b) => a.number - b.number);
    currentClues.vertical.sort((a, b) => a.number - b.number);
    
    for (const clue of currentClues.horizontal) {
        const li = document.createElement('li');
        li.className = 'clue-item mb-1';
        li.innerHTML = '<strong>' + clue.number + '.</strong> ' + clue.clue;
        li.onclick = (function(r, c, d) { return function() { highlightWord(r, c, d); }; })(clue.row, clue.col, 'horizontal');
        horizList.appendChild(li);
    }
    for (const clue of currentClues.vertical) {
        const li = document.createElement('li');
        li.className = 'clue-item mb-1';
        li.innerHTML = '<strong>' + clue.number + '.</strong> ' + clue.clue;
        li.onclick = (function(r, c, d) { return function() { highlightWord(r, c, d); }; })(clue.row, clue.col, 'vertical');
        vertList.appendChild(li);
    }
}

function highlightWord(row, col, direction) {
    const cells = document.querySelectorAll('#crosswordTable tr');
    for (let i = 0; i < cells.length; i++) {
        for (let j = 0; j < cells[i].children.length; j++) {
            cells[i].children[j].classList.remove('table-primary');
        }
    }
    const word = placedWords.find(w => w.row === row && w.col === col && w.direction === direction);
    if (word) {
        for (let i = 0; i < word.word.length; i++) {
            const r = direction === 'horizontal' ? row : row + i;
            const c = direction === 'horizontal' ? col + i : col;
            if (cells[r] && cells[r].children[c]) {
                cells[r].children[c].classList.add('table-primary');
            }
        }
    }
}

function drawCanvas(showSolution) {
    const size = crosswordGrid.length;
    const cellSize = 40;
    const canvas = document.getElementById(showSolution ? 'solutionCanvas' : 'puzzleCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = size * cellSize;
    canvas.height = size * cellSize;
    
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            const x = j * cellSize;
            const y = i * cellSize;
            if (solutionGrid[i][j] === '') {
                ctx.fillStyle = '#000';
                ctx.fillRect(x, y, cellSize, cellSize);
            } else {
                ctx.fillStyle = '#fff';
                ctx.fillRect(x, y, cellSize, cellSize);
                ctx.strokeStyle = '#999';
                ctx.strokeRect(x, y, cellSize, cellSize);
                for (const w of placedWords) {
                    if (w.row === i && w.col === j) {
                        ctx.fillStyle = '#333';
                        ctx.font = 'bold 10px Arial';
                        ctx.textAlign = 'left';
                        ctx.textBaseline = 'top';
                        ctx.fillText(w.number.toString(), x + 2, y + 2);
                    }
                }
                if (showSolution) {
                    ctx.fillStyle = '#000';
                    ctx.font = 'bold 18px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(solutionGrid[i][j], x + cellSize/2, y + cellSize/2);
                }
            }
        }
    }
}

function downloadPuzzle() {
    drawCanvas(false);
    const canvas = document.getElementById('puzzleCanvas');
    const link = document.createElement('a');
    link.download = 'krossvord_bez_otvetov.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

function downloadSolution() {
    drawCanvas(true);
    const canvas = document.getElementById('solutionCanvas');
    const link = document.createElement('a');
    link.download = 'krossvord_s_otvetami.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('colorTheme');
    if (savedTheme && colorThemes[savedTheme]) currentColorTheme = savedTheme;
    const savedDark = localStorage.getItem('isDarkTheme');
    if (savedDark === 'true') {
        isDarkTheme = true;
        document.body.classList.add('dark-theme');
    }
    applyColorTheme();
    
    document.querySelectorAll('.dropdown-item[data-theme]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            setColorTheme(item.dataset.theme);
        });
    });
    
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) {
        themeToggleBtn.textContent = isDarkTheme ? 'Светлая тема' : 'Тёмная тема';
        themeToggleBtn.addEventListener('click', toggleDarkMode);
    }
    
    generateBtn.addEventListener('click', generateCrossword);
    downloadPuzzleBtn.addEventListener('click', downloadPuzzle);
    downloadSolutionBtn.addEventListener('click', downloadSolution);
    
    generateCrossword();
});