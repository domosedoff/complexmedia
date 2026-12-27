# Next chat handoff

## 2026-10-05 — production публикация и переобход

- Production развёрнут на commit `20cf7ea`; служба `complexmedia` активна.
  `/solutions` и семь страниц решений опубликованы, sitemap содержит новые
  URL. Проверены live-ответы страниц CRM и техподдержки (`200`).
- Google Search Console повторно принял sitemap; запросы переобхода отправлены
  для всех семи коммерческих URL. Это заявки на обход, не подтверждение
  индексации.
- Яндекс Вебмастер принял `/solutions` и семь страниц решений: все восемь
  отображаются «В очереди» (05.10.2026 21:58); доступный дневной лимит — 552.
- В корне сайта опубликован IndexNow-ключ
  `public/2a721059e4f219ef006b3e359801735a.txt`; старый невалидный ключ удалён.
  Первая пакетная отправка восьми URL получила HTTP 202 (проверка ключа
  ожидалась); повтор после публикации ключа получил HTTP 200 — URL успешно
  переданы IndexNow. Это не подтверждение обхода или индексации.
- Следующий шаг: через 2–3 недели сравнить поисковые показы/клики, индексацию,
  органические визиты и отправки форм. Метрики на дату публикации — baseline;
  мгновенного роста не ожидать.

## 2026-10-04 — CRM и AI-агенты, расширение поддержки

- В локальном коде обновлены `/solutions/executive-ai-assistant` и
  `/solutions/ai-support-agent`: добавлены CRM, результаты телефонного
  консультанта (диалог по ролям, аудиозапись и саммари), подключение CRM
  клиента, работа поддержки 24/7, параллельная обработка обращений и акцент
  на клиентоориентированности.
- Добавлена новая посадочная страница `/solutions/crm-ai-agents` о CRM на
  нашей платформе и работе AI-агентов с ней или с CRM клиента. Маршрут добавлен
  в sitemap и вариант услуги — в контактную форму.
- `npm run lint` и `npm run build` прошли; сборка генерирует 42 маршрута.
  Production не изменялся, новые изменения ещё не опубликованы.
- По свежему замеру: Google Search Console за 3 месяца показывает 91 показ,
  1 клик, CTR 1,1% и среднюю позицию 47,5; индексировано 22 страницы,
  10 исключены. В Метрике за 6 сентября—5 октября — 48 визитов, а текущий
  дневной срез показывает 0 визитов и 0 достижений целей.
- После отдельного подтверждения deploy нужно открыть три обновлённых страницы
  в preview, проверить live-версии после публикации, отправить новые URL на
  переобход и включить подготовленный IndexNow-файл на production.

## 2026-09-25 — Bing Webmaster подключён

- В Bing Webmaster импортирован подтверждённый сайт
  `https://complexmedia.ru/` через Google Search Console.
- Sitemap `https://complexmedia.ru/sitemap.xml` импортирован автоматически;
  статус `Success`, обнаружено 23 URL, ошибок и предупреждений нет.
- Раздел IndexNow доступен для сайта. Для полноценного включения нужно
  разместить подготовленный локально файл
  `public/complexmedia-indexnow-20260925.txt` и отправлять изменения с
  production; это отложено до отдельного подтверждения deploy новых страниц.

## 2026-09-24 — локальный preview и исправление меню

- Локальный preview поднят на `http://127.0.0.1:3101`; семь страниц раздела
  `/solutions` открыты отдельными вкладками для проверки.
- В `src/components/Header.tsx` добавлено закрытие `<details>` при смене
  маршрута. Проверка: после открытия «Услуги» и перехода на «ИИ-чат-боты»
  количество открытых выпадающих меню изменилось с 1 до 0.
- Bing Webmaster авторизован. Импорт Google Search Console запущен, но Google
  запросил подтверждение личности на устройствах: код подтверждения `81`.
  После подтверждения продолжить импорт и проверить sitemap/IndexNow.

## 2026-09-22 — пакет коммерческих решений подготовлен локально

- Добавлен единый шаблон посадочных страниц с акцентом на управляемую
  корпоративную базу знаний и AI-агентов: `/solutions` и шесть решений —
  автоматизация продаж, корпоративная база знаний, ИИ-ассистент руководителя,
  голосовой консультант, внедрение ИИ под ключ и агент технической поддержки.
- Новые страницы получили уникальные metadata, Service/FAQ JSON-LD, CTA,
  перелинковку и добавлены в sitemap, desktop/mobile-навигацию и список услуг
  контактной формы.
- TypeScript, ESLint, `git diff --check` и production build прошли; сборка
  генерирует 41 маршрут. Production не изменялся и остаётся на `6003ddf` до
  отдельного подтверждения deploy.
- PageSpeed для текущей live-главной: mobile 90, desktop 100, accessibility 98,
  recommendations 100, SEO 100. Основные бесплатные улучшения — блокирующие
  отрисовку ресурсы (~450 мс), неиспользуемый JS (~26 КиБ) и ручная проверка
  последовательности заголовков.
- Bing Webmaster открыт, но текущая браузерная сессия не авторизована; импорт
  сайта из Google Search Console и IndexNow можно завершить после входа в
  Microsoft-аккаунт. Платные функции и рассылки не запускались.

## 2026-09-22 — внешние SEO-заявки отправлены

- Google Search Console подтвердил отправку запроса на индексацию
  `/cases/executive-assistant`.
- Яндекс Вебмастер принял 11 URL в очередь переобхода; после отправки осталось
  549 адресов дневного лимита.
- В Яндекс Бизнес сохранение подтверждено повторной авторизованной вкладкой:
  название «Комплекс Медиа», телефон `+7 (495) 108-53-16` и email
  `domosedov@mail.ru` загрузились из карточки после восстановления браузера.

## 2026-09-22 — внешний SEO-аудит после deploy

- Search Console подтвердил успешный sitemap и текущие данные: 1 клик, 78
  показов, CTR 1,3%, средняя позиция 47,9; 22 URL проиндексированы и 10
  исключены. Запрос индексации `/cases/executive-assistant` отправлен.
- В Яндекс Вебмастере старые заявки имеют статус «Заявка обработана», а 11
  новых URL находятся в очереди; дневной остаток лимита — 549 адресов.
- В Метрике подтверждены счётчик `103776627` и цель
  `contact_form_success` (ID `590709037`).
- В Яндекс Бизнесе сохранены название «Комплекс Медиа», телефон
  `+7 (495) 108-53-16` и email `domosedov@mail.ru`; сайт указан корректно.
- Платные кампании и внешняя рассылка не запускались.

## 2026-09-22 — локальный SEO-пакет готов

- Завершена перелинковка шести услуг через `CommercialSeoLinks`: чат-боты,
  ИИ-агенты, автоматизация продаж, база знаний, ИИ-помощник руководителя и
  голосовой ИИ-консультант.
- В трёх приоритетных статьях добавлены блоки первого пилота/заказа с CTA:
  `ai-implementation-business`, `ai-for-sales` и `corporate-knowledge-base`.
- Sitemap обновляет `lastModified` только у изменённых услуг, Harness и этих
  трёх статей; demo и `/seo-dashboard` по-прежнему не индексируются.
- Проверки пройдены: TypeScript, ESLint, `git diff --check`, production build
  (34 страницы); локально 10 целевых URL дали `200`, один H1 и один canonical,
  sitemap содержит 23 URL, demo сохранил `noindex`.
- Production deploy, commit/push, health-check и внешние заявки на переобход
  записаны ниже; дальнейший этап — наблюдение за индексацией и конверсиями.

## 2026-09-22 — production deploy завершён

- Commit `6003ddf` отправлен в `origin/master` и выложен на
  `185.65.200.69:/var/www/complexmedia`; `complexmedia.service` active.
- Штатный deploy выполнил fast-forward, `npm ci`, production build на 34
  страницах и readiness-check; deploy lock свободен после завершения.
- Live-проверка: главная, Harness, шесть услуг, три статьи и sitemap вернули
  `200`; sitemap содержит 23 URL, `/seo-dashboard` и demo не включены.
- Все 10 целевых страниц имеют один H1 и canonical; honeypot формы проверен
  безопасным POST `200`, письмо не отправлялось.
- Sitemap/переобходы Google и Яндекса пока не отправлялись; выполнить их отдельным
  SEO-шагом после согласования дневного приоритета URL.

## 2026-09-22 — продолжение без контекста

Сначала прочитать `PROJECT_PLAN.md`, затем этот блок, и только после этого
открывать исходники. Пользователь просит выполнить SEO-пакет: проверить 404 и
`noindex`, выложить обновлённый ИИ Harness, усилить шесть коммерческих услуг,
перелинковать страницы, подготовить/усилить три коммерческие статьи, отправить
sitemap и запросить переобход. Production deploy этого пакета разрешён, но
сначала нужен локальный health-check и сохранение чужого diff.

### С чего начать

```powershell
cd 'C:\Users\darvo\Documents\ComplexMedia Site\repo-hotfix'
git status --short
git diff --stat
```

Незакоммиченные изменения, которые принадлежат текущей задаче:

- `src/app/services/ai-platform/page.tsx`
- `src/components/AiPlatformInteractive.tsx`
- `src/app/api/send-email/route.ts`
- `src/emails/ContactFormEmail.tsx`
- `src/components/CommercialSeoLinks.tsx`
- `src/app/services/ai-bots/Content.tsx`

Не терять их и не делать `reset`, `checkout` или общий pull поверх них. Общий
SEO-блок пока начат только для ИИ-чат-ботов; завершить его на страницах
`ai-agents`, `ai-sales-automation`, `digital-asset`,
`executive-ai-assistant`, `voice-ai-consultant`, затем обработать три статьи.

### Контрольные факты

- Production: `185.65.200.69`, `/var/www/complexmedia`, systemd
  `complexmedia`; deploy только через `/tmp/complexmedia.deploy.lock`.
- Старый `45.67.32.233` считать скомпрометированным и не использовать.
- Mail VPS: `46.23.98.66`, `complexmedia_forn`; Postfix/OpenDKIM/Dovecot/
  firewall и чужие каталоги не менять.
- Ветка GitHub — `master`, default `main` не использовать.
- `/seo-dashboard` защищён Basic Auth и намеренно `noindex`; demo/portfolio также
  не возвращать в индексируемый sitemap.
- Брендовые ключи исключены из SEO KPI: `complex media`, `complex media inc`,
  `комплекс медиа`, `медиа комплекс`, `ооо "комплекс медиа"`.

### Проверка и deploy

Выполнить `npx tsc --noEmit`, ESLint по изменённым файлам, `git diff --check`
и `npm run build`. Windows может завершить только standalone symlink с EPERM;
компиляция должна пройти, а Linux build — в deploy script. Проверить локально
`/services/ai-platform`, шесть услуг, три статьи и `/sitemap.xml`; затем commit
и push в `master`. Перед удалённым запуском сверить `git status --short`, после
него проверить systemd, HTTPS, формы, mail route и каждый изменённый URL.

### Search Console и Яндекс

Последняя точка: Google 22 indexed/10 not indexed (4 noindex, 3 404), sitemap
23 URL processed; Google 3-month baseline 1 click/69 impressions/avg position
43.1. Яндекс baseline 33 impressions/3 clicks за 2026-08-20—2026-09-20.
После deploy проверить конкретные URL в Indexing/URL Inspection, повторно
отправить sitemap и поставить приоритетные URL в переобход Google/Яндекса.
Не считать прочерк позицией 0 и не обещать мгновенную индексацию.

### Аналитика и внешнее продвижение после технического пакета

- Метрика consent-gated: проверить визит на `https://complexmedia.ru` после
  «Разрешить» и наличие `mc.yandex.ru`; нули за неделю не доказывают поломку
  без такого теста. Ежедневное хранение API-данных ещё не реализовано.
- Внешние каталоги: RUSSOFT (ИНН ИП `773177886200`), BPMSoft, Лидер ИИ,
  PickTech; тексты 10 персональных предложений лежат в
  `SEO_PARTNER_OUTREACH.md`. Для каталогов разрешены телефон
  `+7 (495) 108-53-16` и `domosedov@mail.ru`; `info@complexmedia.ru` пока нет.
  Хабр отложен. Никакой массовой рассылки, покупки ссылок или накрутки.
- GitHub Actions уже подготовлен, но `DEPLOY_SSH_KEY` нужно добавить вручную в
  GitHub Secrets; это сокращает ручные шаги, но не является обязательным для
  текущего deploy.

По завершении добавить commit, health-check, sitemap и статусы переобхода в
`project_state.md` и этот handoff. Подробный критерий готовности — в
`PROJECT_PLAN.md`.

## 2026-09-12 — production deploy: защита контактной формы

- Коммит `48e664f` развернут на `185.65.200.69`: HTML-инъекция в сообщении
  устранена, добавлены honeypot и лимит 3 заявки/10 минут/IP.
- `complexmedia.service` active; публичные страницы, sitemap и безопасный
  honeypot-запрос API проверены с HTTP `200`.

## 2026-09-09 — production deploy: закрытие меню услуг

- Desktop-меню услуг закрывается сразу после выбора ссылки; исправление в
  `src/components/Header.tsx`.
- Коммит `3a70439` развернут на `185.65.200.69`; `complexmedia.service` active,
  публичный маршрут проверен с HTTP `200`.

## 2026-09-09 — production deploy платформы

- Готова новая `/services/ai-platform` — «Корпоративная платформа ИИ-сотрудников».
- Добавлены внутренние ссылки с главной, Header, MobileMenu, ServiceNavigation и
  sitemap; локальная проверка URL возвращает `200`, title и FAQ schema присутствуют.
- Preview: `http://localhost:3000/services/ai-platform`.
- Коммит `cf3088d` выложен на `185.65.200.69`; `complexmedia.service` перезапущен.
- Live-проверка: `https://complexmedia.ru/services/ai-platform` и
  `https://complexmedia.ru/sitemap.xml` возвращают `200`, sitemap содержит новый URL.
- Текст собран по `D:\\yu\\Codex\\kb\\project_brief.md`, потому что TenChat-страница
  не отдала содержимое автоматической проверке; пользователь просмотрел локальный preview.
- В `scripts/deploy-production.sh` исправлена systemd-проверка, которая могла
  пропустить restart при `pipefail`.

## Актуально на 2026-08-10

- Новый production VPS: `185.65.200.69`, пользователь `ubuntu`, systemd `complexmedia`, Nginx.
- `https://complexmedia.ru/` восстановлен: HTTPS `200`, HTTP → HTTPS; Let's Encrypt до 2026-11-08, Certbot renewal включён.
- `www.complexmedia.ru` всё ещё указывает на старый VPS `45.67.32.233`; перед включением `www` нужно обновить DNS и выпустить сертификат для него.
- Mail VPS: `46.23.98.66`, `complexmedia_forn`; web→mail ключ ограничен forced `sendmail`, maintenance-доступ проверен.

## Следующий SEO-шаг

- Локально готова `/services/voice-ai-consultant`; TypeScript проходит, production build компилируется.
- Перед production deploy нужно показать пользователю локальную страницу; после deploy добавить URL в переобход Google/Яндекса.
- В `www` DNS всё ещё наблюдался старый IP `45.67.32.233`; после обновления выпустить сертификат для `www`.

- Публичные изменения без дашборда отправлены в GitHub `master`, коммит
  `8641328`. Проверка production после push: `/articles` и
  `/services/ai-sales-automation` отвечают `404`, автодеплоя нет.
- Следующее обязательное действие — получить рабочий SSH-ключ/пароль для
  `ubuntu@45.67.32.233` и задеплоить `8641328` под deploy-lock, сохранив
  production-only файлы. Дашборд в этот deploy не включать.

- Рабочая папка: `D:\yu\Codex\complexmedia site`; ветка `master`, HEAD `c676a64`, локально чисто до добавления project-файлов.
- Production: `45.67.32.233:/var/www/complexmedia`, PM2 `complexmedia`, Nginx, порт `3000`.
- Production deploy выполнен 2026-07-30; PM2 online, публичные маршруты и форма
  проверены.
- Сначала выполнить `git status --short` локально и на VPS.
- На VPS уже есть чужой dirty diff: `next.config.ts`, `tsconfig.json`, `ecosystem.config.js`, три файла `public/`; не перезаписывать.
- GitHub default `main` почти пуст, рабочая ветка — `master`.
- Перед deploy использовать `flock /tmp/complexmedia.deploy.lock`.
- Ponytail full активен.
- Локально Resend заменён на Nodemailer + прямой SSH/sendmail.
- Mail server: `mail.cmedia-lead.ru` (`46.23.98.66`), пользователь `complexmedia_forn`, без sudo.
- Отдельный wrapper удалён: Nodemailer запускает системный `ssh` напрямую; приватный ключ не коммитить.
- Mail-ключ находится на web-VPS в
  `/home/ubuntu/.ssh/complexmedia_forn_mail_vps_ed25519`, mode `600`.
- Одно техническое письмо принято mail-сервером, очередь после отправки пуста.
- Локальный API формы проверен: `POST /api/send-email` → `200`.
- Все ссылки на `https://t.me/complexmedia_bot` и связанные CTA удалены.
- Добавлен consent-баннер; Яндекс Метрика не загружается до согласия.
- Политика конфиденциальности обновлена в части аналитики и cookie.
- На главной добавлены пять кейсов, бизнес-аудит и ссылка «Кейсы» в навигации.
- Кейсы доступны по `/cases/<slug>`, интерфейсы для скриншотов —
  `/cases/<slug>/demo`; demo-страницы закрыты от индексации.
- Добавлен кейс личного ИИ-помощника руководителя и соответствующий блок на
  странице ИИ-агентов; в кейсе естественно упомянуты AI Harness и Hermes.
- Тексты кейсов уточнены, а блок бизнес-анализа индивидуализирован для каждой
  отрасли.
- SEO-база готова: уникальные metadata и canonical, Open Graph/Twitter,
  Organization/WebSite, BreadcrumbList, robots и полный Sitemap.
- Удалён дублирующий `public/favicon.ico`, вызывавший 500; используется
  `src/app/favicon.ico`.
- После кейсов и SEO проходят TypeScript, ESLint, `git diff --check`, проверка
  metadata/H1/внутренних ссылок и локальных маршрутов;
  полный production build повторить перед deploy.
- Preview запущен на `http://127.0.0.1:3001`.
- Изменения задеплоены, но локально и на GitHub не коммитились.
- Backup перед deploy:
  `/home/ubuntu/complexmedia-backup-20260730-095742.tar.gz`.
- Production-only `public/favicon.ico` нужен из-за Nginx location для `.ico`;
  локально этот дубль удалён, чтобы Next.js 15 не возвращал конфликт.
- Новый локальный этап SEO ещё не деплоился: см. `SEO_SEMANTIC_MAP.md`.
- Wordstat собран 2026-07-30 за период 29.06.2026–28.07.2026. Главные
  кластеры: внедрение ИИ в бизнес, ИИ-агенты для бизнеса, ИИ-чат-боты,
  корпоративная база знаний, ИИ для отдела продаж и ИИ-помощник руководителя.
- Локально обновлены H1/metadata главной и услуг, а CTA конкретизированы по
  каждой услуге. Preview: `http://127.0.0.1:3001`.
- Перед следующим deploy показать локальный результат пользователю и получить
  отдельное подтверждение; затем использовать deploy-lock.
- Последний production SEO-deploy выполнен 2026-07-30; PM2 `complexmedia`
  online. Backup: `/home/ubuntu/complexmedia-source-pre-seo-20260730-154022.tar.gz`
  и `/home/ubuntu/complexmedia-runtime-pre-seo-20260730-154022.tar.gz`.
- Яндекс Вебмастер: сайт подтверждён HTML-файлом, sitemap отправлен, главная и
  четыре услуги поставлены в очередь на переобход.
- Google Search Console: URL-prefix property подтверждён, sitemap отправлен,
  главная уже находится в индексе.
- `public/yandex_580a296a69f9c90a.html` не удалять: файл сохраняет
  подтверждение прав Яндекс Вебмастера.
- В Яндекс Метрике создана цель «Успешная отправка формы»:
  `contact_form_success`; локальный код вызывает её только после `200` API и
  `result.success`.
- Локально создана `/services/ai-sales-automation`, добавлена в главную,
  навигацию услуг, контактную форму и sitemap. TypeScript, ESLint,
  `git diff --check`, production build и локальные `200` проходят.
- В Header добавлено нативное `<details>`-меню услуг, в MobileMenu — те же
  прямые ссылки. Desktop-клик, переход на «ИИ для продаж» и mobile проверены.
- Локально создана `/services/executive-ai-assistant` с отдельным интентом
  личного ИИ-помощника руководителя; добавлены ссылки с главной,
  `/services/ai-agents`, меню и формы, а также ссылка на кейс и запись в sitemap.
- После добавления страницы production build Next.js 15.3.1 сгенерировал 26
  страниц; TypeScript, ESLint, `git diff --check`, desktop/mobile и локальные
  маршруты проходят.
- Локально создана `/services/ai-consulting`, добавлена на главную, в Header,
  MobileMenu, ServiceNavigation, форму и sitemap; из блока бизнес-аудита на
  главной добавлена контекстная ссылка.
- Для ИИ-консалтинга TypeScript, ESLint, `git diff --check`, desktop/mobile и
  локальные `200` проходят. Полный build после этой последней страницы
  повторить один раз непосредственно перед deploy.
- Локально создано руководство `/articles/ai-implementation-business` с
  Article/FAQ/Breadcrumb schema, CTA на ИИ-консалтинг и форму и внутренними
  ссылками с Hero, Footer и страницы ИИ-консалтинга; добавлено в sitemap.
- Для статьи TypeScript, ESLint, `git diff --check`, schema, sitemap,
  desktop/mobile и локальный `200` проходят. Production не менялся.
- Локально создана `/articles/ai-for-sales`; статья связана с
  `/services/ai-sales-automation`, кейсом `/cases/equipment-sales`, Footer и
  sitemap. Article/FAQPage/BreadcrumbList schema присутствуют.
- Для новой статьи проходят TypeScript, ESLint, `git diff --check`, локальный
  `200`, desktop/mobile и проверка отсутствия горизонтального переполнения.
- Локально создана `/articles/corporate-knowledge-base`; добавлены schema,
  ссылка с `/services/digital-asset`, CTA на услугу и кейс
  `/cases/metal-production`, Footer и sitemap.
- Для статьи о базе знаний проходят TypeScript, ESLint, `git diff --check`,
  локальные `200`, desktop/mobile и проверка консоли.
- Локально создана `/articles/ai-agent-vs-chatbot`; добавлены Article,
  FAQPage и BreadcrumbList schema, ссылки с `/services/ai-agents` и
  `/services/ai-bots`, ссылки на два кейса, Footer и sitemap.
- Для сравнительной статьи проходят TypeScript, ESLint, `git diff --check`,
  локальные `200`, desktop/mobile, проверка ссылок и консоли.
- Локально создан `/articles` с четырьмя карточками и ItemList schema. Ссылка
  «Статьи» добавлена в Header, MobileMenu и Footer, маршрут — в sitemap.
- Индекс статей проверен на 1280/900/768/390 px; навигация, CTA, отсутствие
  переполнения, TypeScript, ESLint, `git diff --check` и консоль проходят.
- Dev-preview запущен на `127.0.0.1:3001`; его процесс может остановиться
  после завершения среды, тогда запускать `npm.cmd run dev -- --port 3001`.
- Финальный production build Next.js 15.3.1 прошёл: 32 страницы.
- Проверка sitemap: 21/21 индексируемых URL отвечают `200`, имеют один H1 и
  один canonical.
- В Яндекс Вебмастер загружены 30 целевых запросов. Google Search Console пока
  обрабатывает данные; Яндекс ещё не показывает позиции и клики.
- Метрика за 1–30 июля: 170 визитов, 129 посетителей, 3 поисковых визита.
  Прямые отчёты и еженедельный регламент — `SEO_MONITORING.md`.
- Контентный план 4/4 завершён; следующие материалы выбирать только по
  фактическим запросам с показами.
- Preview для согласования:
  `http://127.0.0.1:3001/articles`.
- Новая страница и событие Метрики ещё не деплоились. После просмотра получить
  отдельное разрешение пользователя и только затем выполнять deploy под lock.
- Локально готов `/seo-dashboard`; preview:
  `http://localhost:3001/seo-dashboard`. Дашборд закрыт Basic Auth через
  `SEO_DASHBOARD_USER`/`SEO_DASHBOARD_PASSWORD`, имеет `noindex, nofollow`, не
  добавлен в меню и sitemap.
- Проверки дашборда: production build — 33 страницы; без авторизации `401`, с
  авторизацией `200`; desktop/mobile и отсутствие внешнего overflow проходят.
- Пользователь разрешил deploy SEO-пакета, но прежний пароль пользователя
  `ubuntu` на web VPS больше не принимается. Нужен актуальный пароль или
  SSH-ключ; до этого не повторять перебор и не менять production.
- Разрешение на deploy основного SEO-пакета не считать разрешением публиковать
  новый дашборд: сначала показать его пользователю и отдельно согласовать
  production-доступ и постоянные учётные данные.
- После обратной связи пользователя период дашборда выбирается календарями;
  добавлена таблица всех 30 запросов с колонками Google/Яндекс и
  динамикой за день/неделю. До получения первых данных позиции показываются
  как «—», без выдуманных значений.
- SSH-диагностика без новой попытки пароля: `45.67.32.233:22` доступен,
  аутентификация `publickey,password` разрешена. Значит, блокировка не вызвана
  отключением парольного входа; не перебирать пароль.
- Локальный preview `/seo-dashboard` обновлён: выбор дат, статусы API,
  дневная динамика Google/Яндекс и блок реальных новых запросов. Google API
  подключён и отвечает, но Search Console пока возвращает пустой набор.
- Google JSON-ключ находится вне Git. Для запуска указать
  `GOOGLE_SEARCH_CONSOLE_CREDENTIALS_FILE`; не копировать ключ в проект.
- Яндекс OAuth-приложение и read-only consent созданы, но обмен кода на
  `YANDEX_OAUTH_TOKEN` требует одного ручного безопасного шага. Не публиковать
  Client secret, код или токен в Git/чатах.
- 01.08.2026 пользователь разрешил production-деплой всего SEO-пакета и
  защищённого дашборда. Сначала закоммитить/отправить оставшиеся файлы.
- GitHub Actions deploy готов, но до рабочего SSH deploy-key job будет безопасно
  пропускаться. Прежний пароль `ubuntu` не перебирать: он уже отклонён.
- OAuth-приложению добавлено `webmaster:verify`; новый токен не сохранять без
  явного согласия пользователя, потому что право также позволяет добавлять сайты.
- 05.08.2026 согласие получено, токен перевыпущен и защищён локальным ACL.
  Google, Яндекс Вебмастер и Метрика в локальном `/seo-dashboard` имеют статус
  `API подключён`; Яндекс query analytics вернул 9 запросов с позициями.
- Следующий блокер — установить публичный ключ
  `~/.ssh/complexmedia_web_deploy_ed25519.pub` в `authorized_keys` пользователя
  `ubuntu` на `45.67.32.233`; без этого production deploy невозможен.
- 06.08.2026 ключ установлен, ручной deploy на `fed4049` завершён. Production
  URL и sitemap отвечают `200`; `/seo-dashboard` защищён Basic Auth и все три API
  подключены.
- Индексация ещё не завершена: Яндекс показывает 8 URL (4 старых service URL),
  Google не вернул страницы `/articles` и новых `/services` за выбранный период.
  Следующий SEO-шаг — отправить sitemap и запросить переобход при подтверждении.
## Последнее обновление 06.08.2026

- Sitemap и 14 URL отправлены в Яндекс Вебмастер; очередь принята, sitemap-переобход pending.
- Google Search Console отклонил sitemap с 403 из-за read-only доступа сервисного аккаунта; после выдачи полного доступа повторить PUT.
- Два брендовых запроса исключены из discovered в дашборде, коммерческие метаданные страниц услуг усилены.
## Проверка 08.08.2026

- Яндекс уже видит 21 URL сайта; 19 задач переобхода завершены.
- Google пока передаёт только 2 брендовых запроса, целевые коммерческие ключи — без показов.
- Добавлены быстрые периоды «Последний день» и «Последние 3 дня».

## 2026-08-10 — incident handoff

- Production incident investigated and contained. Root cause was Next.js 15.3.1 RSC RCE; attacker-launched processes exhausted VPS resources.
- Current production: commit `0b3c348`, Next.js 15.5.21, clean build, PM2 online, `https://complexmedia.ru/` returns 200.
- Confirmed cron/profile persistence was removed; quarantine is `/home/ubuntu/complexmedia-incident-20260810`. Mail VPS, Postfix, OpenDKIM, Dovecot and firewall were not changed.
- Before declaring incident closed: rotate secrets accessible to `ubuntu` (mail VPS SSH key, API/OAuth/SMTP credentials) and approve a clean VPS rebuild. Root disk remains 94% full.

## 2026-08-11 — SEO continuation

- Local `/services/voice-ai-consultant` now includes visible FAQ, `Service` + `FAQPage` schema,
  internal navigation, phone CTA and sitemap entry dated `2026-08-11`.
- Local preview check passed: route and sitemap return `200`; TypeScript/build commands are
  currently blocked by Windows `EPERM` resolving `C:\Users\darvo`, an environment issue.
- Production is intentionally unchanged: live voice route is `404` until deploy approval;
  root and sitemap are `200` on `185.65.200.69`.
- Before deploy, re-check `www.complexmedia.ru` against `1.1.1.1`/`8.8.8.8`: both still return
  `45.67.32.233`; update DNS first, then issue the separate `www` certificate.

## 2026-08-11 — post-deploy

- Production commit `874c853` is live on `185.65.200.69`; home, voice service,
  clinic case and sitemap return `200`. Sitemap contains 22 URLs.
- Yandex recrawl request for `/services/voice-ai-consultant` accepted and is
  currently `IN_PROGRESS`.
- GitHub Actions workflow now targets `185.65.200.69`; deploy script supports
  the new systemd service and the legacy PM2 fallback. GitHub secret
  `DEPLOY_SSH_KEY` still must be added manually before automatic deploys run.
- Google recrawl remains blocked until the Search Console service account gets
  full access. `www.complexmedia.ru` DNS still points to `45.67.32.233`.

## 2026-08-11 — Google access completed

- В Search Console сервисный аккаунт `complexmedia-seo-dashboard` уже имеет
  «Полный доступ»; повторно добавлять пользователя не нужно.
- `/sitemap.xml` отправлен через интерфейс Google и получил статус «Успешно»;
  найдено 22 страницы.
- `/services/voice-ai-consultant` уже в индексе Google, запрос на обновление
  индексирования отправлен и принят.
- Единственный нерешённый доменный вопрос — публичный `www.complexmedia.ru`
  всё ещё указывает на `45.67.32.233`.

## 2026-12-28 — SEO/GEO audit (из Search Console)
- GSC 25 Dec: 34 indexed, 13 excluded. Canonical alert is one intentional UTM duplicate of /services/ai-platform, HTTP 200 and canonical clean. 5 demo noindex, privacy-policy/ redirects to canonical, 2 font files are not landing pages, 3 obsolete unrelated 404 retained rather than false redirects.
- /cases/metal-production live test Googlebot indexable, one breadcrumb valid; indexing request accepted 28 Dec 00:53 MSK. Title specific to metal stock KB and illustrative source-based workflow/linking added. Metrics remain pilot targets, not actual achieved results.
- All 36 live sitemap URLs HTTP200, unique Title/Description, one H1 and self canonical, JSON-LD valid. Four missing Service schemas fixed, /solutions wrong inherited OG and doubled brand fixed. Existing 50-keyword map/14 commercial landings retained; GEO no fake results or keyword stuffing.
- Google generative AI beta (28 Nov–25 Dec): 3 impressions, 1 click, main page; 3 months 9 impressions/2 clicks. All search 26 Sep–25 Dec: 324 impressions, 13 clicks, CTR 4%, avg position 49. Sample very low.
- Sitemap GSC last read 17 Dec (31 URLs), currently live 36; resubmit once after deployment. www still separate masterhost zone points 45.67.32.233; no DNS changed.
- Before production build deploy lock and disk minimum checked; direct SSH from Windows timed out, GitHub Actions deploy remains established route. Preserve original favicon and rollback path.

## 2026-12-28 - security candidate, NOT deployed
- Production remains 7826675 (verified 36/36 HTTP 200, standalone systemd). The isolated branch security/next-patch-20261228 bumps Next.js and matching ESLint config 15.5.21 -> 15.5.31, removes unused react-email CLI (the contact template still uses @react-email/components), and applies compatible audit fixes without --force. Lockfile packages 592 -> 432; 163 removed, 3 added, 69 changed. Sharp 0.35.6 with Linux x64 binaries; React and application code unchanged.
- Production-only npm audit 21 -> 8 (critical 2 -> 0, high 17 -> 7, moderate 2 -> 1). Main Next Linux image-optimization advisory GHSA-2464-fhr4-w9xw, AVIF GHSA-2xp9-vwfh-vxw4; cross-spawn critical GHSA-ghv9-86vm-4v8m is Windows-specific. Remaining depend on major upgrade or unpatched HTML email chain: review separately; no claim of zero vulnerabilities.
- Fresh isolated install and 47-page build passed. Standalone localhost: 36/36 HTTP 200 with exact canonical/title/description/OG, 16 Service/5 Article; dashboard unauthenticated 401/noindex; normal image optimizer 200; invalid form 400, honeypot 200, valid synthetic rendered email 200 via stub (no external network or real email). No production change. Await explicit approval for deployment; use existing verified SSH path, lock, backup, disk and public regression checks.

## 2026-12-28 - security release VERIFIED in production at 01:29 MSK
- User approved release, production commit 26eb4721187404aa6a67da6a524ce0d6f4f8f1fd. GitHub Actions 52180783309 success; tested old build backup 51 MiB. systemd active, local root 200. Actual standalone Next 15.5.31, sharp 0.35.6; disk available 2110 MiB. npm audit --omit=dev on server: 8 total, 7 high, 1 moderate, 0 critical.
- Public HTTP regression 36/36, unique meta/self canonical/OG/H1, 16 Service, 5 Article, 13 FAQPage/BreadcrumbList; dashboard 401/noindex; normal image optimizer 200; invalid send-email request 400. Full isolated mocked email delivery passed, no actual production message sent. SEO/GEO unchanged, www still unresolved. Next action: read-only index/GEO check 11 Jan, separate review for remaining noncritical package issues if requested.
