# 🎧 Berrante Beats

---

## Estrutura final esperada

```
berrante-beats-api/
├── server.js
├── package.json
├── .env / .env.example
├── requests.http
├── docs/                 resumos, questões e exercícios dos tópicos
├── estudos/              scripts soltos do Tópico 03 (Promises, fetch)
├── schemas/              JSON Schemas (Tópico 02)
├── client-oauth/         front Parcel do Tópico 09
└── src/
    ├── config/database.js
    ├── models/           index.js, song, album, playlist, lyrics, user
    ├── controllers/      song, album, playlist, auth
    ├── routes/           song, album, playlist, auth
    ├── middlewares/      validateId, auth, validateSchema, errorHandler, rateLimit...
    └── services/         github.service.js
```


---
