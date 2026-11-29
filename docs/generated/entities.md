<!-- AUTO-GENERATED. Источник: scripts/docs/generate.mjs. Не редактировать вручную. -->

# Сущности

> Сгенерировано из `src/entities/**/types.ts` и `src/entities/**/ui`.

### Album

Файл: `src/entities/album/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `id` | `string` | да |
| `groupId` | `string` | да |
| `name` | `string` | да |
| `coverImage` | `string` | да |
| `location` | `GroupLocation` | да |
| `photosCount` | `number` | да |
| `createdAt` | `string` | да |


### GroupLocation

Файл: `src/entities/group/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `lat` | `number` | да |
| `lng` | `number` | да |
| `address` | `string` | нет |


### GroupMember

Файл: `src/entities/group/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `id` | `string` | да |
| `name` | `string` | да |
| `avatar` | `string` | да |


### Group

Файл: `src/entities/group/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `id` | `string` | да |
| `name` | `string` | да |
| `coverImage` | `string` | да |
| `location` | `GroupLocation` | да |
| `members` | `GroupMember[]` | да |
| `albumsCount` | `number` | да |
| `photosCount` | `number` | да |


### PhotoThumb

Файл: `src/entities/photo/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `size` | `number` | да |
| `url` | `string` | да |


### Photo

Файл: `src/entities/photo/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `id` | `string` | да |
| `groupId` | `string` | да |
| `albumId` | `string` | да |
| `createdAt` | `string` | да |
| `url` | `string` | да |
| `width` | `number` | да |
| `height` | `number` | да |
| `thumbs` | `PhotoThumb[]` | да |
| `thumbhash` | `string \| null` | да |


### PhotoScope

Файл: `src/entities/photo/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `kind` | `"group" \| "album"` | да |
| `id` | `string` | да |


### PhotoMonth

Файл: `src/entities/photo/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `month` | `string` | да |
| `count` | `number` | да |


### PhotoSummary

Файл: `src/entities/photo/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `total` | `number` | да |
| `until` | `string` | да |
| `months` | `PhotoMonth[]` | да |


### PhotoPage

Файл: `src/entities/photo/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `items` | `Photo[]` | да |
| `total` | `number` | да |


### PhotoSection

Файл: `src/entities/photo/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `month` | `string` | да |
| `startIndex` | `number` | да |


### User

Файл: `src/entities/user/types.ts`

| Поле | Тип | Обязательное |
| --- | --- | --- |
| `id` | `string` | да |
| `email` | `string` | да |
| `name` | `string` | да |
| `createdAt` | `string` | да |

## UI сущностей

| Компонент | Файл |
| --- | --- |
| `AlbumCard` | `src/entities/album/ui/AlbumCard.tsx` |
| `AlbumCardSkeleton` | `src/entities/album/ui/AlbumCard.tsx` |
| `GroupCard` | `src/entities/group/ui/GroupCard.tsx` |
| `GroupCardSkeleton` | `src/entities/group/ui/GroupCard.tsx` |
| `GalleryScrubber` | `src/entities/photo/ui/GalleryScrubber.tsx` |
| `CELL_SIZES` | `src/entities/photo/ui/PhotoCell.tsx` |
| `PhotoCell` | `src/entities/photo/ui/PhotoCell.tsx` |
| `PhotoGallery` | `src/entities/photo/ui/PhotoGallery.tsx` |
| `VirtualPhotoGrid` | `src/entities/photo/ui/VirtualPhotoGrid.tsx` |

