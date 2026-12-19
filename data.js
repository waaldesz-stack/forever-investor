// Сгенерировано build_snapshot.py. Не редактируйте вручную.
window.INVESTOR_DATA = {
  "schema": "rf.investor.snapshot/1",
  "generatedAt": "2026-12-19T18:48:17+10:00",
  "tokensAsOf": "2026-12-19T18:48:17+10:00",
  "progressAsOf": "2026-12-19T18:47:40+10:00",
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
    "full": 1279,
    "scopeTotal": 12116,
    "percent": 10.5563,
    "partial": 8,
    "zrBind": 1287,
    "inheritedAtStart": 47,
    "addedInSession": 1232,
    "targetPercent": 15,
    "targetFunctions": 1818,
    "remainingToTarget": 539,
    "iterationsDone": 65,
    "documentedAt": "2026-12-19T18:47:40+10:00",
    "source": "ZoneServer/docs/STATUS.md — N065; evidence/n065-async-push-log-flags-close-lifecycle-2026-12-19.json",
    "evidenceFile": "ZoneServer/docs/evidence/n065-async-push-log-flags-close-lifecycle-2026-12-19.json",
    "lastStepTag": "N065",
    "iterationRange": "N001–N065",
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
      "tokens": 1201096289,
      "calls": 5473,
      "tools": 6781,
      "turns": 53,
      "usd": 7.736434,
      "cny": 51.576228
    },
    "day": {
      "date": "2026-12-19",
      "tokens": 798638459,
      "calls": 3630,
      "tools": 4515,
      "usd": 5.117979,
      "cny": 34.119849
    },
    "budget": {
      "dailyUsd": 10.0,
      "usedUsd": 5.117979,
      "usedPct": 51.18,
      "remainingUsd": 4.882021,
      "ownerNote": "Дневной лимит увеличен владельцем с $5 до $10 19.12.2026 в 15:56 VLAT"
    },
    "tokensByType": {
      "cache": {
        "label": "Чтение кэша",
        "tokens": 1187287040,
        "tokenSharePct": 98.85,
        "usd": 3.561861,
        "cny": 23.745741,
        "costSharePct": 46.04,
        "usdPerMillion": 0.003,
        "cnyPerMillion": 0.02
      },
      "miss": {
        "label": "Новый вход",
        "tokens": 9135503,
        "tokenSharePct": 0.761,
        "usd": 1.370325,
        "cny": 9.135503,
        "costSharePct": 17.713,
        "usdPerMillion": 0.15,
        "cnyPerMillion": 1.0
      },
      "output": {
        "label": "Выход модели",
        "tokens": 4673746,
        "tokenSharePct": 0.389,
        "usd": 2.804248,
        "cny": 18.694984,
        "costSharePct": 36.247,
        "usdPerMillion": 0.6,
        "cnyPerMillion": 4.0
      }
    },
    "costPerAddedFunctionUsd": 0.00628,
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
      "calls": 198,
      "tools": 266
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
      "iso": "2026-12-19T18:24:08+10:00",
      "dateLabel": "19 дек · 18:24",
      "title": "FORCECLOSE, CNetFrameRate, CopyFront",
      "text": "+7 полных функций. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N061",
      "iso": "2026-12-19T18:29:31+10:00",
      "dateLabel": "19 дек · 18:29",
      "title": "Buffer helpers, socket I/O, PushCloseNode",
      "text": "+11 полных функций. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N062",
      "iso": "2026-12-19T18:36:36+10:00",
      "dateLabel": "19 дек · 18:36",
      "title": "SendLoop, точные строки логов",
      "text": "+1 полных функций. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N063",
      "iso": "2026-12-19T18:39:57+10:00",
      "dateLabel": "19 дек · 18:39",
      "title": "AcceptThread и NetEventThread",
      "text": "+2 полных функций. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N064",
      "iso": "2026-12-19T18:43:19+10:00",
      "dateLabel": "19 дек · 18:43",
      "title": "RecvThread, SendThread, ConnectThread",
      "text": "+3 полных функций. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N065",
      "iso": "2026-12-19T18:47:40+10:00",
      "dateLabel": "19 дек · 18:47",
      "title": "PushAnsyncConnect, log flags, socket close lifecycle",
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
