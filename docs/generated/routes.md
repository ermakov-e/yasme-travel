<!-- AUTO-GENERATED. Источник: scripts/docs/generate.mjs. Не редактировать вручную. -->

# Маршруты

> Сгенерировано из `src/app/router.tsx`.

## Маршруты

| Path | Тип | Компонент | Гварды | Обёртки | Redirect |
| --- | --- | --- | --- | --- | --- |
| `/` | redirect | `Navigate` | — | — | `/auth` |
| `/auth` | page | `AuthPage` | GuestGuard | — | — |
| `/groups` | page | `GroupsPage` | AuthGuard | Layout | — |
| `/groups/:id` | page | `GroupPage` | AuthGuard | Layout | — |
| `/groups/:id/albums/:albumId` | page | `AlbumPage` | AuthGuard | Layout | — |
| `/friends` | page | `FriendsPage` | AuthGuard | Layout | — |
| `/settings` | page | `SettingsPage` | AuthGuard | Layout | — |

## Правила

- Новый маршрут добавляется только в `src/app/router.tsx`.
- Приватные страницы размещаются внутри `AuthGuard`, гостевые — внутри `GuestGuard`.
- После изменения маршрутов выполните `yarn docs`, чтобы обновить эту страницу.
- Навигационные ссылки без маршрута фиксируются в `architecture-check.md`.

