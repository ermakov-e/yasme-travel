<!-- AUTO-GENERATED. Источник: scripts/docs/generate.mjs. Не редактировать вручную. -->

# API и моки

> Сгенерировано из `*apiSlice.ts` и `src/shared/mocks/handlers`.

## Клиенты RTK Query

| API | reducerPath | baseUrl | Файл |
| --- | --- | --- | --- |
| `injected` | `—` | `—` | `src/features/albums/apiSlice.ts` |
| `autocompleteApi` | `autocompleteApi` | `https://geocode-maps.yandex.ru/1.x/` | `src/features/autocomplete-address/apiSlice.ts` |
| `injected` | `—` | `—` | `src/features/groups/apiSlice.ts` |
| `injected` | `—` | `—` | `src/features/photos/apiSlice.ts` |
| `api` | `api` | `import.meta.env.VITE_API_BASE_URL \|\| '/api'` | `src/shared/api/apiSlice.ts` |

## Эндпоинты

| API | Endpoint | Тип | HTTP | URL | Теги |
| --- | --- | --- | --- | --- | --- |
| `injected` | `getAlbums` | query | GET | `—` | — |
| `injected` | `getAlbum` | query | GET | `—` | — |
| `injected` | `createAlbum` | mutation | POST | `—` | — |
| `autocompleteApi` | `searchAddress` | query | GET | `https://geocode-maps.yandex.ru/1.x/` | providesTags: AddressSuggestions |
| `autocompleteApi` | `reverseGeocode` | query | GET | `https://geocode-maps.yandex.ru/1.x/` | — |
| `injected` | `getGroups` | query | GET | `/groups` | providesTags: Group |
| `injected` | `getGroup` | query | GET | `—` | — |
| `injected` | `getFriends` | query | GET | `/friends` | providesTags: User |
| `injected` | `createGroup` | mutation | POST | `/groups` | invalidatesTags: Group |
| `injected` | `getPhotoSummary` | query | GET | `—` | — |
| `injected` | `getPhotoPage` | query | GET | `—` | — |
| `injected` | `getRecentPhotos` | query | GET | `—` | — |
| `injected` | `uploadPhoto` | mutation | POST | `—` | — |

## MSW-обработчики

| Метод | URL | Задержка, мс | Статус | Файл |
| --- | --- | --- | --- | --- |
| GET | `${BASE_URL}/groups/:id/albums` | 500 | 200 | `src/shared/mocks/handlers/albums.ts` |
| POST | `${BASE_URL}/groups/:id/albums` | 800 | 400 | `src/shared/mocks/handlers/albums.ts` |
| GET | `${BASE_URL}/albums/:albumId` | 300 | 404 | `src/shared/mocks/handlers/albums.ts` |
| GET | `${BASE_URL}/groups` | 500 | 200 | `src/shared/mocks/handlers/groups.ts` |
| GET | `${BASE_URL}/groups/:id` | 400 | 404 | `src/shared/mocks/handlers/groups.ts` |
| GET | `${BASE_URL}/friends` | 300 | 200 | `src/shared/mocks/handlers/groups.ts` |
| POST | `${BASE_URL}/groups` | 800 | 201 | `src/shared/mocks/handlers/groups.ts` |
| GET | `${BASE_URL}/groups/:id/photos/summary` | 250 | 200 | `src/shared/mocks/handlers/photos.ts` |
| GET | `${BASE_URL}/albums/:albumId/photos/summary` | 250 | 200 | `src/shared/mocks/handlers/photos.ts` |
| GET | `${BASE_URL}/groups/:id/photos` | 350 | 200 | `src/shared/mocks/handlers/photos.ts` |
| GET | `${BASE_URL}/albums/:albumId/photos` | 350 | 200 | `src/shared/mocks/handlers/photos.ts` |
| POST | `${BASE_URL}/albums/:albumId/photos` | — | 404 | `src/shared/mocks/handlers/photos.ts` |

## Переменные окружения

| Переменная | Где используется |
| --- | --- |
| `DEV` | `src/main.tsx` |
| `VITE_API_BASE_URL` | `src/shared/api/apiSlice.ts`<br>`src/shared/mocks/handlers/albums.ts`<br>`src/shared/mocks/handlers/groups.ts`<br>`src/shared/mocks/handlers/photos.ts` |
| `VITE_YANDEX_MAPS_API_KEY` | `src/features/autocomplete-address/apiSlice.ts` |

> `.env` не хранится в репозитории. Для локального запуска создайте файл по образцу `.env.example` (если он появится) и не коммитьте секреты.

