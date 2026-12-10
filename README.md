# 🎸 Berrante Beats

---

## 🗃️ Estrutura final esperada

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


# 🤝 Definição das responsabilidades


*server.js* — ponto de entrada da aplicação. É aqui que criamos o app Express, aplicamos os middlewares globais e ligamos as rotas ao servidor.

*models/* — representa a camada de dados, ou seja, a estrutura das entidades da aplicação.Neste tópico, o model também guarda o nosso "banco de dados falso" em memória.

*controllers/* — concentra a lógica de cada operação (listar, buscar, criar, atualizar, remover). Um
controller é um conjunto de funções que recebem a requisição (req) e a resposta (res)e decidem o que fazer com elas, sem se preocupar com qual URL ou verbo HTTP disparou aquelafunção.

*routes/* — define quais URLs e verbos HTTP existem e qual função do controller cada um devechamar. Uma
rota é justamente essa associação entre um endpoint (verbo + caminho) e a função que deve tratá-lo.

*middlewares/* — funções reutilizáveis que são executadas antes do controller, geralmente paravalidar, transformar ou barrar uma requisição.


---


### Por que separar rotas de controllers?

Num projeto pequeno parece um passo a mais, mas o benefício aparece quando a API cresce:
as **rotas** descrevem *o que existe e para onde vai*, e os **controllers** descrevem *como*
cada operação é executada. Isso facilita encontrar o código, reaproveitar a lógica e testar
cada camada de forma isolada. E quando o banco real entrar (Tópico 06), só o model muda.

---

## ▶️ Como rodar

```powershell
npm install
npm start
```

A API sobe em `http://localhost:45678`.


Os dados ficam em um banco SQLite em `db/berrante-beats.db`, criado automaticamente na primeira execução (o arquivo não vai para o git).

Para usar outra porta: `PORT=3000 npm run dev`


---


## 📡 Endpoints — v0.1.0

Base: `http://localhost:45678`. Os dados ficam em memória e voltam ao original quando
o servidor reinicia.

### Músicas — `/songs`
| Método | URL | Corpo | Respostas |
|---|---|---|---|
| GET | `/songs` | — | 200 |
| GET | `/songs/:id` | — | 200 · 400 id inválido · 404 |
| POST | `/songs` | `{ id, title, artists, albumId, favorite }` | 200 |
| PUT | `/songs/:id` | qualquer campo, exceto `id` | 200 · 400 · 404 |
| DELETE | `/songs/:id` | — | 200 · 400 · 404 |

### Álbuns — `/albums`
| Método | URL | Corpo | Respostas |
|---|---|---|---|
| GET | `/albums` | — | 200 |
| GET | `/albums/:id` | — | 200 · 400 id inválido · 404 |
| POST | `/albums` | `{ id, name, artists, year }` | 200 |
| PUT | `/albums/:id` | qualquer campo, exceto `id` | 200 · 400 · 404 |
| DELETE | `/albums/:id` | — | 200 · 400 · 404 |

Exemplos prontos de cada requisição estão em `requests.http` (extensão REST Client).
