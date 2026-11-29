<!-- AUTO-GENERATED. Источник: scripts/docs/generate.mjs. Не редактировать вручную. -->

# Структура `src` (FSD)

> Сгенерировано обходом каталога `src`.

## Дерево

```text
src/
- app/
  - hooks.ts
  - layouts/
    - BottomNavigation/
      - BottomNavigation.tsx
      - index.ts
    - Layout/
      - index.ts
      - Layout.tsx
  - providers/
    - AuthGuard.tsx
    - GuestGuard.tsx
    - index.ts
  - router.tsx
  - store.ts
  - styles/
    - index.ts
    - styled.d.ts
    - theme.ts
- entities/
  - album/
    - index.ts
    - types.ts
    - ui/
      - AlbumCard.tsx
      - index.ts
  - group/
    - index.ts
    - lib/
      - countSharedGroups.ts
    - types.ts
    - ui/
      - GroupCard.tsx
      - index.ts
  - index.ts
  - photo/
    - index.ts
    - lib/
      - findScrollParent.ts
      - formatPhotoDate.ts
      - thumbs.ts
      - useIsStuck.ts
    - types.ts
    - ui/
      - GalleryScrubber.tsx
      - PhotoCell.tsx
      - PhotoGallery.tsx
      - VirtualPhotoGrid.tsx
  - user/
    - types.ts
- features/
  - albums/
    - apiSlice.ts
    - index.ts
  - auth/
    - authSlice.ts
    - index.ts
  - autocomplete-address/
    - apiSlice.ts
    - index.ts
    - types.ts
  - groups/
    - apiSlice.ts
    - index.ts
    - types.ts
  - map/
    - index.ts
  - photos/
    - apiSlice.ts
    - index.ts
    - model/
      - usePhotoFeed.ts
      - usePrefetchPhotoFeed.ts
      - useUploadPhotos.ts
  - ui/
    - index.ts
    - ModalProvider.tsx
    - modalSlice.ts
- index.css
- main.tsx
- pages/
  - AlbumPage/
    - AlbumPage.tsx
    - index.ts
  - AuthPage/
    - AuthPage.tsx
    - index.ts
  - FriendsPage/
    - FriendsPage.tsx
    - index.ts
  - GroupPage/
    - GroupPage.tsx
    - index.ts
  - GroupsPage/
    - GroupsPage.tsx
    - index.ts
  - SettingsPage/
    - index.ts
    - SettingsPage.tsx
- shared/
  - api/
    - apiSlice.ts
  - hooks/
    - index.ts
    - useDebounce.ts
    - useFilePicker.tsx
  - lib/
    - index.ts
    - pluralize.ts
  - mocks/
    - browser.ts
    - handlers/
      - albums.ts
      - groups.ts
      - index.ts
      - photos.ts
      - photoStore.ts
    - index.ts
  - types/
    - index.ts
  - ui/
    - AddIconButton/
      - AddIconButton.tsx
      - index.ts
    - AuraBackground/
      - AuraBackground.tsx
      - index.ts
    - AutocompleteAddress/
      - AutocompleteAddress.tsx
      - index.ts
      - types.ts
    - Button/
      - Button.tsx
      - index.ts
    - Card/
      - Card.tsx
      - index.ts
    - Error/
      - Error.tsx
    - glass.ts
    - ImageUploader/
      - ImageUploader.tsx
      - index.ts
      - types.ts
    - index.ts
    - Input/
      - index.ts
      - Input.tsx
    - Loading/
      - Loading.tsx
    - LocationPicker/
      - index.ts
      - LocationPicker.tsx
    - MapView/
      - index.ts
      - MapView.tsx
    - modal/
      - index.ts
      - Modal.tsx
    - PageTitle/
      - index.ts
      - PageTitle.tsx
    - SkeletonAvatar/
      - index.ts
      - SkeletonAvatar.tsx
    - SkeletonImage/
      - index.ts
      - SkeletonImage.tsx
    - WizardActions/
      - index.ts
      - WizardActions.tsx
    - WizardHeader/
      - index.ts
      - WizardHeader.tsx
- widgets/
  - add-album-modal/
    - AddAlbumModal.tsx
    - index.ts
    - model/
      - form.ts
    - steps/
      - StepAlbumInfo.tsx
      - StepAlbumLocation.tsx
      - StepAlbumPhotos.tsx
  - albums-carousel/
    - AlbumsCarousel.tsx
    - index.ts
  - create-group-modal/
    - CreateGroupModal.tsx
    - index.ts
    - steps/
      - StepBasicInfo.tsx
      - StepLocation.tsx
      - StepMembers.tsx
    - types.ts
    - validation.ts
  - group-header/
    - GroupHeader.tsx
    - index.ts
  - group-map/
    - GroupMap.tsx
    - index.ts
  - groups-list/
    - GroupsList.tsx
    - index.ts
  - Map/
    - index.ts
    - Map.tsx
```

## Файлы по слоям

| Слой | Файлов TS/TSX |
| --- | --- |
| `app` | 14 |
| `pages` | 12 |
| `widgets` | 23 |
| `features` | 19 |
| `entities` | 21 |
| `shared` | 50 |

## Правило зависимостей

Импорты разрешены только вниз или на том же уровне:

`app → pages → widgets → features → entities → shared`

Нарушения фиксируются в `architecture-check.md`.

