// Английский интерфейс вики: переводит надписи интерфейса (не текст статей).
// Включается в «Внешнем виде» (localStorage wiki_ui = 'en'). Текст статей, названия, ники и описания правок не трогаем.
(function () {
    'use strict';
    const D = {
        // Боковая колонка и навигация
        'Меню вики': 'Wiki menu', 'Вики': 'Wiki', 'Искать в вики': 'Search the wiki', 'Поиск по вики': 'Search the wiki', 'Найти': 'Search',
        'Заглавная страница': 'Main page', 'Все разделы': 'All sections', 'Свежие правки': 'Recent changes', 'Случайная статья': 'Random article',
        'Участники': 'Users', 'Шаблоны карточек': 'Infobox templates', 'Как править': 'Help', 'Служебные страницы': 'Special pages',
        'Инструменты': 'Tools', 'Создать статью': 'Create article', 'Предложения правок': 'Edit suggestions', 'Мои предложения': 'My suggestions',
        'Удалённые статьи': 'Deleted articles', 'Права на всю вики': 'Wiki-wide rights', 'Моя страница участника': 'My user page',
        'Разделы': 'Sections', 'Эта статья': 'This article', 'Навигация по вики': 'Wiki navigation',
        'Внешний вид': 'Appearance', 'Текст': 'Text', 'Мелкий': 'Small', 'Обычный': 'Standard', 'Крупный': 'Large', 'Ширина': 'Width',
        'Обычная': 'Standard', 'Во весь экран': 'Full width', 'Превью ссылок': 'Link previews', 'Вкл.': 'On', 'Выкл.': 'Off',
        'Статьи из Википедии': 'Articles from Wikipedia', 'Только русские': 'Russian only', 'Только английские': 'English only', 'Все языки': 'All languages',
        'Показывать статьи на украинском': 'Show articles in Ukrainian', 'Язык интерфейса': 'Interface language', 'Русский': 'Русский',
        'Отмена': 'Cancel', 'Готово': 'Done', 'Закрыть': 'Close', 'Открыть оригинал ↗': 'Open original ↗', 'Просмотр картинки': 'Image viewer',
        'Предыдущая картинка': 'Previous image', 'Следующая картинка': 'Next image', 'Загрузка…': 'Loading…', 'загрузка…': 'loading…',
        // Вкладки статьи
        'Статья': 'Article', 'Обсуждение': 'Talk', 'Читать': 'Read', 'Править': 'Edit', 'Предложить правку': 'Suggest an edit', 'История': 'History',
        'Переименовать': 'Move', 'Права': 'Rights', '★ Не следить': '★ Unwatch', '☆ Следить': '☆ Watch', 'Следить': 'Watch', 'Не следить': 'Unwatch',
        'Следить за статьёй': 'Watch this page', 'Профиль': 'Profile', 'Страница участника': 'User page',
        // Статья
        'Материал из Википедии — свободной энциклопедии': 'From Wikipedia, the free encyclopedia', 'Материал из Вики hoichikov4.org': 'From Wiki hoichikov4.org',
        'закреплена': 'pinned', 'Закрепить': 'Pin', 'Открепить': 'Unpin', 'Содержание': 'Contents', 'скрыть': 'hide', 'показать': 'show',
        'Примечания': 'References', 'См. также:': 'See also:', 'Основная статья:': 'Main article:', 'Метки:': 'Tags:', 'Разделы:': 'Sections:',
        'Последняя правка:': 'Last edited:', 'Последняя правка': 'Last edited', 'Перенесено из Википедии': 'Imported from Wikipedia',
        'Перенесена из Википедии (лицензия CC BY-SA 4.0)': 'Imported from Wikipedia (CC BY-SA 4.0 license)', 'Статья в Википедии': 'Article on Wikipedia',
        'В статье пока нет текста.': 'This article has no text yet.', 'Такой статьи пока нет.': 'There is no such article yet.',
        'В вики пока нет статьи с таким названием.': 'The wiki has no article with this title yet.', 'Читать далее →': 'Read more →',
        'править': 'edit', 'Развернуть': 'Expand', 'Свернуть': 'Collapse', 'Карточка': 'Infobox', 'из Википедии': 'from Wikipedia', 'Из Википедии': 'From Wikipedia',
        'Статья защищена: править её могут только администраторы. Остальные могут предложить правку.': 'This article is protected: only administrators can edit it. Others can suggest an edit.',
        'Версия для печати / PDF': 'Printable version / PDF', 'Постоянная ссылка': 'Permanent link', 'Цитировать страницу': 'Cite this page',
        'Сведения о странице': 'Page information', 'Ссылки сюда': 'What links here', 'Скопировать для Telegram': 'Copy for Telegram',
        'Ссылка на этот раздел (нажмите, чтобы скопировать)': 'Link to this section (click to copy)', 'Ссылка на раздел скопирована': 'Section link copied',
        'Скопировано': 'Copied', 'Копировать': 'Copy', 'Смотреть видео': 'Watch video', 'Открыть картинку': 'Open image',
        // Главная
        'Добро пожаловать в Вики hoichikov4.org': 'Welcome to Wiki hoichikov4.org', 'Закреплённые статьи': 'Pinned articles', 'Статья дня': 'Featured article',
        'Новые статьи': 'New articles', 'Все разделы →': 'All sections →', 'Участвуйте': 'Contribute', 'Предложить статью': 'Suggest an article',
        'Все правки →': 'All changes →', 'Разделов пока нет': 'No sections yet', 'Статей пока нет.': 'No articles yet.',
        // Разделы
        'Раздел не найден': 'Section not found', 'Новый раздел': 'New section', 'Новый подраздел': 'New subsection', 'Новый раздел верхнего уровня': 'New top-level section',
        'Предложить раздел': 'Suggest a section', 'Предложить подраздел': 'Suggest a subsection', 'Изменить': 'Change', 'Удалить раздел': 'Delete section',
        'В этом разделе пока нет статей.': 'There are no articles in this section yet.', 'В этом разделе пока нет видео.': 'There are no videos in this section yet.',
        'Статьи без раздела': 'Articles without a section', 'Подраздел': 'Subsection', 'Раздел': 'Section', 'Медиа': 'Media', 'Видео': 'Videos',
        'Добавить видео': 'Add video', 'Предложить видео': 'Suggest a video', 'Изменить видео': 'Edit video', 'Название': 'Title', 'Название *': 'Title *',
        'Описание раздела (можно использовать разметку вики)': 'Section description (wiki markup allowed)', 'Создать раздел': 'Create section', 'Раздел создан': 'Section created',
        'Раздел сохранён': 'Section saved', 'Раздел удалён': 'Section deleted', 'Ссылка на раздел': 'Section link', 'Адрес (латиница)': 'Address (Latin letters)',
        // Редактор
        'Сохранить': 'Save', 'Опубликовать': 'Publish', 'Отправить на проверку': 'Submit for review', 'Предпросмотр': 'Preview', 'Скрыть предпросмотр': 'Hide preview',
        'Визуально': 'Visual', 'Код': 'Source', 'Описание изменений': 'Edit summary', 'Что изменили и почему (видно в истории)': 'What you changed and why (shown in history)',
        'Малая правка': 'Minor edit', 'Создание статьи': 'Create article', 'Новая статья': 'New article', 'Текст новой статьи': 'Text of the new article',
        'Адрес статьи (латиница)': 'Article address (Latin letters)', 'Начните писать текст статьи…': 'Start writing the article…', 'Шаблон': 'Template',
        'Карточка (инфобокс)': 'Infobox', 'без шаблона —': 'no template —', 'Жирный': 'Bold', 'Курсив': 'Italic', 'Подчёркнутый': 'Underline', 'Зачёркнутый': 'Strikethrough',
        'Заголовок': 'Heading', 'Подзаголовок': 'Subheading', 'Обычный абзац': 'Paragraph', 'Список': 'List', 'Нумерованный список': 'Numbered list', 'Цитата': 'Quote',
        'Ссылка на статью': 'Link to article', 'Ссылка на сайт': 'External link', 'Картинка': 'Image', 'Галерея': 'Gallery', 'Таблица': 'Table', 'Сноска': 'Footnote',
        'Видео YouTube': 'YouTube video', 'Схема парламента': 'Parliament chart', 'Убрать оформление': 'Clear formatting', 'Шпаргалка по коду': 'Markup cheat sheet',
        'Вставить': 'Insert', 'Изменения сохранены': 'Changes saved', 'Сохранено': 'Saved', 'Статья опубликована': 'Article published', 'Укажите название статьи': 'Enter the article title',
        'Комментарий для проверяющего': 'Comment for the reviewer', 'Отправлено на проверку — вам придёт уведомление': 'Sent for review — you will get a notification',
        'Открыть историю': 'Open history', 'Сохранить мою версию поверх': 'Save my version anyway', 'Уйти со страницы? Несохранённые изменения пропадут.': 'Leave the page? Unsaved changes will be lost.',
        'Текст ссылки': 'Link text', 'Текст ссылки (необязательно)': 'Link text (optional)', 'Ссылка на картинку': 'Image URL', 'Подпись': 'Caption', 'Расположение': 'Position',
        'Размер': 'Size', 'справа': 'right', 'слева': 'left', 'По центру': 'Center', 'Миниатюра справа': 'Thumbnail, right', 'Миниатюра слева': 'Thumbnail, left', 'Без рамки': 'Frameless',
        'Ширина, пикселей (необязательно)': 'Width in pixels (optional)', 'Столбцов': 'Columns', 'Строк (без заголовка)': 'Rows (without header)',
        'Текст сноски (источник, пояснение)': 'Footnote text (source, note)', 'Ссылка на видео': 'Video link', 'Ссылка на видео *': 'Video link *',
        // История и правки
        'Сравнить выбранные версии': 'Compare selected revisions', 'Показать более старые правки': 'Show older edits', 'Показать более старые': 'Show older', 'Показать ещё': 'Show more',
        'Текущая версия': 'Current revision', 'Старая версия': 'Old revision', 'Новая версия': 'New revision', 'Сравнение версий': 'Revision comparison',
        'Вернуть эту версию': 'Restore this revision', 'Версия восстановлена': 'Revision restored', 'История пуста.': 'The history is empty.',
        'Нет различий.': 'No differences.', 'Нет различий с текущей версией.': 'No differences from the current revision.', 'Выберите две разные версии': 'Select two different revisions',
        'Изменения по сравнению с текущей версией': 'Changes compared with the current revision', 'Как выглядела статья': 'How the article looked',
        'текущая': 'current', 'версия': 'revision', 'история': 'history', 'изм.': 'diff', 'создание': 'creation', 'правка': 'edit', 'удаление': 'deletion', 'откат': 'revert',
        'переименование': 'move', 'принятое предложение': 'accepted suggestion', 'скрыть малые правки': 'hide minor edits', 'скрыть мои': 'hide mine',
        'скрыть перенос из Википедии': 'hide Wikipedia imports', 'Показать': 'Show', 'Участник': 'User', 'Правок нет.': 'No edits.', 'Правок пока нет.': 'No edits yet.',
        'Правок пока нет': 'No edits yet', 'Вклад участника': 'User contributions', 'Страница участника Вики hoichikov4.org': 'User page on Wiki hoichikov4.org',
        // Переименование и наблюдение
        'Новое название': 'New title', 'Новый адрес': 'New address', 'Оставить на старом адресе перенаправление': 'Leave a redirect behind', 'Причина': 'Reason',
        'Статья переименована': 'Article moved', 'Список наблюдения': 'Watchlist', 'Статья добавлена в список наблюдения': 'Added to your watchlist',
        'Статья убрана из списка наблюдения': 'Removed from your watchlist', 'Войти': 'Log in', 'Журнал': 'Log', 'Журнал вики': 'Wiki log', 'Действие': 'Action', 'все': 'all',
        'Записей нет.': 'No entries.', 'Популярные статьи': 'Popular articles', 'Просмотров': 'Page views', 'Правок': 'Edits',
        'Эта страница заработает после обновления базы вики (v24).': 'This page will work after the wiki database update (v24).',
        'Список пуст. Нажмите «☆ Следить» вверху любой статьи.': 'The list is empty. Click “☆ Watch” at the top of any article.',
        'Войдите, чтобы следить за статьями.': 'Log in to watch articles.', 'Просмотров пока нет: счётчик заработал недавно.': 'No views yet: the counter started recently.',
        'Больше всего просмотров за последние 30 дней.': 'Most viewed in the last 30 days.',
        'Статьи, за которыми вы следите, и последняя правка каждой. О новых правках придёт уведомление во вкладку «Вики».': 'Articles you watch and the latest edit of each. New edits are notified in the “Wiki” tab.',
        'Удаления, откаты, защита, переименования и изменения разделов. Обычные правки — в «Свежих правках».': 'Deletions, reverts, protection, moves and section changes. Ordinary edits are in “Recent changes”.',
        'удалил статью': 'deleted', 'откатил статью': 'reverted', 'изменил защиту': 'changed protection of', 'изменил закрепление': 'changed pinning of', 'переименовал статью': 'moved',
        'принял правку': 'accepted an edit to', 'принял часть правки': 'partly accepted an edit to', 'отклонил правку': 'rejected an edit to', 'создал раздел': 'created section',
        'изменил раздел': 'changed section', 'удалил раздел': 'deleted section', 'изменил шаблон карточки': 'changed infobox template', 'удалил шаблон карточки': 'deleted infobox template', 'удалил видео': 'deleted video',
        // Служебные
        'Списки статей': 'Article lists', 'Что стоит доработать': 'Needs work', 'Правки и участники': 'Edits and users', 'Все статьи': 'All pages', 'Перенаправления': 'Redirects',
        'Требуемые статьи': 'Wanted pages', 'Статьи-сироты': 'Orphaned pages', 'Короткие статьи': 'Short pages', 'Длинные статьи': 'Long pages', 'Статистика': 'Statistics',
        'Все': 'All', 'Свои': 'Own', 'Курсивом — перенаправления.': 'Redirects are in italics.', 'Последние 150 созданных статей.': 'The last 150 created articles.',
        'Перенаправлений пока нет.': 'No redirects yet.', 'Красных ссылок нет.': 'No red links.', 'Таких статей нет.': 'No such articles.', 'Удалённых статей нет.': 'No deleted articles.',
        'больше всего просмотров за 30 дней': 'most viewed in 30 days', 'статьи, за которыми вы следите': 'articles you watch', 'удаления, защита, откаты, переименования': 'deletions, protection, reverts, moves',
        'страницы, которые ведут на другие статьи': 'pages that lead to other articles', 'на них есть красные ссылки, а статей нет': 'red links point to them, but the articles are missing',
        'на них не ссылается ни одна статья': 'no article links to them', 'недавно созданные': 'recently created', 'сколько статей, разделов, правок': 'how many articles, sections and edits',
        'по алфавиту': 'alphabetical', 'Шаблоны': 'Templates', 'Новый шаблон': 'New template', 'Создать шаблон': 'Create template', 'Шаблонов пока нет.': 'No templates yet.',
        // Поиск и метки
        'Поиск': 'Search', 'Результаты поиска': 'Search results', 'Запрос': 'Query', 'Найдено в тексте статьи': 'Found in the article text', 'по метке': 'by tag',
        'Статей с такой меткой нет.': 'No articles with this tag.', 'Никого не найдено': 'Nobody found', 'везде в тексте': 'everywhere in the text',
        // Обсуждение, участники, предложения
        'Обсуждение пока пустое.': 'The discussion is empty.', 'Ответить': 'Reply', 'Отправить': 'Send', 'Новое сообщение': 'New message', 'Удалить': 'Delete',
        'Удалить сообщение?': 'Delete this message?', 'Сообщение удалено': 'Message deleted', 'Ваш ответ…': 'Your reply…', 'Участники вики': 'Wiki users',
        'Участник пока ничего о себе не написал.': 'This user has not written anything about themselves yet.', 'Рассказать о себе': 'Tell about yourself',
        'Такого участника нет.': 'No such user.', 'Администратор': 'Administrator', 'Владелец сайта': 'Site owner', 'Заблокирован': 'Blocked', 'На сайте с': 'Member since',
        'Всего правок': 'Total edits', 'Принять': 'Accept', 'Отклонить': 'Reject', 'Принято': 'Accepted', 'Отклонено': 'Rejected', 'Отозвать': 'Withdraw', 'Отозвано': 'Withdrawn',
        'Принято частично': 'Partly accepted', 'на проверке': 'pending review', 'Новых предложений нет.': 'No new suggestions.', 'Вы пока ничего не предлагали.': 'You have not suggested anything yet.',
        'Войдите в аккаунт.': 'Log in to your account.', 'Вы не вошли в аккаунт.': 'You are not logged in.', 'Войдите в аккаунт, чтобы предлагать правки.': 'Log in to suggest edits.',
        'Выдать право': 'Grant right', 'Выдать': 'Grant', 'Снять': 'Revoke', 'Право выдано': 'Right granted', 'Право снято': 'Right revoked', 'Особых прав нет': 'No special rights',
        'Кто может править': 'Who can edit', 'Защитить статью (только администраторы)': 'Protect article (administrators only)', 'Снять защиту': 'Unprotect',
        'Удалить статью': 'Delete article', 'Статья удалена': 'Article deleted', 'Восстановить': 'Restore', 'Статья восстановлена': 'Article restored',
        'Статья закреплена': 'Article pinned', 'Статья откреплена': 'Article unpinned', 'Статья защищена': 'Article protected', 'Защита снята': 'Protection removed',
        'Нет': 'No', 'нет': 'none', 'Да': 'Yes', 'Ошибка:': 'Error:', 'Обновите страницу.': 'Reload the page.', 'Не удалось загрузить вики:': 'Could not load the wiki:',
        'Как править вики': 'How to edit the wiki', 'Сведения о странице:': 'Page information:', 'Ссылки сюда:': 'What links here:', 'Цитировать страницу:': 'Cite this page:',
        'Перенаправления сюда': 'Redirects here', 'Ни одна статья сюда не ссылается.': 'No articles link here.', 'Создана': 'Created', 'Создатель': 'Creator', 'Авторов': 'Authors',
        'Ссылок сюда': 'Links here', 'Защита': 'Protection', 'Адрес': 'Address', 'Значение': 'Value', 'Ключ': 'Key', 'Поле': 'Field', 'Тип': 'Type', 'Статус': 'Status',
        'Предложения': 'Suggestions', 'Изменения': 'Changes', 'Выше': 'Up', 'Ниже': 'Down', 'Добавить': 'Add', 'Удалить строку': 'Delete row', 'Особые права': 'Special rights'
    };
    // Изменяемые строки: [регулярное выражение, замена]
    const P = [
        [/^Найдено: (\d+)(.*)$/, (m, n, r) => `Found: ${n}${r.replace(' · ищу в статьях из Википедии…', ' · searching Wikipedia articles…')}`],
        [/^Метка «(.+)»$/, 'Tag “$1”'], [/^Раздел: (.+)$/, 'Section: $1'], [/^Медиа: (.+)$/, 'Media: $1'],
        [/^Искать «(.+)» во всех статьях$/, 'Search all articles for “$1”'], [/^Искать «(.+)» везде в тексте$/, 'Search the full text for “$1”'],
        [/^Вклад участника (.+)$/, 'Contributions of $1'], [/^Все правки участника \((\d+)\)$/, 'All edits by this user ($1)'],
        [/^История: (.+)$/, 'History: $1'], [/^Переименование: (.+)$/, 'Move: $1'], [/^Обсуждение: (.+)$/, 'Talk: $1'], [/^Права: (.+)$/, 'Rights: $1'],
        [/^Статьи без раздела \((\d+)\)$/, 'Articles without a section ($1)'], [/^Подразделы \((\d+)\)$/, 'Subsections ($1)'], [/^Статьи \((\d+)\)$/, 'Articles ($1)'],
        [/^(\d[\d\s]*) (статья|статьи|статей)(.*)$/, (m, n, w, r) => `${n} ${n.trim() === '1' ? 'article' : 'articles'}${tr(r)}`],
        [/^(\d[\d\s]*) (правка|правки|правок)$/, (m, n) => `${n} ${n.trim() === '1' ? 'edit' : 'edits'}`],
        [/^— ([\d\s]+) (просмотр|просмотра|просмотров)$/, (m, n) => `— ${n} views`],
        [/^([\d\s]+) всего, ([\d\s]+) за 30 дней$/, '$1 total, $2 in the last 30 days'],
        [/^ · ищу в статьях из Википедии…$/, ' · searching Wikipedia articles…'],
        [/^ с этой меткой$/, ' with this tag']
    ];
    function tr(s) {
        if (!s) return s;
        const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
        const core = m[2];
        if (!core || !/[А-Яа-яЁё]/.test(core)) return s;
        let out = D[core];
        if (out === undefined && /[:.]$/.test(core)) { const b = D[core.slice(0, -1)]; if (b !== undefined) out = b + core.slice(-1); }
        if (out === undefined) for (const [re, to] of P) { if (re.test(core)) { out = core.replace(re, to); break; } }
        return out === undefined ? s : m[1] + out + m[3];
    }
    const on = () => { try { return localStorage.getItem('wiki_ui') === 'en'; } catch (e) { return false; } };
    // Где не переводим: текст статей, карточки, поля ввода, код, названия статей
    const SKIP = '.wx-body, .wx-feat, .wx-infobox, .wx-nt, .sum, textarea, pre, code, [contenteditable], .wx-diff, .wx-tree, script, style, #wxSuggest';
    const orig = new WeakMap();      // текстовый узел → исходный текст
    const origAttr = new WeakMap();  // элемент → { attr: исходное значение }
    const ATTRS = ['placeholder', 'title', 'aria-label'];
    const isArtLink = el => { if (el.closest('.wx-tabs')) return false; const a = el.closest('a[href]'); if (!a) return false; const h = a.getAttribute('href') || ''; return /[?&](a|u|s)=/.test(h) && !/[?&](action|p)=/.test(h); };
    function doNode(n, en) {
        if (n.nodeType === 3) {
            const el = n.parentElement;
            if (!el || el.closest(SKIP)) return;
            if (en) {
                if (isArtLink(el)) return;
                const was = orig.has(n) ? orig.get(n) : n.nodeValue;
                const t = tr(was);
                if (t !== n.nodeValue) { if (!orig.has(n)) orig.set(n, n.nodeValue); n.nodeValue = t; }
            } else if (orig.has(n)) { n.nodeValue = orig.get(n); orig.delete(n); }
            return;
        }
        if (n.nodeType !== 1 || n.matches(SKIP)) return;
        ATTRS.forEach(a => {
            if (!n.hasAttribute(a)) return;
            const o = origAttr.get(n) || {};
            if (en) { const src = a in o ? o[a] : n.getAttribute(a); const t = tr(src); if (t !== n.getAttribute(a)) { if (!(a in o)) { o[a] = n.getAttribute(a); origAttr.set(n, o); } n.setAttribute(a, t); } }
            else if (a in o) { n.setAttribute(a, o[a]); delete o[a]; }
        });
        for (let c = n.firstChild; c; c = c.nextSibling) doNode(c, en);
    }
    const roots = () => ['wx', 'wxDlg', 'wxLight'].map(id => document.getElementById(id)).filter(Boolean);
    let busy = false;
    function apply() {
        const en = on();
        document.documentElement.lang = en ? 'en' : 'ru';
        busy = true;
        roots().forEach(r => doNode(r, en));
        busy = false;
    }
    const mo = new MutationObserver(list => {
        if (busy || !on()) return;
        busy = true;
        list.forEach(m => m.addedNodes.forEach(n => doNode(n, true)));
        busy = false;
    });
    function start() {
        roots().forEach(r => mo.observe(r, { childList: true, subtree: true }));
        apply();
    }
    window.WikiI18n = { t: s => (on() ? tr(String(s)) : s), apply, on };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
