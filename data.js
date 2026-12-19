// Сгенерировано build_snapshot.py. Не редактируйте вручную.
window.INVESTOR_DATA = {
  "schema": "rf.investor.snapshot/1",
  "generatedAt": "2026-12-19T17:55:31+10:00",
  "tokensAsOf": "2026-12-19T17:55:31+10:00",
  "progressAsOf": "2026-12-19T17:19:34+10:00",
  "timezone": "Asia/Vladivostok (UTC+10)",
  "sessionId": "session-a5eaa355-cbb7-4a26-88b9-d8343e35c365",
  "disclaimer": "Локальная оценка API-расхода по журналам DSH, не счёт провайдера. Не включает оплату труда, инфраструктуру, лицензии и другие расходы проекта.",
  "project": {
    "name": "Project Forever",
    "line": "ZoneServer 2232",
    "edition": "RF Online 2.2.3.2",
    "goal": "Свой C++ x64 ZoneServer, восстановленный по поведению эталонной сборки 2.2.3.2"
  },
  "progress": {
    "full": 1234,
    "scopeTotal": 12116,
    "percent": 10.1849,
    "partial": 8,
    "zrBind": 1242,
    "inheritedAtStart": 47,
    "addedInSession": 1187,
    "targetPercent": 15,
    "targetFunctions": 1818,
    "remainingToTarget": 584,
    "iterationsDone": 55,
    "documentedAt": "2026-12-19T17:19:34+10:00",
    "source": "ZoneServer/docs/STATUS.md — N055; evidence/n055-netprocess-limits-and-event-lists-2026-12-19.json",
    "evidenceFile": "ZoneServer/docs/evidence/n055-netprocess-limits-and-event-lists-2026-12-19.json",
    "lastStepTag": "N055",
    "iterationRange": "N001–N055",
    "current": {
      "phase": "V1 — Старт",
      "stage": 32,
      "label": "NetworkInit · stage 32",
      "next": "Ветка лимита сокетов → CNetSocket::SetSocket"
    },
    "scopeConfirmed": false,
    "serverRunnable": false,
    "legalRegimeResolved": false
  },
  "verification": {
    "gateCommand": "ZoneServer\\tools\\build\\test.cmd all",
    "releaseSuites": 15,
    "debugSuites": 15,
    "exitCode": 0,
    "leafChecks": 630,
    "leafFailures": 0
  },
  "usage": {
    "session": {
      "tokens": 1132715987,
      "calls": 5239,
      "tools": 6477,
      "turns": 52,
      "usd": 7.339684,
      "cny": 48.931228
    },
    "day": {
      "date": "2026-12-19",
      "tokens": 730258157,
      "calls": 3396,
      "tools": 4211,
      "usd": 4.721229,
      "cny": 31.474849
    },
    "budget": {
      "dailyUsd": 10.0,
      "usedUsd": 4.721229,
      "usedPct": 47.212,
      "remainingUsd": 5.278771,
      "ownerNote": "Дневной лимит увеличен владельцем с $5 до $10 19.12.2026 в 15:56 VLAT"
    },
    "tokensByType": {
      "cache": {
        "label": "Чтение кэша",
        "tokens": 1119420160,
        "tokenSharePct": 98.826,
        "usd": 3.35826,
        "cny": 22.388403,
        "costSharePct": 45.755,
        "usdPerMillion": 0.003,
        "cnyPerMillion": 0.02
      },
      "miss": {
        "label": "Новый вход",
        "tokens": 8880161,
        "tokenSharePct": 0.784,
        "usd": 1.332024,
        "cny": 8.880161,
        "costSharePct": 18.148,
        "usdPerMillion": 0.15,
        "cnyPerMillion": 1.0
      },
      "output": {
        "label": "Выход модели",
        "tokens": 4415666,
        "tokenSharePct": 0.39,
        "usd": 2.6494,
        "cny": 17.662664,
        "costSharePct": 36.097,
        "usdPerMillion": 0.6,
        "cnyPerMillion": 4.0
      }
    },
    "costPerAddedFunctionUsd": 0.006183,
    "rates": {
      "usdPerMillion": {
        "miss": 0.15,
        "cache": 0.003,
        "output": 0.6
      },
      "cnyPerMillion": {
        "miss": 1.0,
        "cache": 0.02,
        "output": 4.0
      },
      "note": "Локальные ставки; USD и CNY посчитаны по отдельным таблицам, не по курсу."
    },
    "openTurn": {
      "turn": 52,
      "calls": 110,
      "tools": 118
    }
  },
  "milestones": [
    {
      "tag": "N002",
      "iso": "2026-12-18T20:26:00+10:00",
      "dateLabel": "18 дек · 20:26",
      "title": "Первый компилируемый шов",
      "text": "Стартовый путь перестал быть только планом: собственный C++-код собирается, первые 6 полных функций закрыты тестами.",
      "metric": "6 полных функций"
    },
    {
      "tag": "N018",
      "iso": "2026-12-18T22:57:00+10:00",
      "dateLabel": "18 дек · 22:57",
      "title": "DataFileInit завершён",
      "text": "Загрузка данных доведена до конца: +11 полных тел и проверки загрузки. Сервер при этом ещё не запускается как продукт.",
      "metric": "+11 функций"
    },
    {
      "tag": "N046",
      "iso": "2026-12-19T04:58:00+10:00",
      "dateLabel": "19 дек · 04:58",
      "title": "ObjectInit завершён",
      "text": "Закрыт перенос объектов инициализации. Следующая цель — лог готовности данных и сетевой старт.",
      "metric": "479 функций всего"
    },
    {
      "tag": "N047",
      "iso": "2026-12-19T15:16:00+10:00",
      "dateLabel": "19 дек · 15:16",
      "title": "Достигнут маркер Game Data Load Complete!!",
      "text": "Живой прогон дошёл до сообщения о готовности данных и начал NetworkInit. Внутренняя точка остановки — stage 29.",
      "metric": "stage 29"
    },
    {
      "tag": "N050",
      "iso": "2026-12-19T15:42:00+10:00",
      "dateLabel": "19 дек · 15:42",
      "title": "NetworkInit: stage 31",
      "text": "Перенесён префикс CNetProcess::SetProcess для ClientLine. Сокеты, БД и путь клиента ещё не подключены.",
      "metric": "stage 31"
    },
    {
      "tag": "N053",
      "iso": "2026-12-19T16:42:00+10:00",
      "dateLabel": "19 дек · 16:42",
      "title": "Порог 10% пройден",
      "text": "616 листовых тел за два шага, 624 проверки без ошибок. Тестовый гейт — 14/14 в Release и 14/14 в Debug.",
      "metric": "1 234 полные функции"
    },
    {
      "tag": "N054",
      "iso": "2026-12-19T16:56:00+10:00",
      "dateLabel": "19 дек · 16:56",
      "title": "Возврат к реальным T1-объектам",
      "text": "12 листьев перенесены из оболочек в реальные T1-объекты; счёт не вырос. Гейт 15/15 в Release и Debug, 630 проверок без ошибок.",
      "metric": "12 тел · 604 оболочки"
    },
    {
      "tag": "N055",
      "iso": "2026-12-19T17:19:34+10:00",
      "dateLabel": "19 дек · 17:19",
      "title": "Лимиты CNetProcess::SetProcess, четыре списка событий и stage 32",
      "text": "Счёт покрытия не изменился. Контрольная точка — stage 32. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    }
  ],
  "batch": {
    "workBatch": 1318,
    "transferred": 616,
    "remaining": 702,
    "shellRemainder": 604,
    "consolidatedLeaves": 12
  }
};
