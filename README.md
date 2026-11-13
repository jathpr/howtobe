# howtobe

Пачатковы каркас асабістага сайта на Astro з падтрымкай беларускай, рускай і англійскай моў.

## Запуск лакальна

Патрэбны Node.js версіі `22.23.4` або навейшай.

```sh
npm install
npm run dev
```

Astro запусціць лакальны сервер, звычайна на <http://localhost:4321>.

## Мовы і старонкі

- `astro.config.mjs` — спіс моў, мова па змаўчанні (`be`) і правіла, што ўсе моўныя старонкі маюць прэфікс у URL.
- `src/pages/index.astro` — стартавая старонка `/`: спрабуе вызначыць мову браўзера і перанакіраваць на адпаведную версію; калі мова не падтрымліваецца, выбірае беларускую.
- `src/pages/[lang]/index.astro` — галоўныя старонкі `/be/`, `/ru/` і `/en/`; тэкст бярэцца з Markdown.
- `src/pages/[lang]/[...slug].astro` — астатнія старонкі з Markdown-калекцыі, у тым ліку тэмы тэорыі.
- `src/pages/[lang]/cook-preview.astro` — параўнальны каляровы варыянт старонкі «Повар» для беларускай мовы.
- `src/components/AboutProfile.astro` — афармленне старонкі «Пра мяне», у тым ліку фота і малюнак унізе.
- `src/components/VideoPlayer.astro` — агульны натыўны відэапрайгравальнік для практык.
- `src/content.config.ts` — схема Markdown-старонак і іх праверка.
- `src/content/pages/{be,ru,en}/` — кантэнт асобна для кожнай мовы; шлях файла вызначае URL. Напрыклад, `be/theory/kindness.md` становіцца `/be/theory/kindness/`.
- `src/pages/[lang]/awareness.astro` — старонка відэа для кожнай мовы. Крыніца відэа задаецца праз `PUBLIC_VIDEO_BASE_URL`.
- `src/pages/[lang]/[...slug].astro` — дадае відэа дыхання да беларускай практыкі.
- `src/i18n/ui.ts` — пераклады кароткіх элементаў інтэрфейсу і спіс падтрымліваемых моў.
- `src/layouts/SiteLayout.astro` — агульная HTML-абалонка; выставіць правільны `lang` і метададзеныя старонкі.
- `src/pages/` і шлях Markdown-файлаў вызначаюць URL-адрасы сайта.
- `package.json` — назва праекта, залежнасці і каманды `dev`, `build`, `preview`.

Каб змяніць тэкст, адкрый адпаведны Markdown-файл у `src/content/pages/<мова>/`. Напрыклад, галоўная старонка — `src/content/pages/be/home.md`, а практыка — `src/content/pages/be/practice.md`. У пачатку файла ёсць метаданыя `title` і `description`; ніжэй ідзе тэкст Markdown. Старонка відэа таксама мае асобны файл тэксту `awareness.md`. Новыя тэксты зараз дадаюцца толькі ў `be/`; пераклады можна будзе дадаць пазней у `ru/` і `en/`. Новая старонка ў `theory/` аўтаматычна атрымае URL; дадай на яе спасылку ў `theory.md` і ў беларускі спіс навігацыі ў `src/layouts/SiteLayout.astro`.

Загатоўка новай старонкі, напрыклад `src/content/pages/be/theory/my-topic.md`:

```md
---
lang: be
title: Назва тэмы
description: Кароткае апісанне старонкі.
---

Тэкст старонкі ў Markdown.
```

Для будучага перакладу ствары такі ж файл у `ru/` і `en/` і змяні `lang`, назву, апісанне і тэкст. URL утвараецца з моўнай тэчкі і шляху файла: гэты прыклад будзе даступны як `/be/theory/my-topic/`. Няскончаныя аўтарскія нататкі можна часова пакідаць у HTML-каментарыях `<!-- ... -->`: яны застануцца ў Markdown, але не будуць паказвацца на сайце.

Галоўнае меню і яго назвы для кожнай мовы знаходзяцца ў `src/layouts/SiteLayout.astro` і `src/i18n/ui.ts`. Старонкі «Тэорыя» і «Практыка» ўтрымліваюць спісы спасылак у сваіх Markdown-файлах. Фота для старонкі «Пра мяне» захоўваюцца ў `public/images/` і паказваюцца кампанентам `src/components/AboutProfile.astro`; каляровы варыянт для параўнання — `/be/cook-preview/`. На старонцы ёсць `mailto:`-спасылка: яна адкрывае паштовую праграму наведвальніка і не адпраўляе паведамленне без яго пацвярджэння. URL старонкі пакуль застаецца `/cook/`, каб не ламаць існыя спасылкі.

У файле `.astro` блок паміж `---` — код, які выконваецца на этапе зборкі. HTML пасля блока становіцца старонкай. Тэг `<style>` у кампаненце дадае стылі толькі для гэтага кампанента; агульныя стылі HTML-абалонкі знаходзяцца ў `src/layouts/SiteLayout.astro`.

## Праверка зборкі

```sh
npm run build
npm run preview
```

Зборка стварае гатовыя статычныя файлы ў `dist/`.

## Публікацыя

Код сайта знаходзіцца ў гэтым рэпазіторыі. Адрас `https://jathpr.github.io/` абслугоўвае асобны рэпазіторый `jathpr.github.io`; яго workflow збірае апошні `main` гэтага праекта.

Пасля змен у `main` запусці workflow **Deploy personal site** у рэпазіторыі `jathpr.github.io` праз GitHub Actions → **Run workflow**. Абнаўленне публікуецца на галоўным адрасе карыстальніцкага сайта.

## Відэа і аўдыё

Для невялікай колькасці відэа без рэкламы можна выкарыстоўваць звычайны HTML `<video controls>` з файламі `.mp4` у Cloudflare R2: убудаваны браўзерны прайгравальнік не дадае рэкламу або старонніх спасылак. Бясплатная квота R2 уключае 10 GB-месяцаў сховішча, 1 млн запытаў Class A і 10 млн Class B за месяц; перадача даных у інтэрнэт бясплатная. Глядзі [актуальныя ўмовы і ліміты R2](https://developers.cloudflare.com/r2/pricing/). Для вытворчага сайта лепш мець уласны дамен, падлучаны да R2; `r2.dev` Cloudflare прызначае для распрацоўкі.

Не рэкамендуецца захоўваць відэа ў Git-рэпазіторыі: GitHub папярэджвае пра файлы ад 50 MiB, блакуе файлы звыш 100 MiB, а GitHub Pages мае мяккі ліміт прапускной здольнасці 100 GB у месяц і ліміт памеру сайта 1 GB. Актуальныя [ліміты GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) і [ліміты вялікіх файлаў GitHub](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github). Выдаленне медыя з Git пазней не памяншае гісторыю рэпазіторыя.

Калі відэа ляжаць у R2, у кодзе застаюцца толькі спасылкі і перакладзеныя назвы. Для шырокай падтрымкі браўзераў варта экспартаваць MP4 з H.264-відэа і AAC-гукам. Калі ў відэа будуць субтытры, можна далучаць асобныя WebVTT-дарожкі для кожнай мовы; відэафайл тады захоўваецца адзін раз. Для аўдыё пазней можна выкарыстаць аналагічны `<audio controls>` і тыя ж медыя-файлы.

### Падключэнне `demo_be.mp4`

Відэа захоўваюцца ў прыватным bucket `howtobe-media`: старое — `awareness/demo_be.mp4`, беларуская практыка прысутнасці — `awareness/awareness.mp4`. Ні bucket, ні яго аб'екты не павінны мець публічны URL. Доступ да гэтых двух файлаў дае асобны Cloudflare Worker з R2 binding; сайт выкарыстоўвае URL Worker-а праз `PUBLIC_VIDEO_BASE_URL` у лакальным `.env.local` або праз GitHub Actions variable `VIDEO_WORKER_BASE_URL` у рэпазіторыі `jathpr.github.io`.

Для лакальнага запуску ствары файл `.env.local` у корані праекта:

```env
PUBLIC_VIDEO_BASE_URL=https://howtobe-video.jathpr.workers.dev
```

Пасля змены `.env.local` перазапусці `npm run dev`. Файл выключаны з Git; перадаецца толькі публічная базавая URL Worker-а.

Worker знаходзіцца ў `cloudflare/video-worker/`; яго можна разгарнуць камандай `npx wrangler deploy --config cloudflare/video-worker/wrangler.jsonc`. Worker дазваляе чытаць толькі зададзенае відэа і падтрымлівае `Range`-запыты, патрэбныя для перамоткі. Пакінь Worker на Workers Free: 100 000 запытаў за дзень, пасля чаго Cloudflare вяртае блакіроўку да наступнага дня. Прыватны bucket не дазваляе абыйсці гэта абмежаванне прамым URL.

#### Як дадаць відэа самастойна

1. Адкрый Cloudflare Dashboard → **R2** → bucket `howtobe-media`. Пакінь bucket прыватным і не ўключай `r2.dev` public access.
2. Загрузі файл у адпаведны шлях, напрыклад `awareness/new-video.mp4`. У Dashboard гэта можна зрабіць кнопкай загрузкі; шлях задаецца імем аб'екта.
3. Дадай дакладны ключ аб'екта ў спіс `VIDEO_KEYS` у `cloudflare/video-worker/src/index.js`.
4. Разгарні Worker з кораня рэпазіторыя:

   ```sh
   npx wrangler deploy --config cloudflare/video-worker/wrangler.jsonc
   ```

5. Абнаві `videoKey` для патрэбнай мовы ў `src/pages/[lang]/awareness.astro`, затым правер лакальна і зрабі зборку сайта.

Для загрузкі з тэрмінала можна выкарыстаць Wrangler (замяні шлях да файла і ключ):

```sh
npx wrangler r2 object put howtobe-media/awareness/new-video.mp4 \
  --file "/absolute/path/to/video.mp4" \
  --content-type video/mp4 \
  --remote
```

`--remote` важны: без яго Wrangler можа запісаць файл толькі ў лакальнае сховішча для распрацоўкі. Вялікі файл можа загружацца доўга; калі Cloudflare адказвае `429 Too Many Requests`, пачакай перад паўторнай спробай або загрузі яго праз Dashboard. Пасля загрузкі правер, што Worker аддае `200` для `HEAD` і `206` для запыту з `Range`.

Для відэа выкарыстоўваюцца URL Worker-а `awareness/awareness.mp4` (прысутнасць), `awareness/breath.mp4` (дыханне) і `awareness/demo_be.mp4` (дэманстрацыя для іншых моў). Пакуль Cloudflare не дазваляе стварыць правільна названы аб'ект (`429 Too Many Requests` у Wrangler і `403` у Dashboard), Worker перанакіроўвае першы URL на наяўны аб'ект `awareness/awarness.mp4`. Пасля паспяховага стварэння правільнай копіі ў R2 змяні гэтае супастаўленне ў `cloudflare/video-worker/src/index.js` на `awareness/awareness.mp4` і толькі тады выдалі стары аб'ект.

R2 — не hard cap па кошце: падпіска каштуе $0 у межах квоты, але Cloudflare спаганяе плату за выкарыстанне звыш яе. Захоўвай сумарна менш за 10 GB у Standard storage. Бясплатныя 10 GB-месяцаў — гэта сярэдні аб'ём захоўвання за месяц; цяперашні файл займае каля 0,035 GB. Перадача з R2 не мае платы за bandwidth. Не пераключай Worker на платны план, калі патрэбная блакіроўка пасля бясплатнага ліміту.

Запусці `npm run test:video-worker`, каб праверыць абмежаванне маршруту, `Range`-адказы, `HEAD` і забароненыя метады.
