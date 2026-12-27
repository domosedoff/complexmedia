# Project state

## 2026-10-05 — production, переобход и IndexNow

- Развёрнут commit `20cf7ea`; production-служба `complexmedia` активна. Новые
  страницы `/solutions/*` и страница-раздел доступны; sitemap обновлён.
- В Google Search Console повторно отправлен sitemap; все семь коммерческих
  URL поставлены в запрос переобхода. Google принял заявки, но индексация ещё
  не подтверждена.
- Яндекс Вебмастер принял восемь адресов (`/solutions` и семь страниц решений)
  со статусом «В очереди»; после отправки осталось 552 адреса на сегодня.
- В корне production опубликован валидный IndexNow-файл с ключом из 32
  шестнадцатеричных символов; старый файл с недопустимым форматом удалён.
  Первый POST восьми URL вернул HTTP 202 (проверка ключа ожидалась), повторный
  после публикации ключа — HTTP 200 (URL успешно переданы). Индексация не
  гарантируется.
- До публикации baseline: Google за 3 месяца — 91 показ, 1 клик, CTR 1,1%,
  средняя позиция 47,5; 22 URL в индексе и 10 вне индекса. Метрика за
  06.09–05.10 — 48 визитов; срез за текущий день на момент проверки — 0 визитов,
  0 достижений целей.
- Следующий SEO-контроль — через 2–3 недели; сравнить Search Console,
  Яндекс.Вебмастер, Метрику и отправки форм.

## 2026-10-04 — CRM и AI-агенты, расширение поддержки

- В локальном коде обновлены `/solutions/executive-ai-assistant` и
  `/solutions/ai-support-agent`: добавлены CRM, результаты телефонного
  консультанта (диалог по ролям, аудиозапись и саммари), подключение CRM
  клиента, работа поддержки 24/7, параллельная обработка обращений и акцент
  на клиентоориентированности.
- Добавлена `/solutions/crm-ai-agents` о CRM на нашей платформе и работе
  AI-агентов с CRM платформы или CRM клиента; маршрут включён в sitemap и
  контактную форму.
- `npm run lint` и `npm run build` прошли; сборка генерирует 42 маршрута.
  Production не изменялся и остаётся на ранее опубликованной версии.
- Свежий замер аналитики: Google Search Console — 91 показ, 1 клик, CTR 1,1%,
  средняя позиция 47,5 за 3 месяца; 22 страницы проиндексированы и 10
  исключены. Яндекс Метрика — 48 визитов за 6 сентября—5 октября; сегодня
  0 визитов и 0 достижений целей. Новые страницы ещё не опубликованы, поэтому
  live-метрики пока их не отражают.

## 2026-09-25 — Bing Webmaster и sitemap

- Сайт `https://complexmedia.ru/` импортирован в Bing Webmaster через
  авторизованный Google Search Console.
- Bing автоматически принял `https://complexmedia.ru/sitemap.xml`: статус
  `Success`, 23 обнаруженных URL, 0 ошибок и 0 предупреждений.
- Раздел IndexNow открыт. Ключевой файл и отправка URL ещё не включались,
  потому что для этого требуется production deploy; локальный файл
  `public/complexmedia-indexnow-20260925.txt` подготовлен, production не
  изменялся.

## 2026-09-24 — preview и исправление выпадающего меню

- Локальный preview новых решений поднят на `127.0.0.1:3101`; обзор и шесть
  страниц `/solutions/*` открыты в браузере отдельными вкладками.
- Исправлено зависшее desktop-меню услуг: `Header` теперь закрывает `<details>`
  при смене маршрута. Локальная проверка перехода «Услуги → ИИ-чат-боты»
  подтвердила `1 → 0` открытых меню.
- В Bing Webmaster выполнен вход и начат импорт сайта из Google Search Console.
  Google запросил подтверждение личности на устройстве; до подтверждения
  импорт не завершён. Production не изменялся.

## 2026-09-22 — новые коммерческие решения подготовлены локально

- Созданы `/solutions` и шесть SEO-посадочных страниц: автоматизация продаж,
  корпоративная база знаний, ИИ-ассистент руководителя, голосовой консультант,
  внедрение ИИ под ключ и агент технической поддержки.
- Все страницы построены на общем шаблоне и подчёркивают управляемую базу знаний:
  версии, источники и доступы используются AI-агентами при ответах и выполнении
  задач. Добавлены уникальные metadata, Service/FAQ JSON-LD, CTA, sitemap и
  desktop/mobile-навигация.
- `npx tsc --noEmit`, ESLint, `git diff --check` и `npm run build` прошли;
  сборка сгенерировала 41 маршрут. Production не изменялся и остаётся на
  `6003ddf`; требуется отдельное подтверждение для deploy.
- PageSpeed текущей live-главной: mobile 90, desktop 100, accessibility 98,
  recommendations 100, SEO 100. Bing Webmaster открыт, но вход не выполнен,
  поэтому импорт сайта и IndexNow пока не завершены.

## 2026-09-22 — внешние SEO-заявки отправлены

- Google Search Console подтвердил: «Отправлен запрос на индексирование» для
  `https://complexmedia.ru/cases/executive-assistant`.
- Яндекс Вебмастер принял 11 URL на переобход: Harness, шесть услуг, три
  статьи и тот же приоритетный кейс. Все отображаются со статусом «В очереди»;
  дневной лимит после отправки — 549 адресов.
- В Яндекс Бизнес сохранены согласованные значения «Комплекс Медиа»,
  `+7 (495) 108-53-16` и `domosedov@mail.ru`: после восстановления браузера
  новая авторизованная вкладка загрузила эти значения с сервера, а заголовок
  карточки также отображает «Комплекс Медиа».

## 2026-09-22 — внешний SEO-аудит после deploy

- Google Search Console: sitemap `/sitemap.xml` обработан успешно; за текущий
  3-месячный период — 1 клик, 78 показов, CTR 1,3%, средняя позиция 47,9.
  Индексация: 22 страницы проиндексированы, 10 исключены (4 намеренных
  `noindex`, 3 старых 404, 1 редирект, 1 «обнаружена, не проиндексирована» и
  1 `robots.txt`, просканированный, но не индексируемый).
- Приоритетный URL `/cases/executive-assistant` проверен в URL Inspection:
  Google его не знает, в sitemap он не найден; запрос индексации отправлен и
  подтверждён интерфейсом Search Console.
- Яндекс Вебмастер: очередь прежних заявок обработана; после отправки новых
  заявок в очереди находятся 11 URL, дневной остаток — 549 адресов.
- Яндекс Метрика: счётчик `103776627` (`complexmedia.ru`) авторизован; цель
  «Успешная отправка формы» (`contact_form_success`, ID `590709037`) существует,
  дополнительно включены автоцели отправки формы и перехода в мессенджер.
- Яндекс Бизнес: карточка `51538906328` авторизована, сайт указан как
  `https://complexmedia.ru/`, сохранены название «Комплекс Медиа», телефон
  `+7 (495) 108-53-16` и email `domosedov@mail.ru`.

## 2026-09-22 — локальный SEO-пакет завершён

- На шести услугах (`ai-bots`, `ai-agents`, `ai-sales-automation`,
  `digital-asset`, `executive-ai-assistant`, `voice-ai-consultant`) добавлен
  единый коммерческий блок с контекстными ссылками на услуги, статьи и кейсы.
- В трёх приоритетных статьях добавлены блоки «как заказать первый пилот» с
  CTA и ссылками на релевантные услуги/демонстрации.
- Для изменённых услуг, Harness и трёх статей обновлена дата в sitemap;
  намеренные `noindex` для demo и `/seo-dashboard` не менялись.
- Локальные проверки: `npx tsc --noEmit`, ESLint, `git diff --check` и
  `npm run build` прошли; Next.js сгенерировал 34 страницы.
- Локальный preview health-check: 10 целевых URL вернули `200`, каждый имеет
  один H1 и один canonical; sitemap содержит 23 URL. Production не деплоился.
- Commit/push и production deploy записаны ниже; внешние заявки на переобход
  выполнены и зафиксированы в актуальной записи выше.

## 2026-09-22 — production deploy `6003ddf`

- Commit `6003ddf` отправлен в `origin/master` и выложен на
  `185.65.200.69:/var/www/complexmedia` штатным deploy-скриптом с внутренним
  `/tmp/complexmedia.deploy.lock`.
- Production build прошёл, `complexmedia.service` active, production checkout
  чистый и совпадает с `origin/master`.
- Live health-check: главная, Harness, шесть услуг, три статьи и sitemap —
  HTTP `200`; sitemap содержит 23 URL, `/seo-dashboard` и demo в нём отсутствуют.
- Все 10 целевых страниц имеют один H1 и один canonical. Безопасный honeypot
  POST `/api/send-email` вернул HTTP `200` без отправки письма.
- Повторная отправка sitemap и запросы переобхода Google/Яндекса не выполнялись;
  это следующий отдельный SEO-шаг.

## 2026-09-22 — authoritative handoff state

Подробный backlog находится в `PROJECT_PLAN.md`; старые датированные записи
ниже — история и не должны переопределять этот блок.

- Рабочий репозиторий: `master`, последний зафиксированный production commit
  до текущей незакоммиченной работы — `c29fd70`.
- Production: `185.65.200.69:/var/www/complexmedia`, systemd
  `complexmedia`, Nginx → `localhost:3000`. Старый `45.67.32.233` не
  использовать. В этой сессии SSH-проверка ключом не прошла из-за локального
  ограничения доступа к файлу ключа; перед deploy перепроверить доступ и
  production `git status --short`.
- Текущая незакоммиченная работа: страница `/services/ai-platform`,
  интерактивный компонент Harness, дополнительные поля формы/письма и полный
  локальный SEO-пакет перелинковки шести услуг и трёх статей. Всё ещё не
  выложено в production.
- Следующий шаг: показать пользователю локально готовый результат и после
  отдельного подтверждения выполнить commit/push, deploy под
  `/tmp/complexmedia.deploy.lock` и переобходы.
- Индексация на последней проверке: Google — 22 indexed и 10 not indexed,
  включая 4 `noindex` и 3 `404`; sitemap из 23 URL обработан успешно.
  `/seo-dashboard`, case demo и portfolio имеют намеренный noindex; не снимать
  его без отдельной причины.
- SEO baseline: Google за 3 месяца до 2026-09-19 — 1 click, 69 impressions,
  CTR 1,4%, avg position 43,1; Яндекс за 2026-08-20—2026-09-20 — 33 показа,
  3 клика, CTR 9,09%; Метрика за 2026-08-23—2026-09-22 — 45 визитов, последняя
  неделя и сегодня — 0. Метрика consent-gated: тестировать после нажатия
  «Разрешить», а не по начальному HTML.
- Следующие внешние действия после deploy: повторно отправить sitemap,
  запросить переобход приоритетных URL в Google и Яндексе, через 2–3 недели
  сравнить показы/позиции/клики/визиты/заявки. Подробные ссылки и контакты — в
  `SEO_MONITORING.md`, `SEO_SEMANTIC_MAP.md` и `SEO_PARTNER_OUTREACH.md`.

## 2026-09-12 — production deploy: защита контактной формы

- Сообщение заявки теперь рендерится как текст с переносами строк; HTML не
  вставляется через `dangerouslySetInnerHTML`.
- Добавлены honeypot-поле и rate limit: до 3 заявок за 10 минут с одного IP.
- Коммит `48e664f` выложен на `185.65.200.69` под deploy-lock; сборка и
  перезапуск `complexmedia.service` завершились успешно.
- Проверены production `/`, `/contact`, `/services/ai-platform`, sitemap и
  honeypot-запрос API: HTTP `200`; deploy-lock свободен.

## 2026-09-09 — production deploy: закрытие меню услуг

- В desktop Header добавлен обработчик, который закрывает `<details>` после
  выбора пункта услуги; mobile-меню уже закрывалось через `onClose`.
- Коммит `3a70439` выложен на `185.65.200.69` под deploy-lock; сборка и
  перезапуск `complexmedia.service` завершились успешно.
- Проверено: `https://complexmedia.ru/services/executive-ai-assistant` и
  локальный health-check на VPS возвращают HTTP `200`.

## 2026-09-09 — production deploy платформы ИИ-сотрудников

- Добавлена `/services/ai-platform`: публичное описание корпоративной платформы,
  ИИ-сотрудников, базы знаний, каталогов, задач, каналов и контроля ответов.
- Страница добавлена в desktop/mobile-навигацию, ServiceNavigation, главную и
  sitemap; добавлены Service/FAQ JSON-LD и SEO metadata.
- Локальный URL: `http://localhost:3000/services/ai-platform`.
- Коммит `cf3088d` отправлен в GitHub `master` и выложен на `185.65.200.69`.
- `complexmedia.service` перезапущен под `/tmp/complexmedia.deploy.lock`;
  публичная страница и sitemap проверены: HTTP `200`.
- Исходный материал TenChat не удалось автоматически прочитать, поэтому текст
  собран по актуальному брифу платформы из `D:\\yu\\Codex\\kb` и проверен
  локально перед deploy.
- В deploy-скрипте исправлена проверка systemd-юнита: вместо pipeline с
  `grep -q` используется `systemctl cat`, чтобы `pipefail` не пропускал restart.

## 2026-08-10 — новый production VPS и HTTPS

- Production работает на `185.65.200.69`: systemd `complexmedia` и Nginx активны.
- Для `complexmedia.ru` выпущен и установлен Let's Encrypt сертификат; HTTPS отвечает `200`, HTTP перенаправляется на HTTPS.
- Сертификат действителен до 2026-11-08 и настроено автоматическое продление Certbot.
- `www.complexmedia.ru` пока указывает на старый VPS `45.67.32.233`; DNS-запись не менялась.

## 2026-08-11 — локальная SEO-услуга голосового ИИ

- Локально добавлена `/services/voice-ai-consultant`: metadata, Service schema, телефонная демонстрация, CTA и сценарии внедрения.
- Страница добавлена в главную, desktop/mobile-меню, ServiceNavigation и sitemap; в SEO-дашборд добавлены 6 коммерческих запросов.
- TypeScript проходит; production build компилируется и генерирует 33 маршрута. Финальный standalone-шаг локально блокируется Windows symlink от pnpm.
- Новая услуга пока не развернута в production и не отправлена на переобход.
- Для страницы добавлен видимый FAQ и `FAQPage` schema; sitemap получил актуальную дату `2026-08-11`.
- Read-only production-проверка: корень и live sitemap отвечают `200`, новый URL пока `404` до deploy.
- Публичные DNS `1.1.1.1` и `8.8.8.8` ещё возвращают старый IP для `www`; отдельный сертификат `www` не выпускался.

## 2026-08-11 — production SEO deploy

- Production обновлён до `874c853`: `/services/voice-ai-consultant` и ссылка из
  `/cases/cosmetology-clinic` отвечают `200`; sitemap содержит 22 URL.
- Яндекс Вебмастер принял URL голосовой услуги в очередь переобхода; статус
  `IN_PROGRESS`, task id сохранён только в локальном журнале текущей работы.
- Google переобход не запускался: доступ сервисного аккаунта к Search Console
  остаётся read-only, предыдущая отправка sitemap возвращала `403`.

## 2026-08-11 — Google Search Console completed

- В Search Console подтверждено полное разрешение сервисного аккаунта
  `complexmedia-seo-dashboard`.
- Sitemap повторно отправлен и обработан успешно; Google показывает 22 найденные страницы.
- Голосовая страница уже присутствует в индексе; отправлен запрос на повторное индексирование
  после production deploy.

Обновлено: 2026-07-30

- Публичный SEO-пакет без `/seo-dashboard`, middleware и OAuth-файлов
  зафиксирован коммитом `8641328` и отправлен в `origin/master`.
- Production автоматически не обновился: новые `/articles` и
  `/services/ai-sales-automation` пока отвечают `404`. Для deploy по-прежнему
  нужен рабочий SSH-доступ к `45.67.32.233`.

## Local

- Репозиторий клонирован в `D:\yu\Codex\complexmedia site`.
- Активна чистая ветка `master`, tracking `origin/master`.
- HEAD: `c676a64` — `Fix resend route and favicon`.
- Ponytail Codex-плагин уже установлен; режим `full` активен.
- Локальные незакоммиченные изменения:
  - Resend заменён на Nodemailer с прямым SSH/sendmail-транспортом;
  - все ссылки на `https://t.me/complexmedia_bot` и связанные CTA удалены;
  - Яндекс Метрика загружается только после явного согласия; добавлен баннер
    с вариантами «Отклонить» и «Разрешить»;
  - политика конфиденциальности обновлена с учётом Метрики и cookie;
  - на главную добавлены пять кейсов автоматизации и блок предварительного
    бизнес-аудита;
  - созданы страницы кейсов и полноэкранные статические интерфейсы для
    скриншотов: клиника, металлопрокат, логистика, B2B-оборудование и личный
    ИИ-помощник руководителя;
  - на странице ИИ-агентов добавлены возможности личного помощника руководителя;
  - кейсы уточнены: клиника работает 24/7 с параллельными диалогами, поиск
    регламента в металлопрокате — `~30 сек.`, в кейс помощника аккуратно добавлены
    AI Harness и Hermes, бизнес-анализ индивидуализирован;
  - добавлены уникальные title/description, canonical, Open Graph/Twitter,
    Organization/WebSite и BreadcrumbList; Sitemap содержит все публичные
    страницы и кейсы;
  - удалён конфликтующий `public/favicon.ico`; favicon App Router теперь отдаётся
    без ошибки 500.
- TypeScript, ESLint, `git diff --check`, HTML-метаданные, H1, внутренние ссылки,
  Sitemap и 13 публичных маршрутов проверены локально.
- Preview доступен на `http://127.0.0.1:3001`.

## Production

- Сайт работает: Nginx → PM2 `complexmedia` → `.next/standalone/server.js`, порт `3000`.
- VPS checkout: `/var/www/complexmedia`, ветка `master`, HEAD `c676a64`.
- 2026-07-30 все локально согласованные изменения задеплоены:
  - новая отправка формы через выделенный SSH/sendmail;
  - удаление ссылок на Telegram-бота;
  - consent для Яндекс Метрики и обновлённая политика;
  - пять кейсов, демо-интерфейсы и блоки бизнес-анализа;
  - SEO metadata, structured data, robots и Sitemap.
- PM2 `complexmedia` после deploy находится в статусе `online`.
- Production health-check: все публичные маршруты, Sitemap и favicon возвращают
  `200`; demo возвращает `noindex, nofollow`.
- Реальная техническая заявка через `https://complexmedia.ru/api/send-email`
  вернула `200`.
- Почтовый ключ установлен в
  `/home/ubuntu/.ssh/complexmedia_forn_mail_vps_ed25519` с mode `600`;
  SSH-подключение к mail VPS проверено.
- Резервная копия до переключения:
  `/home/ubuntu/complexmedia-backup-20260730-095742.tar.gz`.
- На VPS установлен Node `20.19.6`; фактически в `node_modules` Next.js `16.0.7`, тогда как `package.json` фиксирует `15.3.1`.
- Production checkout не чистый:
  - изменены `next.config.ts`, `tsconfig.json`;
  - не отслеживаются `ecosystem.config.js` и три файла в `public/`.
- Эти изменения не копировались, не коммитились и не перезаписывались.
- Production `public/favicon.ico` сохранён как отдельный Nginx-ассет: правило
  Nginx обслуживает `.ico` напрямую, тогда как локально используется
  `src/app/favicon.ico`.

## Архитектура

- `src/app` — страницы, metadata, sitemap и API `POST /api/send-email`.
- `src/components` — Header/Footer, мобильное меню, форма, анимации и секции главной.
- `src/emails` — React Email-шаблон заявки.
- `public` — логотипы, favicon, OG-изображения и production-only материалы.
- Контактная форма валидируется Zod и через системный `ssh` передаёт письмо штатному `sendmail` на mail VPS.

## Риски

- Default-ветка GitHub `main` не соответствует production; работать нужно с `master`.
- Production содержит незакоммиченные файлы, поэтому обычный `git pull`/deploy без сверки опасен.
- В production `ecosystem.config.js` хранится API-ключ открытым текстом; ключ нужно ротировать и перенести в защищённое окружение.
- Версия Next.js в production `node_modules` не совпадает с manifest/lockfile.
- Выделенный пользователь `complexmedia_forn` и SSH-ключ работают; sudo отсутствует.
- Техническое письмо через `/usr/sbin/sendmail` принято без остатка в очереди.
- Локальный `POST /api/send-email` после исправления отвечает `200`; письмо уходит через тот же маршрут.
- Выделенный mail-ключ скопирован только на production VPS сайта и защищён
  правами `600`.

## SEO и индексация

- 2026-07-30 собрана частотность Яндекс Wordstat по ИИ-услугам за период
  29.06.2026–28.07.2026; кластеры и карта страниц сохранены в
  `SEO_SEMANTIC_MAP.md`.
- Главная и страницы услуг с обновлённой семантикой задеплоены в production:
  «внедрение ИИ в бизнес», «ИИ-чат-боты для бизнеса»,
  «разработка ИИ-агентов для бизнеса» и «корпоративная база знаний».
- CTA конкретизированы по услуге: заказать ИИ-чат-бота, ИИ-агента или
  корпоративную базу знаний; остальные коммерческие страницы сохраняют
  собственный CTA.
- Нулевые запросы не вынесены в title/H1: «заказать корпоративную базу
  знаний» используется как CTA, а не как основная семантика.
- Сайт добавлен и подтверждён в Яндекс Вебмастере и Google Search Console;
  `https://complexmedia.ru/sitemap.xml` отправлен в обе системы.
- В Яндекс Вебмастере на переобход поставлены главная и четыре страницы услуг.
- Файл `public/yandex_580a296a69f9c90a.html` сохранять в production: он
  подтверждает права на сайт.
- В Яндекс Метрике создана цель «Успешная отправка формы» с идентификатором
  `contact_form_success`; автоцели форм и переходов в мессенджеры уже включены.
- Локально добавлена отдельная содержательная страница
  `/services/ai-sales-automation` под кластер «автоматизация отдела продаж с
  ИИ»; она добавлена в меню услуг, главную, форму и sitemap.
- В desktop-шапке локально добавлено нативное выпадающее меню всех услуг; в
  мобильном меню добавлены прямые ссылки, включая «ИИ для продаж».
- Локально добавлена `/services/executive-ai-assistant` под среднечастотные
  запросы «ИИ-ассистент руководителя» и «ИИ-помощник руководителя»; страница
  связана с главной, ИИ-агентами, кейсом, меню, формой и sitemap.
- Локально добавлена `/services/ai-consulting` под запрос «ИИ-консалтинг»;
  страница описывает карту процессов, приоритеты, готовность данных, экономику
  пилота, риски и дорожную карту и связана с блоком бизнес-аудита на главной.
- Локально добавлено руководство
  `/articles/ai-implementation-business`: выбор первого процесса, этапы,
  факторы стоимости, KPI пилота, ошибки и FAQ. Добавлены Article, FAQPage и
  BreadcrumbList schema, ссылки с главной, ИИ-консалтинга и Footer.
- TypeScript, ESLint, `git diff --check` и production build Next.js 15.3.1
  проходят. Локальный preview обновлён на `http://127.0.0.1:3001`.
- Новые страницы продаж, помощника и ИИ-консалтинга, SEO-руководство, меню услуг
  и событие формы ещё не деплоились: сначала нужен просмотр пользователем и
  отдельное разрешение на production deploy.
- Локально добавлена статья `/articles/ai-for-sales` под кластер «ИИ для
  отдела продаж»: сценарии, интеграции, роли ИИ-бота/агента/базы знаний, KPI
  пилота и FAQ. Добавлены Article, FAQPage и BreadcrumbList schema,
  контекстная ссылка со страницы услуги, ссылка в Footer и запись в sitemap.
- Для `/articles/ai-for-sales` проходят TypeScript, ESLint, `git diff --check`,
  локальный `200`, schema/sitemap и desktop/mobile-проверка без переполнения.
  Production не менялся.
- Локально добавлена `/articles/corporate-knowledge-base`: подготовка
  документов, структура, права и версии, RAG/ИИ-поиск, KPI пилота и FAQ.
  Статья связана с услугой `/services/digital-asset`, кейсом производства,
  Footer и sitemap; добавлены Article, FAQPage и BreadcrumbList schema.
- TypeScript, ESLint, `git diff --check`, локальные `200`, schema/sitemap,
  desktop/mobile и консоль проходят. Production не менялся.
- Локально добавлена `/articles/ai-agent-vs-chatbot`: сравнение по ролям,
  самостоятельности и интеграциям, совместный сценарий, безопасный пилот и
  FAQ. Статья связана с услугами ИИ-ботов и ИИ-агентов, двумя кейсами, Footer
  и sitemap; добавлены Article, FAQPage и BreadcrumbList schema.
- TypeScript, ESLint, `git diff --check`, локальные `200`, перелинковка,
  schema/sitemap, desktop/mobile и консоль проходят. Production не менялся.
- Локально добавлен индекс `/articles` с четырьмя SEO-материалами, CTA и
  ItemList schema. Ссылка «Статьи» добавлена в Header, MobileMenu и Footer,
  маршрут — в sitemap.
- Раздел проверен на ширинах 1280, 900, 768 и 390 px; desktop/mobile-меню,
  четыре карточки, CTA, отсутствие переполнения и консоль проходят.
  Production не менялся.
- Финальный production build Next.js 15.3.1 успешно собрал 32 страницы.
- Все 21 индексируемый URL из sitemap отвечают `200`, содержат один H1 и один
  canonical.
- В Яндекс Вебмастер добавлены 30 целевых запросов для мониторинга позиций,
  показов, кликов и CTR. Сейчас данные по ним нулевые и ещё накапливаются.
- Google Search Console сообщает, что данные обрабатываются и предлагает
  повторить проверку примерно через день.
- Baseline Метрики за 1–30 июля: 170 визитов, 129 посетителей, 3 перехода из
  поисковых систем. Прямые ссылки и регламент сохранены в `SEO_MONITORING.md`.
- Контентный план 4/4 завершён; новые статьи до появления фактических запросов
  с показами не создаются, чтобы не конкурировать со страницами услуг.
- Локально добавлен `/seo-dashboard`: baseline Метрики, каналы трафика, 30
  отслеживаемых запросов, таблица динамики и ссылки на официальные отчёты.
- Дашборд закрыт HTTP Basic Auth через `SEO_DASHBOARD_USER` и
  `SEO_DASHBOARD_PASSWORD`, имеет `noindex, nofollow` и отсутствует в публичном
  меню и sitemap. Без переменных окружения маршрут отвечает `503`.
- Финальный production build после добавления дашборда и middleware успешно
  собрал 33 страницы. Проверено: без авторизации `401`, с авторизацией `200`,
  desktop/mobile без горизонтального переполнения.
- Production-деплой текущего SEO-пакета не выполнен: web VPS отклонил прежний
  пароль. После двух попыток дальнейшие подключения остановлены до получения
  актуального пароля или SSH-ключа.
- В дашборде период выбирается календарями. Добавлена таблица всех 30 запросов
  с позициями Google/Яндекса и изменениями за
  день/неделю; сейчас значения пусты, поскольку Google обрабатывает данные, а
  Яндекс ещё не передал позиции.
- Диагностика SSH без ввода пароля подтвердила: web VPS доступен и предлагает
  методы `publickey,password`. Парольный вход на сервере не отключён.
- Google Cloud: создан отдельный проект `complexmedia-seo-dashboard`, включён
  Search Console API, сервисному аккаунту выдан ограниченный доступ к ресурсу.
  Локальный вызов API успешен; данных по новому ресурсу пока нет.
- Яндекс OAuth-приложение создано с правами чтения Вебмастера и Метрики.
  Для завершения локального подключения нужен одноразовый безопасный обмен кода
  на `YANDEX_OAUTH_TOKEN`; токен и Client secret в репозиторий не добавлялись.
- Ядро ИИ-чат-ботов усилено коммерческими формулировками «заказать», «под ключ»
  и «стоимость»; неоднозначные широкие запросы исключены из KPI.
- 01.08.2026: публичный SEO-пакет уже находится в `origin/master` (`8641328`),
  но production пока работает со старой версией.
- Защищённый `/seo-dashboard` завершён: выбор периода, Метрика, источники,
  позиции и дневная/недельная динамика Google/Яндекс, реальные новые запросы.
  Google Search Console и Метрика отвечают; Яндекс Вебмастер требует новый токен
  с правом `webmaster:verify`, его сохранение ожидает отдельного подтверждения.
- Подготовлен GitHub Actions deploy с lock, fast-forward merge, production build,
  PM2 health-check и сохранением production-фавикона. Для запуска нужен рабочий
  SSH deploy-key: прежняя парольная авторизация VPS продолжает отклоняться.
- 05.08.2026: пользователь разрешил `webmaster:verify`; новый OAuth-токен
  выпущен и сохранён вне Git с ACL только для текущего пользователя.
- Все источники дашборда отвечают: Google Search Console, Яндекс Вебмастер и
  Метрика. За 20.07–05.08 Яндекс вернул 9 фактических запросов с позициями,
  Google — 2 брендовых запроса; целевые коммерческие запросы показов ещё не дали.
- Deploy-key на web VPS по-прежнему не установлен: read-only SSH-проверка
  возвращает `Permission denied`, новые production-маршруты остаются заблокированы.
- 06.08.2026: ручной production deploy завершён на `fed4049`. Главная, статьи,
  новые услуги и sitemap отвечают `200`; старые Telegram-ссылки отсутствуют.
- Production `/seo-dashboard` закрыт Basic Auth и отвечает `200`; Google Search
  Console, Яндекс Вебмастер и Метрика показывают `API подключён`. Production
  credentials находятся вне Git в `/home/ubuntu/.config/complexmedia`.
- Яндекс API: статус сайта `OK`, в поиске 8 URL, из них 4 старые страницы услуг;
  новые статьи и новые услуги пока не появились. Google Search Console за
  08.07–06.08 не вернул показов по `/articles` и новым `/services`.
- GitHub Actions workflow пока пропускает SSH deploy, потому что секрет
  `DEPLOY_SSH_KEY` ещё не добавлен; ручной deploy работает.
## Актуализация 06.08.2026

- `complex media` и `ооо "комплекс медиа"` исключены из KPI-дашборда; коммерческое ядро сохранено.
- Усилены коммерческие title/description и H1/CTA страниц ИИ-агента, автоматизации продаж с ИИ, корпоративной базы знаний и личного ИИ-помощника.
- Яндекс принял 14 URL в очередь переобхода; sitemap уже зарегистрирован, приоритетный переобход ожидает обработки.
- Google API вернул 403 на отправку sitemap: текущему сервисному аккаунту выдан read-only доступ.
## Проверка 08.08.2026

- Яндекс: 21 URL в индексе, очередь переобхода завершена.
- Google: за последние 30 дней 2 брендовых строки, коммерческих показов нет.
- В SEO-дашборд добавлены пресеты последнего дня и последних 3 дней.

## 2026-08-10 — production incident and recovery

- Причина недоступности: эксплуатация уязвимой версии Next.js 15.3.1 через React Server Components; после POST-запросов на приложение запускались сторонние процессы, из-за чего CPU и память VPS исчерпывались. Перезагрузка временно убирала процессы, но не устраняла уязвимость.
- Выполнено: удалены подтверждённые cron/profile persistence-записи, вредоносные файлы помещены в `/home/ubuntu/complexmedia-incident-20260810`, остановлены посторонние процессы, выполнены чистые `npm ci` и production build.
- Next.js и `eslint-config-next` обновлены до 15.5.21; опубликован commit `0b3c348`. HTTPS и локальная проверка возвращают `200`, PM2 online.
- Требуется после компрометации: ротация всех секретов, доступных пользователю `ubuntu`, и плановый rebuild VPS из чистого образа. Диск заполнен на 94% (около 635 MB свободно).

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
