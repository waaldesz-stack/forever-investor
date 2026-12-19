// Сгенерировано build_snapshot.py. Не редактируйте вручную.
window.INVESTOR_DATA = {
  "schema": "rf.investor.snapshot/1",
  "generatedAt": "2026-12-19T18:25:13+10:00",
  "tokensAsOf": "2026-12-19T18:25:13+10:00",
  "progressAsOf": "2026-12-19T18:24:26+10:00",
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
    "full": 1255,
    "scopeTotal": 12116,
    "percent": 10.3582,
    "partial": 8,
    "zrBind": 1263,
    "inheritedAtStart": 47,
    "addedInSession": 1208,
    "targetPercent": 15,
    "targetFunctions": 1818,
    "remainingToTarget": 563,
    "iterationsDone": 60,
    "documentedAt": "2026-12-19T18:24:26+10:00",
    "source": "ZoneServer/docs/STATUS.md — N060; evidence/n060-force-close-frame-rate-copy-front-2026-12-19.json",
    "evidenceFile": "ZoneServer/docs/evidence/n060-force-close-frame-rate-copy-front-2026-12-19.json",
    "lastStepTag": "N060",
    "iterationRange": "N001–N060",
    "current": {
      "phase": "V1 — Старт",
      "stage": 35,
      "label": "NetworkInit · stage 35",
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
      "tokens": 1169223138,
      "calls": 5385,
      "tools": 6679,
      "turns": 53,
      "usd": 7.563655,
      "cny": 50.424365
    },
    "day": {
      "date": "2026-12-19",
      "tokens": 766765308,
      "calls": 3542,
      "tools": 4413,
      "usd": 4.9452,
      "cny": 32.967987
    },
    "budget": {
      "dailyUsd": 10.0,
      "usedUsd": 4.9452,
      "usedPct": 49.452,
      "remainingUsd": 5.0548,
      "ownerNote": "Дневной лимит увеличен владельцем с $5 до $10 19.12.2026 в 15:56 VLAT"
    },
    "tokensByType": {
      "cache": {
        "label": "Чтение кэша",
        "tokens": 1155580672,
        "tokenSharePct": 98.833,
        "usd": 3.466742,
        "cny": 23.111613,
        "costSharePct": 45.834,
        "usdPerMillion": 0.003,
        "cnyPerMillion": 0.02
      },
      "miss": {
        "label": "Новый вход",
        "tokens": 9085704,
        "tokenSharePct": 0.777,
        "usd": 1.362856,
        "cny": 9.085704,
        "costSharePct": 18.018,
        "usdPerMillion": 0.15,
        "cnyPerMillion": 1.0
      },
      "output": {
        "label": "Выход модели",
        "tokens": 4556762,
        "tokenSharePct": 0.39,
        "usd": 2.734057,
        "cny": 18.227048,
        "costSharePct": 36.147,
        "usdPerMillion": 0.6,
        "cnyPerMillion": 4.0
      }
    },
    "costPerAddedFunctionUsd": 0.006261,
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
      "turn": 53,
      "calls": 110,
      "tools": 164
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
      "iso": "2026-12-19T17:18:57+10:00",
      "dateLabel": "19 дек · 17:18",
      "title": "Лимиты CNetProcess::SetProcess, четыре списка событий и stage 32",
      "text": "Счёт покрытия не изменился. Контрольная точка — stage 32. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N056",
      "iso": "2026-12-19T18:01:31+10:00",
      "dateLabel": "19 дек · 18:01",
      "title": "Реальный CNetSocket::SetSocket, InitAcceptSocket и stage 33",
      "text": "+7 полных функций. Контрольная точка — stage 33. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N057",
      "iso": "2026-12-19T18:12:03+10:00",
      "dateLabel": "19 дек · 18:12",
      "title": "NETBUFFER, AllocBuffer и stage 34",
      "text": "+4 полных функций. Контрольная точка — stage 34. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N058",
      "iso": "2026-12-19T18:15:58+10:00",
      "dateLabel": "19 дек · 18:15",
      "title": "McsRecv, key-check и stage 35",
      "text": "Счёт покрытия не изменился. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N059",
      "iso": "2026-12-19T18:19:58+10:00",
      "dateLabel": "19 дек · 18:19",
      "title": "Threadparameter и подготовка к потокам",
      "text": "+3 полных функций. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N060",
      "iso": "2026-12-19T18:24:26+10:00",
      "dateLabel": "19 дек · 18:24",
      "title": "FORCECLOSE, CNetFrameRate, CopyFront",
      "text": "+7 полных функций. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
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
