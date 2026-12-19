// Сгенерировано build_snapshot.py. Не редактируйте вручную.
window.INVESTOR_DATA = {
  "schema": "rf.investor.snapshot/1",
  "generatedAt": "2026-12-19T21:34:26+10:00",
  "tokensAsOf": "2026-12-19T21:34:26+10:00",
  "progressAsOf": "2026-12-19T21:33:50+10:00",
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
    "full": 1715,
    "scopeTotal": 12116,
    "percent": 14.1548,
    "partial": 8,
    "zrBind": 1723,
    "inheritedAtStart": 47,
    "addedInSession": 1668,
    "targetPercent": 15,
    "targetFunctions": 1818,
    "remainingToTarget": 103,
    "iterationsDone": 98,
    "documentedAt": "2026-12-19T21:33:50+10:00",
    "source": "ZoneServer/docs/STATUS.md — N098; evidence/n098-dynamic-protocol-size-methods-2026-12-19.json",
    "evidenceFile": "ZoneServer/docs/evidence/n098-dynamic-protocol-size-methods-2026-12-19.json",
    "lastStepTag": "N098",
    "iterationRange": "N001–N098",
    "current": {
      "phase": "V1 — Старт",
      "stage": 36,
      "label": "NetworkInit · stage 36",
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
      "tokens": 1463244654,
      "calls": 6013,
      "tools": 7377,
      "turns": 53,
      "usd": 8.897985,
      "cny": 59.319901
    },
    "day": {
      "date": "2026-12-19",
      "tokens": 1060786824,
      "calls": 4170,
      "tools": 5111,
      "usd": 6.27953,
      "cny": 41.863522
    },
    "budget": {
      "dailyUsd": 10.0,
      "usedUsd": 6.27953,
      "usedPct": 62.795,
      "remainingUsd": 3.72047,
      "ownerNote": "Дневной лимит увеличен владельцем с $5 до $10 19.12.2026 в 15:56 VLAT"
    },
    "tokensByType": {
      "cache": {
        "label": "Чтение кэша",
        "tokens": 1448448128,
        "tokenSharePct": 98.989,
        "usd": 4.345344,
        "cny": 28.968963,
        "costSharePct": 48.835,
        "usdPerMillion": 0.003,
        "cnyPerMillion": 0.02
      },
      "miss": {
        "label": "Новый вход",
        "tokens": 9611722,
        "tokenSharePct": 0.657,
        "usd": 1.441758,
        "cny": 9.611722,
        "costSharePct": 16.203,
        "usdPerMillion": 0.15,
        "cnyPerMillion": 1.0
      },
      "output": {
        "label": "Выход модели",
        "tokens": 5184804,
        "tokenSharePct": 0.354,
        "usd": 3.110882,
        "cny": 20.739216,
        "costSharePct": 34.962,
        "usdPerMillion": 0.6,
        "cnyPerMillion": 4.0
      }
    },
    "costPerAddedFunctionUsd": 0.005335,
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
      "calls": 738,
      "tools": 862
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
      "iso": "2026-12-19T18:47:30+10:00",
      "dateLabel": "19 дек · 18:47",
      "title": "PushAnsyncConnect, log flags, socket close lifecycle",
      "text": "+7 полных функций. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N066",
      "iso": "2026-12-19T18:51:07+10:00",
      "dateLabel": "19 дек · 18:51",
      "title": "CNetProcess::Release и close-socket API",
      "text": "+3 полных функций. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N067",
      "iso": "2026-12-19T18:58:56+10:00",
      "dateLabel": "19 дек · 18:58",
      "title": "Полный SetProcess, потоки и stage 36 (T1 switch)",
      "text": "Счёт покрытия не изменился. Контрольная точка — stage 35. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N068",
      "iso": "2026-12-19T19:02:57+10:00",
      "dateLabel": "19 дек · 19:02",
      "title": "T1 RAII Release и живой stage 36",
      "text": "Счёт покрытия не изменился. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N069",
      "iso": "2026-12-19T19:08:55+10:00",
      "dateLabel": "19 дек · 19:08",
      "title": "Живой loopback probe через 50 потоков stage 36",
      "text": "Счёт покрытия не изменился. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N070",
      "iso": "2026-12-19T19:12:09+10:00",
      "dateLabel": "19 дек · 19:12",
      "title": "Критические секции списков NetProcessT1",
      "text": "Счёт покрытия не изменился. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N071",
      "iso": "2026-12-19T19:19:32+10:00",
      "dateLabel": "19 дек · 19:19",
      "title": "Helper-методы списка и CNetSocket::AcceptClient",
      "text": "+5 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N072",
      "iso": "2026-12-19T19:24:28+10:00",
      "dateLabel": "19 дек · 19:24",
      "title": "FindEmptySocket, GetIPAddress, AcceptServer,",
      "text": "+4 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N073",
      "iso": "2026-12-19T19:29:14+10:00",
      "dateLabel": "19 дек · 19:29",
      "title": "WtCloseClient, Receipt, OnLoopReceipt",
      "text": "+3 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N074",
      "iso": "2026-12-19T19:40:16+10:00",
      "dateLabel": "19 дек · 19:40",
      "title": "CountingTimer, IP/key/recv-break, CompleteAnsyncConnect",
      "text": "+5 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N075",
      "iso": "2026-12-19T19:45:55+10:00",
      "dateLabel": "19 дек · 19:45",
      "title": "ForceCloseLoop, ExpulsionSocket, CkeckKeyCertifyDeley",
      "text": "+3 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N076",
      "iso": "2026-12-19T19:49:50+10:00",
      "dateLabel": "19 дек · 19:49",
      "title": "CalcCodeKey и size() протокольных структур",
      "text": "+3 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N077",
      "iso": "2026-12-19T19:54:37+10:00",
      "dateLabel": "19 дек · 19:54",
      "title": "CloseAll, context handles, key-check lists",
      "text": "+5 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N078",
      "iso": "2026-12-19T19:59:03+10:00",
      "dateLabel": "19 дек · 19:59",
      "title": "NETBUFFER::GetPopPoint и блокеры recv-пути",
      "text": "+1 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N079",
      "iso": "2026-12-19T20:03:35+10:00",
      "dateLabel": "19 дек · 20:03",
      "title": "CNetWorking::OnLoopReceipt, GetSocket, GetCheckRecvTime,",
      "text": "+4 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N080",
      "iso": "2026-12-19T20:07:26+10:00",
      "dateLabel": "19 дек · 20:07",
      "title": "CNetSocket::GetSocketIPAddress, PushIPCheckList",
      "text": "+2 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N081",
      "iso": "2026-12-19T20:14:49+10:00",
      "dateLabel": "19 дек · 20:14",
      "title": "Hex-конвертеры netutil и устойчивый join beginthread",
      "text": "+4 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N082",
      "iso": "2026-12-19T20:19:43+10:00",
      "dateLabel": "19 дек · 20:19",
      "title": "GetIPAddress overloads, IPConvertingStringToByte, tcscmp",
      "text": "+4 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N083",
      "iso": "2026-12-19T20:27:11+10:00",
      "dateLabel": "19 дек · 20:27",
      "title": "NetTrace, GetNumAllFile",
      "text": "+2 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N084",
      "iso": "2026-12-19T20:30:14+10:00",
      "dateLabel": "19 дек · 20:30",
      "title": "GetAddrString, GetSocketName",
      "text": "+2 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N085",
      "iso": "2026-12-19T20:33:45+10:00",
      "dateLabel": "19 дек · 20:33",
      "title": "FindAllFile, AddEnvVariable",
      "text": "+2 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N086",
      "iso": "2026-12-19T20:38:31+10:00",
      "dateLabel": "19 дек · 20:38",
      "title": "CNetSocket::CNetSocket и ~CNetSocket (рубеж 11%)",
      "text": "+2 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N087",
      "iso": "2026-12-19T20:41:41+10:00",
      "dateLabel": "19 дек · 20:41",
      "title": "GetMacAddrString (Netbios)",
      "text": "+1 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N089",
      "iso": "2026-12-19T20:46:09+10:00",
      "dateLabel": "19 дек · 20:46",
      "title": "CNetProcess::CNetProcess",
      "text": "+1 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N090",
      "iso": "2026-12-19T20:54:31+10:00",
      "dateLabel": "19 дек · 20:54",
      "title": "23 малых getter/setter через PDB-offset",
      "text": "+23 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N091",
      "iso": "2026-12-19T20:58:56+10:00",
      "dateLabel": "19 дек · 20:58",
      "title": "Вторая партия leaf getter/setter (35 функций)",
      "text": "+35 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N092",
      "iso": "2026-12-19T21:05:08+10:00",
      "dateLabel": "19 дек · 21:05",
      "title": "CPlayer::GetObjRace и исправление дубликатов якорей",
      "text": "+1 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N093",
      "iso": "2026-12-19T21:09:09+10:00",
      "dateLabel": "19 дек · 21:09",
      "title": "CUserDB update-методы и малые CPlayer/CPlayerDB helpers (22 функции)",
      "text": "+22 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N094",
      "iso": "2026-12-19T21:14:21+10:00",
      "dateLabel": "19 дек · 21:14",
      "title": "Четвёртая партия leaf (28 функций)",
      "text": "+28 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N095",
      "iso": "2026-12-19T21:21:02+10:00",
      "dateLabel": "19 дек · 21:21",
      "title": "Helper-зависимости и return-post (рубеж 12%)",
      "text": "+10 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N096",
      "iso": "2026-12-19T21:25:28+10:00",
      "dateLabel": "19 дек · 21:25",
      "title": "Пятая партия leaf (20 функций)",
      "text": "+20 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N097",
      "iso": "2026-12-19T21:29:15+10:00",
      "dateLabel": "19 дек · 21:29",
      "title": "201 константный ::size() протокольных структур",
      "text": "+201 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
      "metric": "подтверждено evidence"
    },
    {
      "tag": "N098",
      "iso": "2026-12-19T21:33:50+10:00",
      "dateLabel": "19 дек · 21:33",
      "title": "40 динамических ::size() протокольных структур",
      "text": "+40 полных функций. Гейт 15/15 в Release и 15/15 в Debug. Сервер пока нерабочий.",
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
