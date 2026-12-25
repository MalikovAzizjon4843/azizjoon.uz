// Single source of truth for every project on the site: the home carousel,
// /projects and /projects/:slug read from here, and scripts/generate-sitemap.mjs
// builds the sitemap from it. Keep this file free of Vite-only imports.
//
// Schema (missing fields are filled with empty values by normalize() below):
// {
//   slug: 'rais',                     // URL: /projects/rais — lowercase, a-z0-9-
//   order: 3,                         // position in the catalog (lower first)
//   featured: true,                   // shown in the home page carousel
//   category: 'government' | 'client' | 'company' | 'personal' | 'lab',
//                                     // 'lab' = experiments, kept out of "personal"
//   status: 'live' | 'internal' | 'done' | 'in-progress' | 'prototype' | 'stopped',
//                                     // 'stopped' = discontinued: grey label, last in
//                                     // its category, never featured, year without "now"
//   year: '2023' | '2022 — 2023' | '2023 — now',   // "now" is translated
//   links: { live: string|null, github: string|null },  // never admin panels
//   stack: ['Vue 3', 'Spring Boot'],
//   cover: '/projects/<slug>/cover.webp' | null,
//   screenshots: [{ src: '/projects/<slug>/01.webp', caption: { uz, ru, en } }],
//   sampleData: true,                 // optional: CRM/admin screenshots show sample
//                                     // data — adds a note under the gallery
//   related: ['mobifone', 'aksesspro'],  // optional: "Related projects" on the page;
//                                     // left out → up to 3 from the same category
//   brief: true,                      // optional: a short project — smaller card
//                                     // and a compact page
//   content: {
//     uz: { title, tagline, role, summary, problem, solution, result, highlights: [] },
//     ru: { ... },
//     en: { ... }
//   }
// }
//
// Only `title` is required. `summary` is one optional paragraph under the page
// header (the main text of a brief project). A page without a cover gets a
// compact glass header instead; without screenshots it has no gallery.
//
// Never put server IPs, database names, usernames, tokens, client contacts or
// internal domains here — everything in this file is public.

import { SITE_URL } from '../config/site.js'

export const CATEGORIES = ['government', 'client', 'company', 'personal', 'lab']
export const STATUSES = ['live', 'internal', 'done', 'in-progress', 'prototype', 'stopped']
export const LOCALES = ['uz', 'ru', 'en']

// Home page carousel order.
export const FEATURED_ORDER = [
  'fairtech', 'xt-xarid', 'mobifone', 'adizone', 'tashkent-galaxy', 'mana-pochta', 'rtam', 'vue3-migration'
]

// Screenshot size used for width/height attributes (16:10).
export const SHOT_SIZE = { width: 1600, height: 1000 }

const raw = [
  // ─── Government systems ───────────────────────────────────────────────
  {
    slug: 'fairtech',
    order: 1,
    featured: true,
    category: 'government',
    status: 'internal',
    year: '2023 — now',
    links: { live: null },
    cover: '/projects/fairtech/cover.webp',
    screenshots: [
      {
        src: '/projects/fairtech/01.webp',
        caption: {
          uz: 'Tizimga kirish: login, E-IMZO va OneID',
          ru: 'Вход в систему: логин, E-IMZO и OneID',
          en: 'Sign-in: login, E-IMZO and OneID'
        }
      }
    ],
    stack: ['Java', 'Spring Boot', 'JPA / Hibernate', 'MapStruct', 'PostgreSQL', 'Vue.js', 'Vuetify'],
    content: {
      uz: {
        title: 'Fairtech — komplayans platformasi',
        tagline: "Qo'mitaning tekshiruv va ko'rsatmalar ijrosini boshqarish tizimi",
        role: 'Full-stack — backend modullar va frontend',
        problem: "Qo'mita xodimlari va tekshiriladigan yuridik shaxslar o'rtasidagi ko'rsatmalar, ularning ijrosi va tasdiqlanishi qog'oz va tarqoq vositalarda yuritilardi.",
        solution: "Ikki portal: fairtech.uz — xodimlar uchun ishlarni yuritish va tasdiqlash; cabinet.fairtech.uz — yuridik shaxslar ijro natijasini yuboradigan kabinet. Ko'rsatma ijrosi, Insofsiz raqobat va Kartel modullari umumiy andoza asosida.",
        result: 'Ish jarayoni markaziy apparat va 14 hududiy boshqarmada yagona tizimda yuritiladi.',
        highlights: [
          "Bir nechta sub'ekt va lot bilan ish ochish oqimi",
          'Ijro natijasini tasdiqlash / rad etish jarayoni',
          "STIR/JShShIR bo'yicha bajarilmagan ko'rsatmalarni tekshirish ochiq API'si",
          'MapStruct bilan DTO xaritalash, sahifalangan qidiruvlar'
        ]
      },
      ru: {
        title: 'Fairtech — платформа комплаенса',
        tagline: 'Система управления проверками и исполнением предписаний комитета',
        role: 'Full-stack — backend-модули и фронтенд',
        problem: 'Предписания между сотрудниками комитета и проверяемыми юрлицами, их исполнение и подтверждение велись на бумаге и в разрозненных инструментах.',
        solution: 'Два портала: fairtech.uz — для сотрудников, ведение дел и согласование; cabinet.fairtech.uz — кабинет, через который юрлица отправляют результат исполнения. Модули «Исполнение предписаний», «Недобросовестная конкуренция» и «Картели» построены на общем шаблоне.',
        result: 'Рабочий процесс центрального аппарата и 14 региональных управлений ведётся в единой системе.',
        highlights: [
          'Открытие дела с несколькими субъектами и лотами',
          'Согласование или отклонение результата исполнения',
          'Открытый API проверки неисполненных предписаний по ИНН/ПИНФЛ',
          'Маппинг DTO через MapStruct, постраничный поиск'
        ]
      },
      en: {
        title: 'Fairtech — compliance platform',
        tagline: "The committee's system for managing inspections and order enforcement",
        role: 'Full-stack — backend modules and frontend',
        problem: 'Orders issued to inspected companies, their execution and approval were tracked on paper and in scattered tools.',
        solution: 'Two portals: fairtech.uz, where staff run and approve cases, and cabinet.fairtech.uz, where companies submit execution results. The Order enforcement, Unfair competition and Cartel modules share one template.',
        result: 'The central office and 14 regional branches run the workflow in one system.',
        highlights: [
          'Opening a case with several entities and lots',
          'Approve / reject flow for execution results',
          'Public API that checks unfulfilled orders by TIN/PINFL',
          'DTO mapping with MapStruct, paginated search'
        ]
      }
    }
  },
  {
    slug: 'xt-xarid',
    order: 2,
    featured: true,
    category: 'government',
    status: 'internal',
    year: '2024 — now',
    cover: '/projects/xt-xarid/cover.webp',
    sampleData: true,
    screenshots: [
      {
        src: '/projects/xt-xarid/01.webp',
        caption: {
          uz: 'AI tahlil: qonunbuzilish alomati aniqlanganda ogohlantirish',
          ru: 'AI-анализ: предупреждение при выявлении признака нарушения',
          en: 'AI analysis: alert when a violation indicator is detected'
        }
      }
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Apache POI', 'Vue 2', 'Element UI'],
    content: {
      uz: {
        title: 'XT_XARID — tender monitoringi',
        tagline: 'xt-xarid.uz davlat xaridlarini tekshirish va integratsiya tizimi',
        role: 'Full-stack',
        problem: "Davlat xaridlari ma'lumotlari qo'lda yig'ilar, tekshiruv va intizomiy choralar bir joyda kuzatilmasdi.",
        solution: "xt-xarid.uz bilan rejali integratsiya va qo'lda kiritish oqimi; lot bo'yicha tekshiruv, intizomiy choralar va fayllar; manba (rejali yoki qo'lda) bo'yicha ajratish.",
        result: 'Lotlar takror kiritilmaydi, tekshiruv natijalari bitta reestrda.',
        highlights: [
          'Lot raqamini oldindan tekshirish (takror saqlashning oldini olish)',
          "Qo'lda kiritish alohida integratsiya jadvallariga saqlanadi va lot takrorlanishidan himoyalangan",
          "Ichma-ich ma'lumotlar grafini bitta so'rovda saqlash",
          "Apache POI bilan 9 bo'limli Excel eksport",
          'REST/NDJSON integratsiya',
          "Ta'sir chora moduli: ma'muriy protokol, ish qo'zg'atish, bir nechta huquqbuzar va jabrlanuvchi, holat bo'yicha filtrlash",
          "AI tahlil moduli: lotlarni qonunbuzilish shartlari bo'yicha avtomatik tekshiradi (sinov bosqichida)"
        ]
      },
      ru: {
        title: 'XT_XARID — мониторинг тендеров',
        tagline: 'Система проверки госзакупок xt-xarid.uz и интеграции',
        role: 'Full-stack',
        problem: 'Данные госзакупок собирались вручную, проверки и дисциплинарные меры не отслеживались в одном месте.',
        solution: 'Плановая интеграция с xt-xarid.uz и ручной ввод; проверки по лотам, дисциплинарные меры и файлы; разделение по источнику (плановый или ручной).',
        result: 'Лоты не дублируются, результаты проверок — в одном реестре.',
        highlights: [
          'Предварительная проверка номера лота (защита от повторного сохранения)',
          'Ручной ввод сохраняется в отдельные интеграционные таблицы с защитой от дублирования лотов',
          'Сохранение вложенного графа данных одним запросом',
          'Экспорт в Excel из 9 разделов на Apache POI',
          'Интеграция REST/NDJSON',
          'Модуль мер воздействия: административный протокол, возбуждение дела, несколько нарушителей и потерпевших, фильтрация по статусу',
          'Модуль AI-анализа: автоматическая проверка лотов по условиям нарушений (на этапе тестирования)'
        ]
      },
      en: {
        title: 'XT_XARID — tender monitoring',
        tagline: 'Inspection and integration system for xt-xarid.uz public procurement',
        role: 'Full-stack',
        problem: 'Procurement data was gathered by hand, and inspections and disciplinary measures were not tracked in one place.',
        solution: 'Scheduled integration with xt-xarid.uz plus a manual entry flow; lot-level inspections, disciplinary measures and files; records separated by source (scheduled or manual).',
        result: 'Lots are never entered twice, and inspection results live in one registry.',
        highlights: [
          'Lot number pre-check to prevent duplicate saves',
          'Manual entry is saved to dedicated integration tables with duplicate-lot protection',
          'Saving a nested data graph in a single request',
          '9-section Excel export with Apache POI',
          'REST/NDJSON integration',
          'Enforcement measures module: administrative reports, opening cases, multiple offenders and victims, filtering by status',
          'AI analysis module: automatically checks lots against violation conditions (in testing)'
        ]
      }
    }
  },
  {
    slug: 'rais',
    order: 3,
    category: 'government',
    status: 'internal',
    year: '2023',
    stack: ['Vue 3', 'Spring Boot', 'PostgreSQL'],
    content: {
      uz: {
        title: 'RAIS — Raqobat agentligi axborot tizimi',
        tagline: 'Statistika, murojaatlar va monitoring',
        role: 'Full-stack',
        highlights: [
          'Statistika moduli',
          "15 viloyat bo'yicha murojaatlar statistikasi API'si",
          'Rahbariyat uchun monitoring dashboardlari',
          "Interaktiv O'zbekiston xaritasi: viloyatlar murojaatlar soniga qarab rang oladi"
        ]
      },
      ru: {
        title: 'RAIS — информационная система агентства по конкуренции',
        tagline: 'Статистика, обращения и мониторинг',
        role: 'Full-stack',
        highlights: [
          'Модуль статистики',
          'API статистики обращений по 15 регионам',
          'Дашборды мониторинга для руководства',
          'Интерактивная карта Узбекистана: цвет региона зависит от числа обращений'
        ]
      },
      en: {
        title: 'RAIS — Competition Agency Information System',
        tagline: 'Statistics, appeals and monitoring',
        role: 'Full-stack',
        highlights: [
          'Statistics module',
          'Appeals statistics API across 15 regions',
          'Monitoring dashboards for management',
          'Interactive map of Uzbekistan: regions are colored by the number of appeals'
        ]
      }
    }
  },
  {
    slug: 'rtam',
    order: 4,
    featured: true,
    category: 'government',
    status: 'live',
    year: '2025 — 2026',
    links: { live: 'https://rtam.uz' },
    cover: '/projects/rtam/cover.webp',
    sampleData: true,
    screenshots: [
      {
        src: '/projects/rtam/01.webp',
        caption: {
          uz: "Xizmat yo'nalishlari",
          ru: 'Направления услуг',
          en: 'Service areas'
        }
      },
      {
        src: '/projects/rtam/02.webp',
        caption: {
          uz: 'Sayt telefonda',
          ru: 'Сайт на телефоне',
          en: 'The site on mobile'
        }
      },
      {
        src: '/projects/rtam/03.webp',
        caption: {
          uz: 'Admin panel: tashriflar statistikasi',
          ru: 'Админ-панель: статистика посещений',
          en: 'Admin panel: visit statistics'
        }
      },
      {
        src: '/projects/rtam/04.webp',
        caption: {
          uz: 'Admin panel: yangiliklar',
          ru: 'Админ-панель: новости',
          en: 'Admin panel: news'
        }
      }
    ],
    stack: ['Nuxt 4', 'Vue', 'Spring Boot 3.5', 'Java 17', 'PostgreSQL', 'JWT', 'Flyway', 'Nginx'],
    content: {
      uz: {
        title: 'rtam.uz — Markazning rasmiy sayti',
        tagline: "To'rt tilli ommaviy sayt va admin panel",
        role: 'Loyiha egasi — dizayn, frontend, backend va deploy',
        problem: 'Eski sayt eskirgan, tezligi va mobil ko\'rinishi zamon talabiga javob bermasdi.',
        solution: 'Nuxt 4 SSR asosida noldan yangi ommaviy sayt, Spring Boot backend va admin panel.',
        highlights: [
          "4 til: o'zbek (lotin va kirill), rus, ingliz",
          "Maxsus imkoniyatlar paneli: shrift o'lchami, kontrast, negativ rejim",
          "Tashrif statistikasi: IP manzillar SHA-256 bilan xeshlanadi (shaxsiy ma'lumot himoyasi)",
          "Jonli valyuta kursi (CBU) va ob-havo vidjetlari",
          "Foto va video galereya, hisobotlar bo'limi",
          'Server tomonda render, 230 dan ortiq sahifa oldindan tayyorlanadi'
        ]
      },
      ru: {
        title: 'rtam.uz — официальный сайт центра',
        tagline: 'Публичный сайт на четырёх языках и админ-панель',
        role: 'Владелец проекта — дизайн, фронтенд, бэкенд и деплой',
        problem: 'Старый сайт устарел: скорость и мобильная версия не отвечали современным требованиям.',
        solution: 'Новый публичный сайт с нуля на Nuxt 4 SSR, бэкенд на Spring Boot и админ-панель.',
        highlights: [
          '4 языка: узбекский (латиница и кириллица), русский, английский',
          'Панель специальных возможностей: размер шрифта, контраст, негативный режим',
          'Статистика посещений: IP-адреса хешируются SHA-256 (защита персональных данных)',
          'Виджеты живого курса валют (ЦБ) и погоды',
          'Фото- и видеогалерея, раздел отчётов',
          'Рендеринг на сервере, более 230 страниц генерируются заранее'
        ]
      },
      en: {
        title: "rtam.uz — the center's official website",
        tagline: 'A four-language public site and admin panel',
        role: 'Project owner — design, frontend, backend and deployment',
        problem: 'The old site was outdated; its speed and mobile experience fell short of current standards.',
        solution: 'A new public site built from scratch on Nuxt 4 SSR, with a Spring Boot backend and an admin panel.',
        highlights: [
          '4 languages: Uzbek (Latin and Cyrillic), Russian, English',
          'Accessibility panel: font size, contrast, inverted mode',
          'Visit analytics with SHA-256-hashed IP addresses (personal data protection)',
          'Live exchange rate (CBU) and weather widgets',
          'Photo and video gallery, reports section',
          'Server-side rendering with 230+ pages prerendered'
        ]
      }
    }
  },
  {
    slug: 'quiz-fairtech',
    order: 5,
    category: 'government',
    status: 'live',
    year: '2024',
    links: { live: 'https://quiz.fairtech.uz' },
    cover: '/projects/quiz-fairtech/cover.webp',
    stack: ['Vue 3', 'Spring Boot', 'PostgreSQL'],
    content: {
      uz: {
        title: 'quiz.fairtech.uz',
        tagline: 'Davlat inspektorlari uchun onlayn baholash',
        highlights: [
          "Respublika bo'ylab inspektorlar bilimini test qilish",
          "Bosqichma-bosqich (wizard) test oqimi, karta ko'rinishidagi javoblar",
          "Qorong'u/yorug' rejim"
        ]
      },
      ru: {
        title: 'quiz.fairtech.uz',
        tagline: 'Онлайн-оценка государственных инспекторов',
        highlights: [
          'Тестирование знаний инспекторов по всей республике',
          'Пошаговый (wizard) сценарий теста, ответы в виде карточек',
          'Тёмная и светлая темы'
        ]
      },
      en: {
        title: 'quiz.fairtech.uz',
        tagline: 'Online assessment for government inspectors',
        highlights: [
          'Nationwide knowledge testing for inspectors',
          'Step-by-step (wizard) test flow with card-style answers',
          'Dark and light modes'
        ]
      }
    }
  },
  {
    slug: 'my-fairtech',
    order: 6,
    category: 'government',
    status: 'live',
    year: '2024',
    links: { live: 'https://my.fairtech.uz' },
    stack: ['Vue.js', 'SCSS'],
    cover: '/projects/my-fairtech/cover.webp',
    related: ['fairtech', 'pharm-info'],
    screenshots: [
      {
        src: '/projects/my-fairtech/01.webp',
        caption: {
          uz: "Iste'molchi murojaatlari va interaktiv xizmatlar",
          ru: 'Обращения потребителей и интерактивные услуги',
          en: 'Consumer appeals and interactive services'
        }
      }
    ],
    content: {
      uz: {
        title: 'my.fairtech.uz — interaktiv xizmatlar portali',
        tagline: "Qo'mitaning fuqarolar va tadbirkorlar uchun ochiq onlayn xizmatlari",
        role: 'Full-stack dasturchi — jamoa tarkibida frontend va backend modullar',
        problem: "Fairtech — faqat xodimlar uchun ichki tizim. Fuqaro va tadbirkorlar murojaat yuborishi va xizmatlardan foydalanishi uchun tashqi, ochiq qism kerak edi.",
        solution: "my.fairtech.uz — Fairtech'ning tashqi foydalanuvchilarga ochiq qismi: murojaat shu yerda yuboriladi, ichki tizimda ko'rib chiqiladi, natijasi shu yerda kuzatiladi.",
        highlights: [
          "Sohalar bo'yicha iste'molchi murojaatlari: kommunal, qurilish, savdo, bank va boshqalar",
          "Interaktiv xizmatlar: Pharm Info, Fair Price, ko'rsatma ijrosi, onlayn kuzatuv, xizmatni baholash",
          "Har bir xizmat bo'yicha ochiq statistika"
        ]
      },
      ru: {
        title: 'my.fairtech.uz — портал интерактивных услуг',
        tagline: 'Открытые онлайн-услуги комитета для граждан и предпринимателей',
        role: 'Full-stack разработчик — модули фронтенда и бэкенда в составе команды',
        problem: 'Fairtech — внутренняя система только для сотрудников. Гражданам и предпринимателям нужна была внешняя, открытая часть для обращений и услуг.',
        solution: 'my.fairtech.uz — открытая для внешних пользователей часть Fairtech: обращение подаётся здесь, рассматривается во внутренней системе, результат отслеживается здесь же.',
        highlights: [
          'Обращения потребителей по сферам: ЖКХ, строительство, торговля, банки и другие',
          'Интерактивные услуги: Pharm Info, Fair Price, исполнение предписаний, онлайн-отслеживание, оценка услуги',
          'Открытая статистика по каждой услуге'
        ]
      },
      en: {
        title: 'my.fairtech.uz — interactive services portal',
        tagline: "The Committee's public online services for citizens and businesses",
        role: 'Full-stack developer — frontend and backend modules as part of the team',
        problem: 'Fairtech is an internal system for staff only. Citizens and businesses needed a public-facing part to submit appeals and use services.',
        solution: 'my.fairtech.uz is the public-facing part of Fairtech: appeals are submitted here, processed in the internal system, and tracked here.',
        highlights: [
          'Consumer appeals by sector: utilities, construction, retail, banking and more',
          'Interactive services: Pharm Info, Fair Price, order enforcement, online tracking, service rating',
          'Public statistics for each service'
        ]
      }
    }
  },
  {
    slug: 'dominant-registry',
    order: 7,
    category: 'government',
    status: 'internal',
    year: '2024',
    stack: ['Vue.js', 'Spring Boot', 'PostgreSQL'],
    content: {
      uz: {
        title: "Dominant sub'ektlar reestri",
        tagline: "Bozorda ustun mavqega ega sub'ektlar reestri",
        highlights: [
          "Rolga asoslangan ruxsatlar (ko'rish hamma uchun, o'zgartirish ruxsat bilan)",
          "Monopol mahsulotlar uchun dinamik ko'p qatorli maydonlar"
        ]
      },
      ru: {
        title: 'Реестр доминирующих субъектов',
        tagline: 'Реестр субъектов с доминирующим положением на рынке',
        highlights: [
          'Ролевые права (просмотр для всех, изменение — по разрешению)',
          'Динамические многострочные поля для монопольных товаров'
        ]
      },
      en: {
        title: 'Dominant Entities Registry',
        tagline: 'Registry of entities with a dominant market position',
        highlights: [
          'Role-based permissions (everyone can view, editing needs permission)',
          'Dynamic multi-row fields for monopoly products'
        ]
      }
    }
  },
  {
    slug: 'jurist',
    order: 8,
    category: 'government',
    status: 'internal',
    year: '2025',
    stack: ['Vue.js', 'Spring Boot'],
    content: {
      uz: {
        title: 'Jurist — sud ishlarini yuritish moduli',
        tagline: "Apellyatsiya (viloyat va oliy taftish) va ko'rsatma ijrosi jarayonlari",
        highlights: [
          'Kartalarga asoslangan yangi dizayn tizimi',
          "3 til: o'zbek (lotin, kirill), rus"
        ]
      },
      ru: {
        title: 'Юрист — модуль ведения судебных дел',
        tagline: 'Апелляция (областная инстанция и высшая ревизия) и исполнение предписаний',
        highlights: [
          'Новая дизайн-система на карточках',
          '3 языка: узбекский (латиница, кириллица), русский'
        ]
      },
      en: {
        title: 'Jurist — court case management module',
        tagline: 'Appeals (regional and supreme review) and order enforcement workflows',
        highlights: [
          'A new card-based design system',
          '3 languages: Uzbek (Latin, Cyrillic), Russian'
        ]
      }
    }
  },
  {
    slug: 'vue3-migration',
    order: 9,
    featured: true,
    category: 'government',
    status: 'done',
    year: '2025',
    stack: ['Vue 3', '@vue/compat', 'vue-i18n 9', 'Vue Router 4'],
    content: {
      uz: {
        title: 'Vue 2 → Vue 3 migratsiyasi',
        tagline: "Katta davlat tizimini to'xtatmasdan yangilash",
        role: 'Migratsiyaga rahbarlik',
        problem: "Vue 2 rasmiy qo'llab-quvvatlashdan chiqqan, tizim esa to'xtovsiz ishlashi shart edi.",
        solution: "@vue/compat orqali bosqichma-bosqich ko'chirish: avval moslik rejimi, keyin komponentlarni birma-bir Composition API'ga o'tkazish.",
        result: "100 dan ortiq komponent ko'chirildi, tizim bir kun ham to'xtamadi.",
        highlights: [
          "vue-i18n 9 va Vue Router 4 ga o'tish",
          'Moslik ogohlantirishlarini bosqichma-bosqich yopish'
        ]
      },
      ru: {
        title: 'Миграция Vue 2 → Vue 3',
        tagline: 'Обновление крупной госсистемы без остановки',
        role: 'Руководство миграцией',
        problem: 'Vue 2 снят с официальной поддержки, а система должна была работать без перерывов.',
        solution: 'Поэтапный перенос через @vue/compat: сначала режим совместимости, затем перевод компонентов по одному на Composition API.',
        result: 'Перенесено более 100 компонентов, система не останавливалась ни на день.',
        highlights: [
          'Переход на vue-i18n 9 и Vue Router 4',
          'Поэтапное закрытие предупреждений совместимости'
        ]
      },
      en: {
        title: 'Vue 2 → Vue 3 migration',
        tagline: 'Upgrading a large government system without downtime',
        role: 'Led the migration',
        problem: 'Vue 2 had reached end of life, yet the system had to keep running without interruption.',
        solution: 'A staged move through @vue/compat: compatibility mode first, then components ported one by one to the Composition API.',
        result: 'Over 100 components migrated without a single day of downtime.',
        highlights: [
          'Moved to vue-i18n 9 and Vue Router 4',
          'Cleared compatibility warnings step by step'
        ]
      }
    }
  },
  {
    slug: 'certificates',
    order: 10,
    category: 'government',
    status: 'internal',
    year: '2025',
    stack: ['Spring Boot', 'PostgreSQL', 'Vue 2', 'BootstrapVue'],
    content: {
      uz: {
        title: 'Sertifikatlar boshqaruv tizimi',
        tagline: "O'quv kurslari sertifikatlarini berish va tashqi tizimga eksport",
        highlights: [
          "Guruh bo'yicha sertifikat berish, QR va ommaviy tekshirish havolasi",
          'Raqamlash alohida ketma-ketlik jadvali va pessimistik qulf bilan',
          "Shaxs va o'qish yozuvlari ajratilgan (bir shaxs bir nechta guruhda)",
          'Tashqi tizimga eksport (MIB)'
        ]
      },
      ru: {
        title: 'Система управления сертификатами',
        tagline: 'Выдача сертификатов учебных курсов и экспорт во внешнюю систему',
        highlights: [
          'Выдача по группам, QR-код и публичная ссылка для проверки',
          'Нумерация через отдельную таблицу последовательностей и пессимистичную блокировку',
          'Записи о человеке и обучении разделены (один человек — в нескольких группах)',
          'Экспорт во внешнюю систему (MIB)'
        ]
      },
      en: {
        title: 'Certificate management system',
        tagline: 'Issuing course certificates and exporting them to an external system',
        highlights: [
          'Issuing by group, QR codes and a public verification link',
          'Numbering through a dedicated sequence table with pessimistic locking',
          'Person and enrolment records kept separate (one person, many groups)',
          'Export to an external system (MIB)'
        ]
      }
    }
  },
  {
    slug: 'pharm-info',
    order: 11,
    category: 'government',
    status: 'internal',
    year: '2024',
    stack: ['Vue.js', 'Spring Boot', 'PostgreSQL'],
    related: ['my-fairtech', 'fairtech'],
    content: {
      uz: {
        title: 'Pharm Info — dori narxlari nazorati',
        tagline: 'Dorixonalarda oshirib sotilgan dori narxlarini soliq cheki orqali aniqlash',
        problem: "Iste'molchi dorini qimmat narxda sotib olganini sezsa ham, buni isbotlash va pulini qaytarib olish qiyin edi.",
        solution: "Iste'molchi soliq chekidagi QR kodni skanerlaydi. Tizim chekni soliq tizimi orqali tekshiradi va qaysi dorida narx qanchaga oshirilganini aniqlaydi.",
        result: "Aniqlangan holat bo'yicha Raqobat qo'mitasi subyektga nisbatan ish qo'zg'atadi, iste'molchiga ortiqcha undirilgan pul qaytariladi.",
        highlights: [
          'QR kodli soliq chekini tekshirish',
          "Har bir dori bo'yicha oshirilgan narx va farq",
          "Fairtech ichidagi ish qo'zg'atish jarayoniga ulangan",
          "Iste'molchi murojaati my.fairtech.uz orqali qabul qilinadi, ko'rib chiqish ichki tizimda"
        ]
      },
      ru: {
        title: 'Pharm Info — контроль цен на лекарства',
        tagline: 'Выявление завышенных цен на лекарства в аптеках по фискальному чеку',
        problem: 'Даже заметив, что лекарство продали дороже, потребителю было сложно это доказать и вернуть деньги.',
        solution: 'Потребитель сканирует QR-код фискального чека. Система проверяет чек через налоговую систему и определяет, на какие лекарства и насколько завышена цена.',
        result: 'По выявленному случаю Комитет по конкуренции возбуждает дело в отношении субъекта, а потребителю возвращают излишне взысканные деньги.',
        highlights: [
          'Проверка фискального чека по QR-коду',
          'Завышенная цена и разница по каждому лекарству',
          'Связан с процессом возбуждения дел внутри Fairtech',
          'Обращение потребителя принимается через my.fairtech.uz, рассмотрение — во внутренней системе'
        ]
      },
      en: {
        title: 'Pharm Info — medicine price control',
        tagline: 'Detecting overpriced medicines in pharmacies from the fiscal receipt',
        problem: 'Even when a consumer noticed a medicine was overpriced, proving it and getting the money back was difficult.',
        solution: 'The consumer scans the QR code on the fiscal receipt. The system verifies the receipt through the tax system and identifies which medicines were overpriced and by how much.',
        result: 'For each detected case the Competition Committee opens proceedings against the business, and the overcharged amount is refunded to the consumer.',
        highlights: [
          'Fiscal receipt verification by QR code',
          'Overpriced amount and difference per medicine',
          'Connected to the case-opening workflow inside Fairtech',
          'Consumer reports come in through my.fairtech.uz; review happens in the internal system'
        ]
      }
    }
  },

  // ─── Texno Dargoh ────────────────────────────────────────────────────
  {
    slug: 'teda-crm',
    order: 20,
    brief: true,
    category: 'company',
    status: 'stopped',
    year: '2022 — 2023',
    links: { github: 'https://github.com/TEDA-LLC/ourSystem' },
    stack: ['Java', 'Spring', 'PostgreSQL'],
    content: {
      uz: {
        title: 'TEDA CRM',
        tagline: 'Mijozlar va buyurtmalar boshqaruvi',
        summary: "Texno Dargoh'ning ichki CRM tizimi: mijozlar va buyurtmalarni yuritish. Backend qismida Java va Spring bilan ishlaganman (2022–2023). Tizim hozir ishlatilmaydi."
      },
      ru: {
        title: 'TEDA CRM',
        tagline: 'Управление клиентами и заказами',
        summary: 'Внутренняя CRM-система Texno Dargoh: учёт клиентов и заказов. Работал над backend-частью на Java и Spring (2022–2023). Сейчас система не используется.'
      },
      en: {
        title: 'TEDA CRM',
        tagline: 'Customer and order management',
        summary: "Texno Dargoh's internal CRM for managing customers and orders. I worked on the backend in Java and Spring (2022–2023). The system is no longer in use."
      }
    }
  },
  {
    slug: 'teda-web',
    order: 21,
    brief: true,
    category: 'company',
    status: 'stopped',
    year: '2022 — 2023',
    stack: ['Java', 'Spring', 'Thymeleaf', 'Telegram Bot API'],
    content: {
      uz: {
        title: 'teda.uz va Telegram bot',
        tagline: 'Korporativ sayt va mijozlar bilan aloqa boti',
        summary: "Texno Dargoh'ning korporativ sayti va mijozlar bilan aloqa uchun Telegram bot (2022–2023). Men ishlagan versiya hozir ishlamaydi."
      },
      ru: {
        title: 'teda.uz и Telegram-бот',
        tagline: 'Корпоративный сайт и бот для связи с клиентами',
        summary: 'Корпоративный сайт Texno Dargoh и Telegram-бот для связи с клиентами (2022–2023). Версия, над которой я работал, сейчас не работает.'
      },
      en: {
        title: 'teda.uz and Telegram bot',
        tagline: 'Corporate website and a customer contact bot',
        summary: "Texno Dargoh's corporate website and a Telegram bot for customer contact (2022–2023). The version I worked on is no longer running."
      }
    }
  },
  {
    slug: 'ibrat',
    order: 22,
    brief: true,
    category: 'company',
    status: 'stopped',
    year: '2023',
    stack: ['Java', 'Spring', 'Telegram Bot API'],
    content: {
      uz: {
        title: 'Ibrat Club',
        tagline: 'Tadbirlarni tashkil qilish platformasi va Telegram bot',
        summary: "Texno Dargoh'da ishlagan davrimda (2022–2023) qurilgan tadbirlarni tashkil qilish platformasi va unga ulangan Telegram bot. Loyiha hozir ishlamaydi."
      },
      ru: {
        title: 'Ibrat Club',
        tagline: 'Платформа организации мероприятий и Telegram-бот',
        summary: 'Платформа для организации мероприятий и связанный с ней Telegram-бот, созданные во время работы в Texno Dargoh (2022–2023). Сейчас проект не работает.'
      },
      en: {
        title: 'Ibrat Club',
        tagline: 'Event organization platform and Telegram bot',
        summary: 'An event-organising platform with a connected Telegram bot, built during my time at Texno Dargoh (2022–2023). The project is no longer running.'
      }
    }
  },

  // ─── Client work ─────────────────────────────────────────────────────
  {
    slug: 'adizone',
    order: 30,
    featured: true,
    category: 'client',
    status: 'live',
    year: '2025 — now',
    links: { live: 'https://adizone.uz' },
    cover: '/projects/adizone/cover.webp',
    sampleData: true,
    screenshots: [
      {
        src: '/projects/adizone/01.webp',
        caption: {
          uz: "Afzalliklar va o'qish bosqichlari",
          ru: 'Преимущества и этапы обучения',
          en: 'Advantages and learning steps'
        }
      },
      {
        src: '/projects/adizone/02.webp',
        caption: {
          uz: 'Sayt telefonda',
          ru: 'Сайт на телефоне',
          en: 'The site on mobile'
        }
      },
      {
        src: '/projects/adizone/03.webp',
        caption: {
          uz: 'CRM: bosh sahifa — voronka va undiruv',
          ru: 'CRM: главная — воронка и сборы',
          en: 'CRM: dashboard — funnel and collections'
        }
      },
      {
        src: '/projects/adizone/04.webp',
        caption: {
          uz: 'CRM: lidlar kanbani',
          ru: 'CRM: канбан лидов',
          en: 'CRM: leads kanban'
        }
      },
      {
        src: '/projects/adizone/05.webp',
        caption: {
          uz: "CRM: o'quvchilar ro'yxati",
          ru: 'CRM: список учеников',
          en: 'CRM: student list'
        }
      }
    ],
    stack: ['Spring Boot 3.2', 'Spring Security', 'PostgreSQL', 'Vue 3', 'Next.js', 'Telegram Mini App'],
    content: {
      uz: {
        title: "Adizone — o'quv markazi uchun CRM",
        tagline: "Talabalar, to'lovlar, davomat, ish haqi va lidlar bitta tizimda",
        role: 'Yakka ishlab chiquvchi — arxitektura, backend, frontend, deploy',
        problem: "Markaz qimmat tashqi CRM'ga pul to'lar, to'lov va ish haqi hisob-kitobi qo'lda yuritilardi.",
        solution: 'Markazga moslashtirilgan CRM, landing sayt va talabalar uchun Telegram Mini App.',
        highlights: [
          "Oylik va har darslik to'lov modellari, hisob-kitob (accrual) asosidagi balans va qarzdorlar",
          "Dars kunlariga bog'langan davomat va uni ochish uchun ruxsat so'rovi",
          "Har bir xodim uchun sozlanadigan ish haqi qoidalari, o'qituvchilar KPI reytingi",
          'Lidlar kanban doskasi, Meta (Facebook/Instagram) Lead Ads integratsiyasi',
          "Shartnomalar PDF shablonlari, Excel'dan talabalarni import qilish",
          'Audit jurnali (AOP), 8 ta rol',
          'Talaba va ota-onalar uchun Telegram Mini App'
        ]
      },
      ru: {
        title: 'Adizone — CRM для учебного центра',
        tagline: 'Студенты, оплаты, посещаемость, зарплаты и лиды в одной системе',
        role: 'Единственный разработчик — архитектура, бэкенд, фронтенд, деплой',
        problem: 'Центр платил за дорогую внешнюю CRM, а расчёт оплат и зарплат вёлся вручную.',
        solution: 'CRM под процессы центра, лендинг и Telegram Mini App для студентов.',
        highlights: [
          'Помесячная и поурочная модели оплаты, баланс по начислениям (accrual) и должники',
          'Посещаемость, привязанная к дням занятий, и запрос разрешения на её открытие',
          'Настраиваемые правила зарплаты для каждого сотрудника, KPI-рейтинг преподавателей',
          'Канбан-доска лидов, интеграция с Meta (Facebook/Instagram) Lead Ads',
          'PDF-шаблоны договоров, импорт студентов из Excel',
          'Журнал аудита (AOP), 8 ролей',
          'Telegram Mini App для студентов и родителей'
        ]
      },
      en: {
        title: 'Adizone — CRM for a learning center',
        tagline: 'Students, payments, attendance, payroll and leads in one system',
        role: 'Sole developer — architecture, backend, frontend, deployment',
        problem: 'The center paid for an expensive third-party CRM, and payments and payroll were calculated by hand.',
        solution: "A CRM tailored to the center's processes, a landing site and a Telegram Mini App for students.",
        highlights: [
          'Monthly and per-lesson payment models, accrual-based balances and debtors',
          'Attendance tied to lesson days, with permission requests to reopen it',
          'Configurable payroll rules per employee and a teacher KPI ranking',
          'Leads kanban board with Meta (Facebook/Instagram) Lead Ads integration',
          'PDF contract templates and student import from Excel',
          'Audit log (AOP) and 8 roles',
          'Telegram Mini App for students and parents'
        ]
      }
    }
  },
  {
    slug: 'mana-pochta',
    order: 31,
    featured: true,
    category: 'client',
    status: 'live',
    year: '2026',
    links: { live: 'https://manapochta.uz' },
    cover: '/projects/mana-pochta/cover.webp',
    sampleData: true,
    screenshots: [
      {
        src: '/projects/mana-pochta/01.webp',
        caption: {
          uz: 'Skroll bilan boshqariladigan 3D yetkazish sahnasi',
          ru: '3D-сцена доставки, управляемая скроллом',
          en: 'Scroll-driven 3D delivery scene'
        }
      },
      {
        src: '/projects/mana-pochta/02.webp',
        caption: {
          uz: 'Narx kalkulyatori va punktlar xaritasi',
          ru: 'Калькулятор стоимости и карта пунктов',
          en: 'Price calculator and pickup-point map'
        }
      },
      {
        src: '/projects/mana-pochta/03.webp',
        caption: {
          uz: 'Admin panel: tarmoq xaritasi va filiallar',
          ru: 'Админ-панель: карта сети и филиалы',
          en: 'Admin panel: network map and branches'
        }
      },
      {
        src: '/projects/mana-pochta/04.webp',
        caption: {
          uz: 'Admin panel: tariflar matritsasi',
          ru: 'Админ-панель: матрица тарифов',
          en: 'Admin panel: tariff matrix'
        }
      },
      {
        src: '/projects/mana-pochta/05.webp',
        caption: {
          uz: 'Punkt ilovasi: bosh sahifa',
          ru: 'Приложение пункта: главная',
          en: 'Branch app: dashboard'
        }
      },
      {
        src: '/projects/mana-pochta/06.webp',
        caption: {
          uz: "Punkt ilovasi: jo'natma qabul qilish",
          ru: 'Приложение пункта: приём отправления',
          en: 'Branch app: accepting a shipment'
        }
      },
      {
        src: '/projects/mana-pochta/07.webp',
        caption: {
          uz: "Telegram bot: xodimni ulash va CRM'ga kirish kodi",
          ru: 'Telegram-бот: привязка сотрудника и код входа в CRM',
          en: 'Telegram bot: staff linking and CRM login code'
        }
      }
    ],
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'Vue 3', 'Nuxt', 'Telegram Bot', 'Docker'],
    content: {
      uz: {
        title: "MANA pochta — pochta va kuryerlik xizmati",
        tagline: "Qabul qilishdan yetkazishgacha jonli kuzatiladigan jo'natmalar",
        role: 'Yakka ishlab chiquvchi — dizayn, backend, frontend, bot, deploy',
        problem: "Jo'natmalar Google Sheets va oddiy bot orqali yuritilar, yo'lda kuzatib bo'lmasdi.",
        solution: "Xodimlar CRM'i (operator, kuryer, superadmin), ommaviy sayt, mijozlar uchun Telegram bot va Mini App — birinchi versiya taxminan 3 haftada.",
        highlights: [
          "Har jo'natmaga trek raqami va jonli status",
          'Shaharlararo reyslar: haydovchiga topshirish dalolatnomasi va tasdiqlash',
          'Smena, kassa jurnali va ikki imzoli kun yopilishi',
          'SMS va Telegram bildirishnomalari navbat (outbox) orqali',
          'OneID orqali shaxsni tasdiqlash (integratsiya tayyorlangan)',
          'Bosh sahifada skroll bilan boshqariladigan 3D yetkazish sahnasi',
          'Narx kalkulyatori: punktdan punktga yoki eshikkacha',
          'Uch qism: ochiq sayt, admin panel va punkt xodimlari ilovasi',
          "CRM'ga Telegram bot orqali bir martalik kod bilan kirish",
          "3 til, qorong'u/yorug' rejim"
        ]
      },
      ru: {
        title: 'MANA pochta — почтовая и курьерская служба',
        tagline: 'Отправления с живым отслеживанием от приёма до доставки',
        role: 'Единственный разработчик — дизайн, бэкенд, фронтенд, бот, деплой',
        problem: 'Отправления велись в Google Sheets и простом боте, отследить их в пути было невозможно.',
        solution: 'CRM для сотрудников (оператор, курьер, суперадмин), публичный сайт, Telegram-бот и Mini App для клиентов — первая версия примерно за 3 недели.',
        highlights: [
          'Трек-номер и живой статус для каждого отправления',
          'Междугородние рейсы: акт передачи водителю и подтверждение',
          'Смены, кассовый журнал и закрытие дня двумя подписями',
          'SMS- и Telegram-уведомления через очередь (outbox)',
          'Подтверждение личности через OneID (интеграция подготовлена)',
          '3D-сцена доставки на главной, управляемая скроллом',
          'Калькулятор стоимости: от пункта до пункта или до двери',
          'Три части: публичный сайт, админ-панель и приложение для сотрудников пунктов',
          'Вход в CRM по одноразовому коду из Telegram-бота',
          '3 языка, тёмная и светлая темы'
        ]
      },
      en: {
        title: 'MANA pochta — postal and courier service',
        tagline: 'Shipments tracked live from drop-off to delivery',
        role: 'Sole developer — design, backend, frontend, bot, deployment',
        problem: 'Shipments were tracked in Google Sheets and a basic bot, with no way to follow them in transit.',
        solution: 'A staff CRM (operator, courier, superadmin), a public site, and a Telegram bot and Mini App for customers — the first version in about three weeks.',
        highlights: [
          'A tracking number and live status for every shipment',
          'Intercity runs: handover act to the driver and confirmation',
          'Shifts, a cash journal and two-signature day closing',
          'SMS and Telegram notifications through an outbox queue',
          'Identity verification via OneID (integration prepared)',
          'A scroll-driven 3D delivery scene on the home page',
          'Price calculator: point-to-point or to the door',
          'Three parts: public site, admin panel and a branch-staff app',
          'CRM sign-in with a one-time code from the Telegram bot',
          '3 languages, dark and light modes'
        ]
      }
    }
  },
  {
    slug: 'mobifone',
    order: 32,
    featured: true,
    category: 'client',
    status: 'live',
    year: '2025 — 2026',
    links: { live: 'https://mobifone.uz' },
    stack: ['Vue 3', 'Tailwind CSS', 'Spring Boot 3.2', 'PostgreSQL', 'Nginx'],
    cover: '/projects/mobifone/cover.webp',
    sampleData: true,
    related: ['aksesspro', 'oxun-pro-plus'],
    screenshots: [
      {
        src: '/projects/mobifone/01.webp',
        caption: {
          uz: "mobifone.uz: do'kon saytining bosh sahifasi",
          ru: 'mobifone.uz: главная страница сайта магазина',
          en: "mobifone.uz: the store website's home page"
        }
      },
      {
        src: '/projects/mobifone/02.webp',
        caption: {
          uz: "Savdo ekrani: nom, kod yoki shtrix-kod bo'yicha qidiruv, savat va 5 xil to'lov turi",
          ru: 'Экран продаж: поиск по названию, коду или штрихкоду, корзина и 5 способов оплаты',
          en: 'Sales screen: search by name, code or barcode, a cart and 5 payment methods'
        }
      },
      {
        src: '/projects/mobifone/03.webp',
        caption: {
          uz: "Ombor: qoldiqlar, kam qolgan va tugagan mahsulotlar, harakatlar tarixi (tijorat ma'lumotlari yashirilgan)",
          ru: 'Склад: остатки, заканчивающиеся и закончившиеся товары, история движений (коммерческие данные скрыты)',
          en: 'Warehouse: stock levels, low and out-of-stock items, movement history (commercial data hidden)'
        }
      },
      {
        src: '/projects/mobifone/04.webp',
        caption: {
          uz: "Dashboard: kunlik savdo, sotuvchilar reytingi, kategoriyalar bo'yicha tahlil",
          ru: 'Дашборд: продажи за день, рейтинг продавцов, аналитика по категориям',
          en: 'Dashboard: daily sales, seller ranking, breakdown by category'
        }
      },
      {
        src: '/projects/mobifone/05.webp',
        caption: {
          uz: 'Sayt telefonda',
          ru: 'Сайт на телефоне',
          en: 'The website on a phone'
        }
      }
    ],
    content: {
      uz: {
        title: 'Mobifone — savdo nuqtasi uchun POS/CRM',
        tagline: "Telefon aksessuarlari do'koni uchun savdo, ombor va kassa tizimi",
        role: 'Yakka ishlab chiquvchi',
        highlights: [
          "Shu kod bazasi keyin yana ikki do'kon — AksessPro va Oxun PRO+ uchun moslashtirildi",
          'Bir nechta sotuvchi bilan ishlash, 3 rol (admin, katta sotuvchi, sotuvchi)',
          "Savdo ekrani: nom, kod yoki shtrix-kod bo'yicha qidiruv va savat",
          'Ombor, qaytarish, xarid, chegirmalar, kassa va ish haqi',
          'Har mahsulot uchun minimal foyda foizi qoidasi',
          'Yangi qurilmadan kirishda PIN tasdiqlash, audit va sessiyalar'
        ]
      },
      ru: {
        title: 'Mobifone — POS/CRM для точки продаж',
        tagline: 'Продажи, склад и касса для магазина аксессуаров для телефонов',
        role: 'Единственный разработчик',
        highlights: [
          'Эта же кодовая база позже адаптирована ещё для двух магазинов — AksessPro и Oxun PRO+',
          'Несколько продавцов, 3 роли (админ, старший продавец, продавец)',
          'Экран продаж: поиск по названию, коду или штрихкоду и корзина',
          'Склад, возвраты, закупки, скидки, касса и зарплаты',
          'Правило минимальной наценки для каждого товара',
          'Подтверждение PIN-кодом при входе с нового устройства, аудит и сессии'
        ]
      },
      en: {
        title: 'Mobifone — POS/CRM for a retail store',
        tagline: 'Sales, inventory and cash register for a phone accessories store',
        role: 'Sole developer',
        highlights: [
          'The same codebase was later adapted for two more stores — AksessPro and Oxun PRO+',
          'Multiple sellers with 3 roles (admin, senior seller, seller)',
          'Sales screen with search by name, code or barcode, and a cart',
          'Inventory, returns, purchasing, discounts, cash register and payroll',
          'A minimum profit margin rule per product',
          'PIN confirmation on new devices, audit log and sessions'
        ]
      }
    }
  },
  {
    slug: 'aksesspro',
    order: 33,
    category: 'client',
    status: 'live',
    year: '2026',
    links: { live: 'https://www.aksesspro.uz' },
    stack: ['Vue 3', 'Tailwind CSS', 'Spring Boot 3.2', 'PostgreSQL'],
    cover: '/projects/aksesspro/cover.webp',
    sampleData: true,
    related: ['mobifone', 'oxun-pro-plus'],
    screenshots: [
      {
        src: '/projects/aksesspro/01.webp',
        caption: {
          uz: "Katalog bo'limlari",
          ru: 'Разделы каталога',
          en: 'Catalog sections'
        }
      },
      {
        src: '/projects/aksesspro/02.webp',
        caption: {
          uz: 'Yangi kelgan tovarlar',
          ru: 'Новые поступления',
          en: 'New arrivals'
        }
      },
      {
        src: '/projects/aksesspro/03.webp',
        caption: {
          uz: 'Sayt telefonda',
          ru: 'Сайт на телефоне',
          en: 'The site on mobile'
        }
      },
      {
        src: '/projects/aksesspro/04.webp',
        caption: {
          uz: 'CRM: sotuv ekrani (POS)',
          ru: 'CRM: экран продажи (POS)',
          en: 'CRM: point-of-sale screen'
        }
      },
      {
        src: '/projects/aksesspro/05.webp',
        caption: {
          uz: 'CRM: ombor qoldiqlari',
          ru: 'CRM: остатки склада',
          en: 'CRM: inventory'
        }
      }
    ],
    content: {
      uz: {
        title: "AksessPro — do'kon CRM va onlayn vitrina",
        tagline: "Tayyor POS/CRM platformasi ikkinchi do'kon uchun yangi brend ostida",
        role: 'Yagona dasturchi — moslashtirish, sayt, deploy',
        problem: "Telefon aksessuarlari do'koniga savdo, ombor va kassani bitta tizimda yuritish hamda xaridorlar uchun katalogli sayt kerak edi. Noldan yozishga vaqt yo'q edi.",
        solution: "Mobifone uchun yozilgan kod bazasini (mijoz ruxsati bilan) yangi brendga moslab, alohida domen va muhitda ishga tushirdim. Ochiq sayt alohida loyiha sifatida yangi dizaynda qurildi.",
        result: 'CRM 2026-yil noyabrda ishga tushdi.',
        highlights: [
          'Uch tilli interfeys (uz/ru/en)',
          "Filial va xodimlarni admin o'zi qo'shadi",
          "Saytda telefon modeli bo'yicha mos tovar qidirish",
          'Telegram orqali buyurtma'
        ]
      },
      ru: {
        title: 'AksessPro — CRM магазина и онлайн-витрина',
        tagline: 'Готовая POS/CRM-платформа под новым брендом для второго магазина',
        role: 'Единственный разработчик — адаптация, сайт, деплой',
        problem: 'Магазину аксессуаров нужны были продажи, склад и касса в одной системе и сайт с каталогом для покупателей. Писать с нуля было некогда.',
        solution: 'Кодовую базу Mobifone (с согласия клиента) адаптировал под новый бренд и запустил на отдельных доменах и окружении. Публичный сайт сделан отдельным проектом в новом дизайне.',
        result: 'CRM запущена в ноябре 2026 года.',
        highlights: [
          'Интерфейс на трёх языках',
          'Филиалы и сотрудников добавляет сам администратор',
          'Подбор товаров по модели телефона на сайте',
          'Заказ через Telegram'
        ]
      },
      en: {
        title: 'AksessPro — store CRM and online storefront',
        tagline: 'A proven POS/CRM platform rebranded for a second store',
        role: 'Sole developer — adaptation, website, deployment',
        problem: 'A phone-accessories store needed sales, inventory and cash register in one system, plus a catalog site for shoppers — with no time to build from scratch.',
        solution: "I adapted the Mobifone codebase (with the client's permission) to the new brand and launched it on separate domains and environment. The public site was built as a separate project with a new design.",
        result: 'The CRM went live in November 2026.',
        highlights: [
          'Three-language interface',
          'Branches and staff are managed by the admin',
          'Find-by-phone-model search on the site',
          'Ordering via Telegram'
        ]
      }
    }
  },
  {
    slug: 'oxun-pro-plus',
    order: 34,
    category: 'client',
    status: 'live',
    year: '2026',
    links: { live: 'https://oxunproplus.uz' },
    stack: ['Vue 3', 'Tailwind CSS', 'Spring Boot 3.2', 'PostgreSQL'],
    cover: '/projects/oxun-pro-plus/cover.webp',
    sampleData: true,
    related: ['mobifone', 'aksesspro'],
    screenshots: [
      {
        src: '/projects/oxun-pro-plus/01.webp',
        caption: {
          uz: 'Mahsulot toifalari',
          ru: 'Категории товаров',
          en: 'Product categories'
        }
      },
      {
        src: '/projects/oxun-pro-plus/02.webp',
        caption: {
          uz: "Optom savdo bo'limi",
          ru: 'Раздел оптовых продаж',
          en: 'Wholesale section'
        }
      },
      {
        src: '/projects/oxun-pro-plus/03.webp',
        caption: {
          uz: 'Sayt telefonda',
          ru: 'Сайт на телефоне',
          en: 'The site on mobile'
        }
      },
      {
        src: '/projects/oxun-pro-plus/04.webp',
        caption: {
          uz: "CRM: bosh sahifa, oy bo'yicha ko'rsatkichlar",
          ru: 'CRM: главная, показатели за месяц',
          en: 'CRM: dashboard, monthly figures'
        }
      },
      {
        src: '/projects/oxun-pro-plus/05.webp',
        caption: {
          uz: 'CRM: sotuv ekrani, optom rejimi tugmasi bilan',
          ru: 'CRM: экран продажи с переключателем опта',
          en: 'CRM: POS screen with the wholesale toggle'
        }
      }
    ],
    content: {
      uz: {
        title: 'Oxun PRO+ — chakana va optom savdo uchun CRM',
        tagline: "Platformaning uchinchi do'koni: optom rejimi va telefondan savdo",
        role: 'Yagona dasturchi',
        problem: "Do'kon eski tizimda ishlardi, sotuvchilar asosan telefondan savdo qiladi, chakana bilan birga optom narxlar ham kerak edi.",
        solution: "Platformani yangi brendga moslab, alohida serverga joyladim; eski tizimdan tovarlar Excel orqali ko'chiriladi.",
        result: 'Sayt va CRM 2026-yil dekabrda ishga tushdi.',
        highlights: [
          "Optom rejimi: standart narx tannarx + 5%, admin har tovar uchun o'zgartiradi",
          "Sotuvchi narxni o'zgartira oladi, lekin tannarxdan pastga emas",
          "Shtrix-kod qidiruvi: bosh yoki oxirgi raqamlar bo'yicha, skaner bilan",
          'Tovarlarni Exceldan import',
          'Telefonga qulay POS'
        ]
      },
      ru: {
        title: 'Oxun PRO+ — CRM для розницы и опта',
        tagline: 'Третий магазин на платформе: оптовый режим и продажи с телефона',
        role: 'Единственный разработчик',
        problem: 'Магазин работал в старой системе, продавцы оформляют продажи в основном с телефона, а кроме розницы нужны оптовые цены.',
        solution: 'Адаптировал платформу под новый бренд и развернул на отдельном сервере; товары переносятся из старой системы через Excel.',
        result: 'Сайт и CRM запущены в декабре 2026 года.',
        highlights: [
          'Оптовый режим: цена по умолчанию — себестоимость + 5%, админ меняет по каждому товару',
          'Продавец может менять цену, но не ниже себестоимости',
          'Поиск по штрихкоду: по первым или последним цифрам, со сканером',
          'Импорт товаров из Excel',
          'POS, удобный на телефоне'
        ]
      },
      en: {
        title: 'Oxun PRO+ — CRM for retail and wholesale',
        tagline: "The platform's third store: wholesale mode and phone-first selling",
        role: 'Sole developer',
        problem: 'The store ran on an old system, sellers mostly sell from their phones, and wholesale pricing was needed alongside retail.',
        solution: 'I adapted the platform to the new brand on a dedicated server; products are migrated from the old system via Excel.',
        result: 'The site and CRM went live in December 2026.',
        highlights: [
          'Wholesale mode: default price is cost + 5%, adjustable per product',
          'Sellers can edit the price, never below cost',
          'Barcode search by leading or trailing digits, scanner-ready',
          'Product import from Excel',
          'Phone-friendly POS'
        ]
      }
    }
  },
  {
    slug: 'tashkent-galaxy',
    order: 35,
    featured: true,
    category: 'client',
    status: 'live',
    year: '2026',
    links: { live: 'https://galaxymfc.uz' },
    stack: ['TypeScript', 'Next.js', 'React', 'Hono', 'Drizzle ORM', 'PostgreSQL', 'Turborepo', 'GitHub Actions', 'Vercel'],
    cover: '/projects/tashkent-galaxy/cover.webp',
    sampleData: true,
    screenshots: [
      {
        src: '/projects/tashkent-galaxy/01.webp',
        caption: {
          uz: 'Interaktiv stadion sahnasi',
          ru: 'Интерактивная сцена стадиона',
          en: 'Interactive stadium scene'
        }
      },
      {
        src: '/projects/tashkent-galaxy/02.webp',
        caption: {
          uz: "Yangiliklar bo'limi",
          ru: 'Раздел новостей',
          en: 'News section'
        }
      },
      {
        src: '/projects/tashkent-galaxy/03.webp',
        caption: {
          uz: 'Jamoa tarkibi',
          ru: 'Состав команды',
          en: 'Squad'
        }
      },
      {
        src: '/projects/tashkent-galaxy/04.webp',
        caption: {
          uz: 'Media sahifasi: YouTube, Instagram, TikTok',
          ru: 'Страница медиа: YouTube, Instagram, TikTok',
          en: 'Media page: YouTube, Instagram, TikTok'
        }
      },
      {
        src: '/projects/tashkent-galaxy/05.webp',
        caption: {
          uz: 'Admin panel: bosh sahifa (xabar namunaviy)',
          ru: 'Админ-панель: главная (сообщение демонстрационное)',
          en: 'Admin panel: dashboard (sample message)'
        }
      },
      {
        src: '/projects/tashkent-galaxy/06.webp',
        caption: {
          uz: "Admin panel: o'yinlar va natijalar",
          ru: 'Админ-панель: матчи и результаты',
          en: 'Admin panel: fixtures and results'
        }
      }
    ],
    content: {
      uz: {
        title: 'Tashkent Galaxy — media futbol klubi sayti',
        tagline: "Qora-oltin premium dizayn, o'yinlar, yangiliklar va interaktiv stadion sahnasi",
        role: 'Yagona dasturchi — dizayn, sayt, admin panel, API',
        problem: "Klubning eski sayti jamoa darajasiga mos emas edi; kontentni klub o'zi boshqara olishi kerak edi.",
        solution: 'Saytni uch alohida qism sifatida qayta qurdim: ochiq sayt, admin panel va backend API. Deploy GitHub Actions va Vercel orqali avtomatlashtirilgan.',
        highlights: [
          "O'yinlar, yangiliklar, jamoa, media, hamkorlar, do'kon bo'limlari",
          'Bosh sahifada skroll bilan boshqariladigan "Stadionga kiring" sahnasi',
          'Uch til va tungi/kunduzgi mavzu',
          "Mavsum statistikasi va to'purarlar",
          "CI: preview va production deploy, maxfiy kalitlarni skanerlash, admin'dagi o'zgarish saytga yetib borishini tekshiruvchi smoke-test"
        ]
      },
      ru: {
        title: 'Tashkent Galaxy — сайт медиафутбольного клуба',
        tagline: 'Премиальный чёрно-золотой дизайн, матчи, новости и интерактивная сцена стадиона',
        role: 'Единственный разработчик — дизайн, сайт, админ-панель, API',
        problem: 'Старый сайт клуба не соответствовал уровню команды; клубу нужно было самому управлять контентом.',
        solution: 'Пересобрал сайт как три отдельных приложения: публичный сайт, админ-панель и backend API. Деплой автоматизирован через GitHub Actions и Vercel.',
        highlights: [
          'Разделы: матчи, новости, команда, медиа, партнёры, магазин',
          'Сцена «Войти на стадион», управляемая скроллом',
          'Три языка и тёмная/светлая тема',
          'Статистика сезона и бомбардиры',
          'CI: preview- и production-деплой, сканирование секретов, smoke-тест доставки изменений из админки на сайт'
        ]
      },
      en: {
        title: 'Tashkent Galaxy — media football club website',
        tagline: 'Premium black-and-gold design, fixtures, news and an interactive stadium scene',
        role: 'Sole developer — design, site, admin panel, API',
        problem: "The club's old site didn't match the team's level, and the club needed to manage content itself.",
        solution: 'I rebuilt the site as three separate apps — public site, admin panel and backend API — with deployment automated via GitHub Actions and Vercel.',
        highlights: [
          'Fixtures, news, squad, media, partners and shop sections',
          'A scroll-driven "Enter the stadium" scene on the home page',
          'Three languages and dark/light theme',
          'Season statistics and top scorers',
          'CI: preview and production deploys, secret scanning, a smoke test that an admin change reaches the site'
        ]
      }
    }
  },
  {
    slug: 'bayk-tourism',
    order: 36,
    category: 'client',
    status: 'stopped',
    year: '2026',
    links: { live: 'https://bayk-tourism.vercel.app' },
    cover: '/projects/bayk-tourism/cover.webp',
    screenshots: [
      {
        src: '/projects/bayk-tourism/01.webp',
        caption: {
          uz: 'Turlar katalogi',
          ru: 'Каталог туров',
          en: 'Tour catalog'
        }
      },
      {
        src: '/projects/bayk-tourism/02.webp',
        caption: {
          uz: 'Sayt telefonda',
          ru: 'Сайт на телефоне',
          en: 'The site on mobile'
        }
      }
    ],
    stack: ['Nuxt 4', '@nuxt/content', 'i18n', 'Vercel'],
    content: {
      uz: {
        title: 'Bayk Tourism',
        tagline: "Buxorodagi turistik agentlik uchun SEO'ga yo'naltirilgan sayt",
        highlights: [
          'Server tomonda render (SEO uchun)',
          "3 til: rus, o'zbek, ingliz",
          'Turlar katalogi, ariza Telegram va emailga'
        ]
      },
      ru: {
        title: 'Bayk Tourism',
        tagline: 'SEO-ориентированный сайт туристического агентства в Бухаре',
        highlights: [
          'Рендеринг на сервере (для SEO)',
          '3 языка: русский, узбекский, английский',
          'Каталог туров, заявки в Telegram и на email'
        ]
      },
      en: {
        title: 'Bayk Tourism',
        tagline: 'An SEO-focused website for a Bukhara travel agency',
        highlights: [
          'Server-side rendering for SEO',
          '3 languages: Russian, Uzbek, English',
          'Tour catalog with requests sent to Telegram and email'
        ]
      }
    }
  },
  {
    slug: 'royce',
    order: 37,
    category: 'client',
    status: 'prototype',
    year: '2025',
    stack: ['React', 'Tailwind CSS'],
    content: {
      uz: {
        title: 'ROYCE Logistics TMS',
        tagline: "Yuk tashish kompaniyalari uchun transport boshqaruvi tizimi (prototip)",
        highlights: [
          'Haydovchilar, texnika, dispetcherlik, xavfsizlik moduli',
          "4 til, qorong'u/yorug' rejim",
          "Haydovchilar ilovasi konfiguratori jonli mobil oldindan ko'rish bilan"
        ]
      },
      ru: {
        title: 'ROYCE Logistics TMS',
        tagline: 'Система управления транспортом для грузоперевозчиков (прототип)',
        highlights: [
          'Водители, техника, диспетчеризация, модуль безопасности',
          '4 языка, тёмная и светлая темы',
          'Конфигуратор приложения для водителей с живым мобильным превью'
        ]
      },
      en: {
        title: 'ROYCE Logistics TMS',
        tagline: 'A transport management system for trucking companies (prototype)',
        highlights: [
          'Drivers, fleet, dispatching and a safety module',
          '4 languages, dark and light modes',
          'Driver app configurator with a live mobile preview'
        ]
      }
    }
  },

  // ─── Personal ────────────────────────────────────────────────────────
  {
    slug: 'sokin',
    order: 40,
    category: 'personal',
    status: 'live',
    year: '2026',
    links: { live: 'https://sokin-swart.vercel.app', github: 'https://github.com/MalikovAzizjon4843/sokin' },
    stack: ['Vanilla JavaScript', 'HTML', 'CSS', 'PWA', 'Service Worker', 'Google Sign-In'],
    cover: '/projects/sokin/cover.webp',
    screenshots: [
      {
        src: '/projects/sokin/01.webp',
        caption: {
          uz: 'Statistika paneli',
          ru: 'Панель статистики',
          en: 'Statistics panel'
        }
      }
    ],
    content: {
      uz: {
        title: 'Sokin — fokus makon',
        tagline: 'Pomodoro, vazifalar, musiqa va sahnalar bitta sokin ekranda — bepul',
        role: 'Muallif va dasturchi',
        problem: "Men ishlatgan fokus ilovalari pullik bo'lib ketdi.",
        solution: "O'zim uchun bepul muqobilini yaratdim va uni hammaga ochiq qildim.",
        highlights: [
          'Fokus / qisqa tanaffus / uzoq tanaffus taymeri va kunlik maqsad',
          'Spotify, Yandex Music va YouTube ulanishi',
          'Fon sahnalari, tabiat ovozlari, zen rejimi',
          'Vazifalar, eslatmalar va statistika',
          "Akkauntsiz ishlaydi (ma'lumot brauzerda), Google orqali kirilsa qurilmalar o'rtasida sinxronlanadi",
          "PWA sifatida o'rnatiladi; uz/ru/en"
        ]
      },
      ru: {
        title: 'Sokin — пространство для фокуса',
        tagline: 'Pomodoro, задачи, музыка и сцены на одном спокойном экране — бесплатно',
        role: 'Автор и разработчик',
        problem: 'Приложения для фокуса, которыми я пользовался, стали платными.',
        solution: 'Сделал бесплатную альтернативу для себя и открыл её для всех.',
        highlights: [
          'Таймер: фокус, короткий и длинный перерыв, дневная цель',
          'Подключение Spotify, Yandex Music и YouTube',
          'Фоновые сцены, звуки природы, дзен-режим',
          'Задачи, заметки и статистика',
          'Работает без аккаунта (данные в браузере), со входом через Google синхронизируется между устройствами',
          'Устанавливается как PWA; uz/ru/en'
        ]
      },
      en: {
        title: 'Sokin — a focus workspace',
        tagline: 'Pomodoro, tasks, music and scenes on one calm screen — free',
        role: 'Author and developer',
        problem: 'The focus apps I used moved behind a paywall.',
        solution: 'I built a free alternative for myself and made it public.',
        highlights: [
          'Focus, short-break and long-break timer with a daily goal',
          'Spotify, Yandex Music and YouTube integration',
          'Background scenes, ambient sounds, zen mode',
          'Tasks, notes and statistics',
          'Works without an account (data stays in the browser); Google sign-in syncs across devices',
          'Installable as a PWA; uz/ru/en'
        ]
      }
    }
  },
  {
    slug: 'chaqmoq-bot',
    order: 41,
    category: 'personal',
    status: 'live',
    year: '2025',
    links: { github: 'https://github.com/MalikovAzizjon4843/chaqmoq-platform' },
    stack: ['Java', 'Spring Boot', 'FFmpeg', 'Docker', 'Telegram Bot API'],
    content: {
      uz: {
        title: 'Chaqmoq — media yuklab olish boti',
        tagline: 'Ijtimoiy tarmoqlardan video va audio yuklovchi Telegram bot',
        highlights: [
          'Instagram, X, YouTube, Pinterest, Facebook, TikTok',
          'YouTube uchun sifat tanlash (360p–1080p)',
          'FFmpeg bilan ikki bosqichli siqish (dumaloq video cheklovi uchun)',
          'ACRCloud orqali musiqani aniqlash',
          'Parallel yuklash navbati — bot qotib qolmaydi'
        ]
      },
      ru: {
        title: 'Chaqmoq — бот для скачивания медиа',
        tagline: 'Telegram-бот, скачивающий видео и аудио из соцсетей',
        highlights: [
          'Instagram, X, YouTube, Pinterest, Facebook, TikTok',
          'Выбор качества для YouTube (360p–1080p)',
          'Двухэтапное сжатие через FFmpeg (под ограничения круглых видео)',
          'Распознавание музыки через ACRCloud',
          'Параллельная очередь загрузок — бот не зависает'
        ]
      },
      en: {
        title: 'Chaqmoq — media downloader bot',
        tagline: 'A Telegram bot that downloads video and audio from social networks',
        highlights: [
          'Instagram, X, YouTube, Pinterest, Facebook, TikTok',
          'Quality picker for YouTube (360p–1080p)',
          'Two-pass FFmpeg compression to fit round video-note limits',
          'Music recognition via ACRCloud',
          'A parallel download queue, so the bot never stalls'
        ]
      }
    }
  },
  {
    slug: 'lumeria',
    order: 44,
    brief: true,
    category: 'personal',
    status: 'in-progress',
    year: '2026',
    stack: [],
    content: {
      uz: {
        title: 'Lumeria',
        tagline: 'Foto, video, PDF va taklifnomalar uchun bepul onlayn vositalar',
        summary: "Onlayn vositalar to'plami: foto va video muharrir, PDF, taklifnomalar va boshqa ko'plab imkoniyatlar bitta platformada. Loyiha ishlab chiqilmoqda, reliz tayyorlanmoqda."
      },
      ru: {
        title: 'Lumeria',
        tagline: 'Бесплатные онлайн-инструменты для фото, видео, PDF и приглашений',
        summary: 'Набор онлайн-инструментов: фото- и видеоредактор, PDF, приглашения и множество других возможностей на одной платформе. Проект в разработке, готовится релиз.'
      },
      en: {
        title: 'Lumeria',
        tagline: 'Free online tools for photos, video, PDFs and invitations',
        summary: 'A set of online tools — photo and video editor, PDF, invitations and many more — on one platform. In development, with a release being prepared.'
      }
    }
  },
  {
    slug: 'azizjoon',
    order: 45,
    brief: true,
    category: 'personal',
    status: 'live',
    year: '2026',
    links: { live: SITE_URL },
    cover: '/projects/azizjoon/cover.webp',
    stack: ['Vue 3', 'Vite', 'three.js', 'SCSS', 'Vercel Functions'],
    content: {
      uz: { title: 'azizjoon.uz', tagline: 'Shu sayt: Liquid Glass dizayn, 3D logo, 3 til' },
      ru: { title: 'azizjoon.uz', tagline: 'Этот сайт: дизайн Liquid Glass, 3D-логотип, 3 языка' },
      en: { title: 'azizjoon.uz', tagline: 'This site: Liquid Glass design, a 3D logo, 3 languages' }
    }
  },
  {
    slug: 'birthday-bot',
    order: 46,
    category: 'personal',
    status: 'done',
    year: '', // not provided yet
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Telegram Bot API', 'Telegram Mini App'],
    content: {
      uz: {
        title: "Telegram tug'ilgan kun boti",
        tagline: "Guruhlar uchun tug'ilgan kunlarni eslatuvchi va tabriklovchi bot",
        highlights: [
          'AI yordamida tabrik matnlari',
          'Bir foydalanuvchi bir nechta guruhda',
          'Yosh avtomatik hisoblanadi',
          "Ko'p tilli",
          "Mini App ko'rinishidagi admin panel"
        ]
      },
      ru: {
        title: 'Telegram-бот для дней рождения',
        tagline: 'Бот, который напоминает о днях рождения в группах и поздравляет',
        highlights: [
          'Тексты поздравлений с помощью ИИ',
          'Один пользователь — в нескольких группах',
          'Возраст вычисляется автоматически',
          'Многоязычность',
          'Админ-панель в виде Mini App'
        ]
      },
      en: {
        title: 'Telegram birthday bot',
        tagline: 'A bot that reminds groups about birthdays and sends greetings',
        highlights: [
          'AI-written greetings',
          'One user across several groups',
          'Age calculated automatically',
          'Multilingual',
          'Admin panel as a Mini App'
        ]
      }
    }
  },
  {
    slug: 'gpt-bot',
    order: 47,
    brief: true,
    category: 'personal',
    status: 'done',
    year: '', // not provided yet
    links: { github: 'https://github.com/MalikovAzizjon4843/gpt-telegram-bot' },
    stack: ['Python', 'OpenAI API', 'Telegram Bot API'],
    content: {
      uz: { title: 'GPT Telegram bot', tagline: 'OpenAI GPT bilan suhbatlashadigan Telegram bot' },
      ru: { title: 'GPT Telegram-бот', tagline: 'Telegram-бот для общения с OpenAI GPT' },
      en: { title: 'GPT Telegram bot', tagline: 'A Telegram bot for chatting with OpenAI GPT' }
    }
  },

  // ─── Lab (experiments) ───────────────────────────────────────────────
  {
    slug: 'cobalt-hub',
    order: 50,
    brief: true,
    category: 'lab',
    status: 'in-progress',
    year: '2026',
    stack: ['Kotlin', 'Android', 'Android Auto'],
    content: {
      uz: {
        title: 'Cobalt Hub — Android Auto ilovasi',
        tagline: "Mashina ekrani uchun o'z audio pleyerim va launcher",
        role: 'Muallif va dasturchi',
        highlights: [
          'AutoPlayer audio ilovasi mashinada ishlayapti',
          'Ilovalar bitta "Cobalt Hub" ga birlashtirilmoqda'
        ]
      },
      ru: {
        title: 'Cobalt Hub — приложение для Android Auto',
        tagline: 'Свой аудиоплеер и лаунчер для экрана автомобиля',
        role: 'Автор и разработчик',
        highlights: [
          'Аудиоприложение AutoPlayer уже работает в машине',
          'Приложения объединяются в единый Cobalt Hub'
        ]
      },
      en: {
        title: 'Cobalt Hub — an Android Auto app',
        tagline: 'My own audio player and launcher for the car screen',
        role: 'Author and developer',
        highlights: [
          'The AutoPlayer audio app already runs in the car',
          'Apps are being merged into a single Cobalt Hub'
        ]
      }
    }
  },
  {
    slug: 'trading-tools',
    order: 51,
    category: 'lab',
    status: 'done',
    year: '2025 — 2026',
    stack: ['MQL5', 'TypeScript', 'Node.js'],
    content: {
      uz: {
        title: 'Algoritmik savdo tadqiqoti',
        tagline: 'XAUUSD va kripto uchun savdo robotlari va xavf nazorati',
        highlights: [
          'MT5 Expert Advisor (XAUUSD) va xavfni cheklovchi qo\'riqchi EA',
          'TypeScript kripto paper-trading boti: walk-forward va namunadan tashqari testlar',
          'Xulosa halol qayd etilgan: komissiyalar hisobga olinganda barqaror ustunlik topilmadi'
        ]
      },
      ru: {
        title: 'Исследование алгоритмической торговли',
        tagline: 'Торговые роботы и контроль риска для XAUUSD и криптовалют',
        highlights: [
          'MT5 Expert Advisor (XAUUSD) и EA-страж, ограничивающий риск',
          'Бот для бумажной торговли криптой на TypeScript: walk-forward и тесты вне выборки',
          'Вывод зафиксирован честно: с учётом комиссий устойчивого преимущества не найдено'
        ]
      },
      en: {
        title: 'Algorithmic trading research',
        tagline: 'Trading bots and risk control for XAUUSD and crypto',
        highlights: [
          'An MT5 Expert Advisor (XAUUSD) and a guard EA that caps risk',
          'A TypeScript crypto paper-trading bot with walk-forward and out-of-sample tests',
          'An honest conclusion: after fees, no durable edge was found'
        ]
      }
    }
  },
  {
    slug: 'uzbek-stt',
    order: 52,
    brief: true,
    category: 'lab',
    status: 'done',
    year: '2025',
    stack: ['JavaScript', 'Transformers.js', 'WebAssembly'],
    content: {
      uz: {
        title: "Oflayn o'zbekcha nutqni matnga aylantirish",
        tagline: "Whisper modeli to'liq brauzerda, serversiz",
        summary: "Brauzerda oflayn ishlaydigan o'zbekcha nutqni matnga aylantirish vositasi: bitta HTML fayl, Whisper modeli asosida."
      },
      ru: {
        title: 'Офлайн-распознавание узбекской речи',
        tagline: 'Модель Whisper полностью в браузере, без сервера',
        summary: 'Инструмент для распознавания узбекской речи, работающий офлайн в браузере: один HTML-файл на основе модели Whisper.'
      },
      en: {
        title: 'Offline Uzbek speech-to-text',
        tagline: 'The Whisper model running entirely in the browser, no server',
        summary: 'An offline, in-browser Uzbek speech-to-text tool: a single HTML file built on the Whisper model.'
      }
    }
  },
  {
    slug: 'flappy-bird',
    order: 53,
    brief: true,
    category: 'lab',
    status: 'done',
    year: '2026',
    links: { github: 'https://github.com/MalikovAzizjon4843/Flappy-Bird' },
    stack: ['Unity', 'C#'],
    content: {
      uz: {
        title: "O'zbekona Flappy Bird",
        tagline: "Windows va Android uchun o'yin",
        highlights: ['v1.0.0 — Android APK va Windows build']
      },
      ru: {
        title: 'Flappy Bird по-узбекски',
        tagline: 'Игра для Windows и Android',
        highlights: ['v1.0.0 — Android APK и сборка для Windows']
      },
      en: {
        title: 'Uzbek-style Flappy Bird',
        tagline: 'A game for Windows and Android',
        highlights: ['v1.0.0 — Android APK and Windows build']
      }
    }
  }
]

const EMPTY_CONTENT = {
  title: '', tagline: '', role: '', summary: '', problem: '', solution: '', result: '', highlights: []
}

function normalize(p) {
  return {
    featured: false,
    brief: false,
    cover: null,
    screenshots: [],
    sampleData: false,
    related: [],
    ...p,
    links: { live: null, github: null, ...p.links },
    stack: p.stack || [],
    content: Object.fromEntries(LOCALES.map((l) => [l, { ...EMPTY_CONTENT, ...p.content?.[l] }]))
  }
}

export const projects = raw.map(normalize).sort((a, b) => a.order - b.order)

export const featuredProjects = FEATURED_ORDER
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter(Boolean)

export function findProject(slug) {
  return projects.find((p) => p.slug === slug) || null
}

// Catalog order for /projects: featured (carousel order) first, then the rest by
// `order`, with brief projects after them so their smaller cards share rows and
// discontinued projects at the very end (so also last within their category).
export function catalogOrder(list = projects) {
  const rank = (p) => {
    if (p.featured) return FEATURED_ORDER.indexOf(p.slug)
    return FEATURED_ORDER.length + p.order + (p.brief ? 1000 : 0) + (p.status === 'stopped' ? 2000 : 0)
  }
  return [...list].sort((a, b) => rank(a) - rank(b))
}

// "Related projects" on a project page: the hand-picked `related` list, or up
// to `limit` other projects from the same category when it is left out.
export function relatedProjects(project, limit = 3) {
  if (project.related.length) return project.related.map(findProject).filter(Boolean)
  return catalogOrder(projects.filter((p) => p.category === project.category && p !== project)).slice(0, limit)
}

// { all: 27, government: 11, … } for the /projects filter chips.
export const categoryCounts = projects.reduce(
  (counts, p) => ({ ...counts, [p.category]: counts[p.category] + 1 }),
  { all: projects.length, ...Object.fromEntries(CATEGORIES.map((c) => [c, 0])) }
)
