---
id: auth-003
title: Фон экрана входа «Emerald Lens»
status: approved
layer: shared
areas: [auth]
extends: []
supersedes: []
files:
  - src/pages/AuthPage/
  - src/app/styles/theme.ts
  - src/shared/ui/index.ts
planned:
  - src/shared/ui/AuraBackground/
tests: []
created: 2026-11-29
updated: 2026-11-29
---

# auth-003 — Фон экрана входа «Emerald Lens»

## Контекст

Экран входа (`/auth`) сейчас на точечном узоре поверх `background.default`. Нужен атмосферный градиент «Emerald Lens» (Aura, категория glass, тёмный изумрудный): четыре слоя с `mix-blend-mode` поверх базового `#faf8f2`. Первый вариант, «Frosted Mint» (светлый мятный), отклонён при приёмке.

## Требования

- Компонент `shared/ui/AuraBackground` — переиспользуемый фон, контент передаётся как `children`.
- Параметры градиента — в теме: `theme.aura.emeraldLens` (базовый цвет, 4 слоя: фон, режим наложения, размытие для мобильного и десктопа).
- Слои: 1 — линейный тёмно-изумрудный, `normal`, без размытия; 2 — радиальный, `multiply`, 138 / 198px; 3 — радиальный, `multiply`, 125 / 180px; 4 — линейный блик, `multiply`, 25 / 36px. Десктопное размытие — от брейкпоинта `md`.
- Базовый цвет `#faf8f2` — на обёртке страницы, а не на контейнере слоёв: режимы наложения смешиваются с тем, что под контейнером. `body` не меняется (там фон всего приложения).
- Контейнер слоёв: `position: relative`, `overflow: hidden`, `min-height: 100vh`, без фона.
- Слои: `position: absolute; inset: 0`, `pointer-events: none`, `aria-hidden`, `transform: translateZ(0)` и `will-change: transform` (GPU).
- Контент — в обёртке `position: relative; z-index: 1` поверх слоёв.
- Экран входа использует `AuraBackground`, точечный узор убран; форма и тексты не меняются.

## Сценарии приёмки

1. Открыть `/auth` на мобильной ширине → тёмный изумрудный атмосферный фон, белая карточка входа поверх, поля кликаются.
2. Ширина ≥ 960px → размытие пятен заметно мягче (десктопные значения).
3. Прокрутка и ресайз не вызывают артефактов; фон не перекрывает форму.
4. Остальные экраны (`/groups` и далее) — без изменений.

## FSD

- `shared/ui/AuraBackground` — UI без логики, стили только из темы.
- `app/styles/theme` — токены `aura`.
- `pages/AuthPage` — использование.

## Файлы

Существующие — в `files`, новые — в `planned`.

## Проверка

- `npx tsc --noEmit`
- `yarn lint`
- `yarn docs` и `yarn docs:check`
- Сценарии 1–4 вручную.

## Открытые вопросы

- Использовать ли тот же фон на других экранах (например, пустые состояния) — не решено.

## Ссылки

- [Мок-авторизация](001-mock-auth.md)
