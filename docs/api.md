# API и контракты

Как устроены запросы к данным, моки и переменные окружения. Актуальный список эндпоинтов — [generated/api.md](generated/api.md).

## Клиенты

### Бизнес-API

`src/shared/api/apiSlice.ts` — единый RTK Query-клиент.

- `baseUrl`: `import.meta.env.VITE_API_BASE_URL || "/api"`.
- Авторизация: заголовок `Authorization: Bearer <token>` из `localStorage` (сейчас не используется, см. [auth-002](specs/auth/002-session-persistence.md)).
- Теги кеша: `Auth`, `User`, `Group`, `Album`, `Location`, `Photo`.

Эндпоинты фич добавляются через `api.injectEndpoints`:

| Фича | Эндпоинты |
|---|---|
| `features/groups` | `getGroups`, `getGroup`, `getFriends`, `createGroup` |
| `features/albums` | `getAlbums`, `getAlbum`, `createAlbum` |
| `features/photos` | `getPhotoSummary`, `getPhotoPage`, `getRecentPhotos`, `uploadPhoto`; хуки `usePhotoFeed`, `usePrefetchPhotoFeed` |

### Геокодер

`features/autocomplete-address/apiSlice.ts` — отдельный клиент:

- `baseUrl`: `https://geocode-maps.yandex.ru/1.x/`.
- `searchAddress(query)` — подсказки адреса.
- `reverseGeocode({ lat, lng })` — адрес по координатам.
- Ключ: `VITE_YANDEX_MAPS_API_KEY` (передаётся в query-параметрах).

## Контракты

Доменные типы — в `src/entities`:

| Тип | Поля |
|---|---|
| `Group` | `id`, `name`, `coverImage`, `location`, `members`, `albumsCount`, `photosCount` |
| `GroupLocation` | `lat`, `lng`, `address?` |
| `GroupMember` | `id`, `name`, `avatar` |
| `User` | `id`, `email`, `name`, `createdAt` |
| `Album` | `id`, `groupId`, `name`, `coverImage`, `location`, `photosCount`, `createdAt` |
| `Photo` | `id`, `groupId`, `albumId`, `createdAt`, `url`, `width`, `height`, `thumbs`, `thumbhash` |
| `PhotoThumb` | `size`, `url` — квадратная миниатюра |
| `PhotoSummary` | `total`, `until`, `months[]` (`month`, `count`) |
| `PhotoPage` | `items`, `total` |

Полная расшифровка — [generated/entities.md](generated/entities.md).

### Создание группы

```ts
interface CreateGroupPayload {
  name: string;
  location: GroupLocation;
  memberIds: string[];
}
```

Ответ — созданная `Group`, статус `201`.

### Группа, альбомы и фото

| Метод | URL | Тело | Ответ |
|---|---|---|---|
| `GET` | `/groups/:id` | — | `Group` / `404 { message }` |
| `GET` | `/groups/:id/albums` | — | `Album[]`, новые первыми |
| `POST` | `/groups/:id/albums` | multipart: `name`, `lat`, `lng`, `address?`, `cover` | `Album`, `201` |
| `GET` | `/albums/:albumId` | — | `Album` / `404 { message }` |
| `GET` | `/groups/:id/photos/summary`, `/albums/:albumId/photos/summary` | — | `PhotoSummary`: число фото, снимок `until`, месяцы |
| `GET` | `/groups/:id/photos`, `/albums/:albumId/photos` | query: `offset`, `limit` (≤ 500), `until` | `PhotoPage` — страница снимка, `createdAt desc, id desc` |
| `GET` | те же | query: `after` | `PhotoPage` — фото новее `after` |
| `POST` | `/albums/:albumId/photos` | multipart: `file` (один файл) | `Photo`, `201` |

Кеш-заголовки (обязательны для бэкенда): страница снимка с `until` — `private, max-age=31536000, immutable`; сводка и `after` — `private, no-cache`; `POST` — `no-store`; миниатюры и оригиналы — `public, max-age=31536000, immutable` по неизменяемым URL. Мок отдаёт те же заголовки, но MSW-ответы браузер не кеширует — это видно только с настоящим бэкендом.

Подробности — [photos-002](specs/photos/002-albums-gallery.md), постраничная загрузка и миниатюры — [photos-003](specs/photos/003-gallery-scale.md) и [ADR-0006](decisions/0006-gallery-at-scale.md).

## Моки (MSW)

Моки работают **только в dev** (`import.meta.env.DEV`) и перехватывают запросы к `VITE_API_BASE_URL`.

Файлы:

- `src/shared/mocks/browser.ts` — инициализация worker.
- `src/shared/mocks/handlers/groups.ts` — обработчики групп и друзей.
- `src/shared/mocks/handlers/albums.ts` — обработчики альбомов и фото.

Поведение:

- Данные хранятся в памяти модуля и сбрасываются при перезагрузке страницы.
- Задержки имитируют сеть: 300–800 мс.
- `POST /groups` добавляет группу в массив и возвращает `201`.
- `POST /groups/:id/albums` и `POST /albums/:albumId/photos` принимают multipart, файлы отдаются как `blob:`-URL (`URL.createObjectURL`). Загрузка фото — 1000–2000 мс; мок делает миниатюры 200/400 px (WebP через canvas) и считает ThumbHash, как будет делать бэкенд.
- Фото хранятся в `photoStore.ts` (2100 у «Похода в горы», 60 у «Байкала»), обработчики — в `photos.ts`.
- Неизвестные запросы пропускаются (`onUnhandledRequest: "bypass"`), поэтому геокодер ходит в реальный Яндекс.

### Добавление эндпоинта

1. Определить тип в `entities` (если он доменный) или в фиче.
2. Добавить endpoint в `*apiSlice.ts` фичи с тегами.
3. Экспортировать хук из `index.ts` фичи.
4. Добавить MSW-обработчик в `shared/mocks/handlers`.
5. Обновить спеку и выполнить `yarn docs`.
6. Проверить `yarn docs:check`.

## Переменные окружения

| Переменная | Назначение | Обязательна |
|---|---|---|
| `VITE_API_BASE_URL` | база бизнес-API | нет, по умолчанию `/api` |
| `VITE_YANDEX_MAPS_API_KEY` | ключ Яндекс-геокодера | да для автодополнения адреса |

`.env` в репозиторий не коммитится. Шаблон — [`.env.example`](../.env.example).

> Ключ Яндекс-геокодера попадает в браузер. Для продакшена его нужно ограничить по HTTP Referer в кабинете Яндекс.Карт или проксировать запросы через бэкенд.

## Ошибки и загрузка

- Компоненты используют состояния хуков RTK Query: `isLoading`, `isFetching`, `isError`, `error`.
- Для отображения загрузки есть `shared/ui/Loading`, для ошибок — `shared/ui/Error`.
- Глобального перехватчика ошибок нет: каждая страница обрабатывает `isError` сама.
- При добавлении нового экрана предусмотрите состояния: loading, error, empty.

## Безопасность

- Не храните токены в коде и не коммитьте `.env`.
- Не логируйте payload-ы с персональными данными.
- Внешние URL (обложки групп в моках) — только для dev-данных.
