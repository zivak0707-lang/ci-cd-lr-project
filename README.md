# ci-cd-lr-project

Лабораторна робота: CI/CD з GitHub Actions для React + Vite.

## Stack
- React 19 + TypeScript
- Vite
- ESLint
- Vitest

## Scripts
- `npm run dev` — dev сервер
- `npm run build` — production build
- `npm run lint` — лінт
- `npm test` — тести
- `npm run preview` — превʼю прод-зборки

## CI/CD

У репозиторії налаштовано три workflow:

| Workflow | Тригер | Що робить |
|---|---|---|
| `ci.yml` | push, pull_request | lint + test + build |
| `release.yml` | push у `main` | створює тег, GitHub Release, оновлює README, тягне жарт |
| `deploy.yml` | push у `main` | білдить і деплоїть на GitHub Pages |

- Версія формується як `v1.0.<github.run_number>` (монотонно зростає).
- Жарт автоматично береться з [Chuck Norris API](https://api.chucknorris.io/).
- Назва PR підтягується через `gh api .../pulls`; для прямого push у main — fallback на першу лінію commit message.

## Live demo

👉 https://zivak0707-lang.github.io/ci-cd-lr-project/

<!-- LATEST_RELEASE_START -->
## Latest Release Info
- Version: v1.0.1
- PR Title:  Add CI/CD pipeline with GitHub Actions
- Chuck Norris Joke: Chuck Norris knows how many licks it takes to get to the center of a tootsie roll pop.
<!-- LATEST_RELEASE_END -->
