<!-- AUTO-GENERATED. Источник: scripts/docs/generate.mjs. Не редактировать вручную. -->

# Трассировка «спека ↔ код»

> Сгенерировано из frontmatter спек и маркеров `@spec` в коде.

## Спеки → код

| Спека | Файлы и каталоги | Плановые пути | Маркеры `@spec` |
| --- | --- | --- | --- |
| `auth-001` | `src/features/auth/`<br>`src/pages/AuthPage/`<br>`src/app/providers/`<br>`src/app/router.tsx` | — | `src/pages/AuthPage/AuthPage.tsx` |
| `auth-002` | `src/features/auth/authSlice.ts`<br>`src/app/store.ts`<br>`src/main.tsx`<br>`src/shared/api/apiSlice.ts` | `src/shared/lib/storage.ts` | — |
| `auth-003` | `src/pages/AuthPage/`<br>`src/app/styles/theme.ts`<br>`src/shared/ui/index.ts` | `src/shared/ui/AuraBackground/` | `src/pages/AuthPage/AuthPage.tsx`<br>`src/shared/ui/AuraBackground/AuraBackground.tsx` |
| `groups-001` | `src/features/groups/`<br>`src/pages/GroupsPage/`<br>`src/widgets/groups-list/`<br>`src/entities/group/`<br>`src/shared/mocks/handlers/groups.ts` | — | `src/pages/GroupsPage/GroupsPage.tsx` |
| `groups-002` | `src/widgets/create-group-modal/`<br>`src/features/groups/`<br>`src/features/autocomplete-address/`<br>`src/shared/ui/AutocompleteAddress/`<br>`src/shared/ui/LocationPicker/`<br>`src/shared/ui/ImageUploader/`<br>`src/shared/mocks/handlers/groups.ts` | — | `src/widgets/create-group-modal/CreateGroupModal.tsx` |
| `groups-003` | `src/features/groups/`<br>`src/entities/group/`<br>`src/shared/mocks/handlers/groups.ts`<br>`src/app/router.tsx`<br>`src/app/layouts/Layout/Layout.tsx` | `src/pages/GroupPage/`<br>`src/widgets/group-header/`<br>`src/widgets/group-map/`<br>`src/widgets/albums-carousel/`<br>`src/shared/ui/MapView/`<br>`src/shared/ui/AddIconButton/` | `src/pages/GroupPage/GroupPage.tsx`<br>`src/shared/ui/MapView/MapView.tsx`<br>`src/widgets/albums-carousel/AlbumsCarousel.tsx`<br>`src/widgets/group-header/GroupHeader.tsx`<br>`src/widgets/group-map/GroupMap.tsx` |
| `groups-004` | `src/pages/GroupsPage/`<br>`src/widgets/groups-list/`<br>`src/entities/group/ui/GroupCard.tsx`<br>`src/app/styles/theme.ts`<br>`src/app/layouts/BottomNavigation/`<br>`src/pages/GroupPage/`<br>`src/pages/AlbumPage/`<br>`src/widgets/group-map/`<br>`src/widgets/create-group-modal/`<br>`src/shared/ui/WizardActions/`<br>`src/shared/ui/ImageUploader/`<br>`src/shared/mocks/handlers/groups.ts`<br>`src/shared/mocks/handlers/albums.ts`<br>`src/entities/group/types.ts`<br>`src/features/albums/apiSlice.ts`<br>`src/features/photos/apiSlice.ts` | — | `src/entities/group/ui/GroupCard.tsx`<br>`src/pages/GroupsPage/GroupsPage.tsx`<br>`src/widgets/groups-list/GroupsList.tsx` |
| `map-001` | `src/widgets/Map/`<br>`src/shared/ui/LocationPicker/`<br>`src/features/autocomplete-address/`<br>`src/shared/mocks/handlers/groups.ts` | — | — |
| `photos-001` | `src/entities/photo/types.ts`<br>`src/features/photos/index.ts` | `src/features/photos/apiSlice.ts`<br>`src/features/photos/ui/`<br>`src/shared/mocks/handlers/photos.ts` | — |
| `photos-002` | `src/entities/photo/`<br>`src/features/photos/`<br>`src/features/ui/modalSlice.ts`<br>`src/shared/api/apiSlice.ts`<br>`src/shared/ui/AutocompleteAddress/`<br>`src/shared/ui/LocationPicker/`<br>`src/shared/ui/ImageUploader/`<br>`src/shared/mocks/handlers/index.ts`<br>`src/widgets/create-group-modal/`<br>`src/app/router.tsx` | `src/entities/album/`<br>`src/features/albums/`<br>`src/widgets/add-album-modal/`<br>`src/pages/AlbumPage/`<br>`src/shared/ui/WizardHeader/`<br>`src/shared/ui/WizardActions/`<br>`src/shared/hooks/useFilePicker.tsx`<br>`src/shared/mocks/handlers/albums.ts` | `src/entities/photo/ui/PhotoGallery.tsx`<br>`src/features/albums/apiSlice.ts`<br>`src/features/photos/apiSlice.ts`<br>`src/features/photos/model/useUploadPhotos.ts`<br>`src/pages/AlbumPage/AlbumPage.tsx`<br>`src/shared/mocks/handlers/albums.ts`<br>`src/widgets/add-album-modal/AddAlbumModal.tsx` |
| `photos-003` | `src/entities/photo/`<br>`src/features/photos/`<br>`src/shared/ui/SkeletonImage/`<br>`src/shared/mocks/handlers/albums.ts`<br>`src/pages/GroupPage/`<br>`src/pages/AlbumPage/`<br>`src/pages/GroupsPage/`<br>`src/widgets/groups-list/`<br>`src/entities/group/ui/GroupCard.tsx`<br>`src/widgets/add-album-modal/steps/StepAlbumPhotos.tsx`<br>`package.json`<br>`src/app/store.ts` | — | `src/entities/photo/lib/thumbs.ts`<br>`src/entities/photo/types.ts`<br>`src/entities/photo/ui/GalleryScrubber.tsx`<br>`src/entities/photo/ui/PhotoCell.tsx`<br>`src/entities/photo/ui/PhotoGallery.tsx`<br>`src/entities/photo/ui/VirtualPhotoGrid.tsx`<br>`src/features/photos/apiSlice.ts`<br>`src/features/photos/model/usePhotoFeed.ts`<br>`src/features/photos/model/usePrefetchPhotoFeed.ts`<br>`src/pages/GroupPage/GroupPage.tsx`<br>`src/pages/GroupsPage/GroupsPage.tsx`<br>`src/shared/mocks/handlers/albums.ts`<br>`src/shared/mocks/handlers/photos.ts`<br>`src/shared/mocks/handlers/photoStore.ts`<br>`src/shared/ui/SkeletonImage/SkeletonImage.tsx` |
| `platform-001` | `scripts/docs/`<br>`docs/agent/`<br>`docs/specs/`<br>`docs/generated/`<br>`docs/decisions/`<br>`docs/README.md`<br>`docs/architecture.md`<br>`docs/state-management.md`<br>`docs/api.md`<br>`docs/testing.md`<br>`docs/glossary.md`<br>`.env.example`<br>`AGENTS.md`<br>`README.md`<br>`package.json` | — | — |
| `platform-002` | `src/app/layouts/BottomNavigation/`<br>`src/app/router.tsx`<br>`src/entities/group/`<br>`src/features/auth/`<br>`src/features/groups/`<br>`src/pages/GroupsPage/`<br>`src/widgets/group-header/`<br>`src/widgets/create-group-modal/steps/StepMembers.tsx`<br>`src/shared/mocks/handlers/groups.ts` | `src/pages/FriendsPage/`<br>`src/pages/SettingsPage/`<br>`src/shared/ui/PageTitle/`<br>`src/shared/lib/` | `src/pages/FriendsPage/FriendsPage.tsx`<br>`src/pages/SettingsPage/SettingsPage.tsx`<br>`src/shared/ui/PageTitle/PageTitle.tsx` |
| `platform-003` | `src/features/ui/ModalProvider.tsx`<br>`src/shared/ui/AutocompleteAddress/`<br>`src/shared/ui/LocationPicker/`<br>`src/shared/ui/modal/`<br>`src/shared/mocks/handlers/groups.ts`<br>`src/features/groups/types.ts`<br>`src/widgets/create-group-modal/types.ts`<br>`src/app/store.ts`<br>`src/features/autocomplete-address/types.ts` | — | — |
| `platform-004` | `package.json`<br>`yarn.lock`<br>`README.md`<br>`AGENTS.md`<br>`docs/`<br>`scripts/docs/` | — | — |
| `platform-005` | `index.html`<br>`src/pages/AuthPage/`<br>`src/pages/GroupsPage/`<br>`src/app/layouts/BottomNavigation/`<br>`src/entities/group/ui/GroupCard.tsx`<br>`src/shared/ui/Loading/`<br>`src/shared/ui/Error/`<br>`src/shared/mocks/handlers/groups.ts` | — | — |
| `platform-006` | `index.html`<br>`src/app/styles/theme.ts`<br>`src/app/layouts/`<br>`src/widgets/group-header/`<br>`src/entities/photo/ui/PhotoGallery.tsx`<br>`src/shared/ui/AddIconButton/` | `src/shared/ui/glass.ts` | `src/app/layouts/BottomNavigation/BottomNavigation.tsx`<br>`src/entities/photo/ui/PhotoGallery.tsx`<br>`src/shared/ui/glass.ts`<br>`src/widgets/group-header/GroupHeader.tsx` |
| `platform-007` | `src/shared/ui/LocationPicker/`<br>`src/shared/ui/index.ts`<br>`src/entities/group/`<br>`src/entities/album/ui/AlbumCard.tsx`<br>`src/entities/photo/ui/PhotoGallery.tsx`<br>`src/widgets/groups-list/`<br>`src/widgets/group-header/`<br>`src/widgets/group-map/`<br>`src/widgets/create-group-modal/steps/StepMembers.tsx`<br>`src/pages/GroupsPage/`<br>`src/pages/GroupPage/`<br>`src/pages/AlbumPage/`<br>`src/pages/FriendsPage/` | `src/shared/ui/SkeletonImage/`<br>`src/shared/ui/SkeletonAvatar/` | `src/pages/AlbumPage/AlbumPage.tsx`<br>`src/pages/FriendsPage/FriendsPage.tsx`<br>`src/pages/GroupPage/GroupPage.tsx`<br>`src/pages/GroupsPage/GroupsPage.tsx`<br>`src/shared/ui/SkeletonAvatar/SkeletonAvatar.tsx`<br>`src/shared/ui/SkeletonImage/SkeletonImage.tsx`<br>`src/widgets/create-group-modal/steps/StepMembers.tsx`<br>`src/widgets/group-header/GroupHeader.tsx`<br>`src/widgets/group-map/GroupMap.tsx`<br>`src/widgets/groups-list/GroupsList.tsx` |
| `platform-008` | `scripts/docs/`<br>`docs/specs/`<br>`docs/agent/workflow.md`<br>`docs/generated/` | — | — |

## Код → спеки

| Файл или каталог | Спеки |
| --- | --- |
| `.env.example` | `platform-001` |
| `AGENTS.md` | `platform-001`, `platform-004` |
| `docs/` | `platform-004` |
| `docs/agent/` | `platform-001` |
| `docs/agent/workflow.md` | `platform-008` |
| `docs/api.md` | `platform-001` |
| `docs/architecture.md` | `platform-001` |
| `docs/decisions/` | `platform-001` |
| `docs/generated/` | `platform-001`, `platform-008` |
| `docs/glossary.md` | `platform-001` |
| `docs/README.md` | `platform-001` |
| `docs/specs/` | `platform-001`, `platform-008` |
| `docs/state-management.md` | `platform-001` |
| `docs/testing.md` | `platform-001` |
| `index.html` | `platform-005`, `platform-006` |
| `package.json` | `photos-003`, `platform-001`, `platform-004` |
| `README.md` | `platform-001`, `platform-004` |
| `scripts/docs/` | `platform-001`, `platform-004`, `platform-008` |
| `src/app/layouts/` | `platform-006` |
| `src/app/layouts/BottomNavigation/` | `groups-004`, `platform-002`, `platform-005` |
| `src/app/layouts/BottomNavigation/BottomNavigation.tsx` | `platform-006` |
| `src/app/layouts/Layout/Layout.tsx` | `groups-003` |
| `src/app/providers/` | `auth-001` |
| `src/app/router.tsx` | `auth-001`, `groups-003`, `photos-002`, `platform-002` |
| `src/app/store.ts` | `auth-002`, `photos-003`, `platform-003` |
| `src/app/styles/theme.ts` | `auth-003`, `groups-004`, `platform-006` |
| `src/entities/album/ui/AlbumCard.tsx` | `platform-007` |
| `src/entities/group/` | `groups-001`, `groups-003`, `platform-002`, `platform-007` |
| `src/entities/group/types.ts` | `groups-004` |
| `src/entities/group/ui/GroupCard.tsx` | `groups-004`, `photos-003`, `platform-005` |
| `src/entities/photo/` | `photos-002`, `photos-003` |
| `src/entities/photo/lib/thumbs.ts` | `photos-003` |
| `src/entities/photo/types.ts` | `photos-001`, `photos-003` |
| `src/entities/photo/ui/GalleryScrubber.tsx` | `photos-003` |
| `src/entities/photo/ui/PhotoCell.tsx` | `photos-003` |
| `src/entities/photo/ui/PhotoGallery.tsx` | `photos-002`, `photos-003`, `platform-006`, `platform-007` |
| `src/entities/photo/ui/VirtualPhotoGrid.tsx` | `photos-003` |
| `src/features/albums/apiSlice.ts` | `groups-004`, `photos-002` |
| `src/features/auth/` | `auth-001`, `platform-002` |
| `src/features/auth/authSlice.ts` | `auth-002` |
| `src/features/autocomplete-address/` | `groups-002`, `map-001` |
| `src/features/autocomplete-address/types.ts` | `platform-003` |
| `src/features/groups/` | `groups-001`, `groups-002`, `groups-003`, `platform-002` |
| `src/features/groups/types.ts` | `platform-003` |
| `src/features/photos/` | `photos-002`, `photos-003` |
| `src/features/photos/apiSlice.ts` | `groups-004`, `photos-002`, `photos-003` |
| `src/features/photos/index.ts` | `photos-001` |
| `src/features/photos/model/usePhotoFeed.ts` | `photos-003` |
| `src/features/photos/model/usePrefetchPhotoFeed.ts` | `photos-003` |
| `src/features/photos/model/useUploadPhotos.ts` | `photos-002` |
| `src/features/ui/ModalProvider.tsx` | `platform-003` |
| `src/features/ui/modalSlice.ts` | `photos-002` |
| `src/main.tsx` | `auth-002` |
| `src/pages/AlbumPage/` | `groups-004`, `photos-003`, `platform-007` |
| `src/pages/AlbumPage/AlbumPage.tsx` | `photos-002`, `platform-007` |
| `src/pages/AuthPage/` | `auth-001`, `auth-003`, `platform-005` |
| `src/pages/AuthPage/AuthPage.tsx` | `auth-001`, `auth-003` |
| `src/pages/FriendsPage/` | `platform-007` |
| `src/pages/FriendsPage/FriendsPage.tsx` | `platform-002`, `platform-007` |
| `src/pages/GroupPage/` | `groups-004`, `photos-003`, `platform-007` |
| `src/pages/GroupPage/GroupPage.tsx` | `groups-003`, `photos-003`, `platform-007` |
| `src/pages/GroupsPage/` | `groups-001`, `groups-004`, `photos-003`, `platform-002`, `platform-005`, `platform-007` |
| `src/pages/GroupsPage/GroupsPage.tsx` | `groups-001`, `groups-004`, `photos-003`, `platform-007` |
| `src/pages/SettingsPage/SettingsPage.tsx` | `platform-002` |
| `src/shared/api/apiSlice.ts` | `auth-002`, `photos-002` |
| `src/shared/mocks/handlers/albums.ts` | `groups-004`, `photos-002`, `photos-003` |
| `src/shared/mocks/handlers/groups.ts` | `groups-001`, `groups-002`, `groups-003`, `groups-004`, `map-001`, `platform-002`, `platform-003`, `platform-005` |
| `src/shared/mocks/handlers/index.ts` | `photos-002` |
| `src/shared/mocks/handlers/photos.ts` | `photos-003` |
| `src/shared/mocks/handlers/photoStore.ts` | `photos-003` |
| `src/shared/ui/AddIconButton/` | `platform-006` |
| `src/shared/ui/AuraBackground/AuraBackground.tsx` | `auth-003` |
| `src/shared/ui/AutocompleteAddress/` | `groups-002`, `photos-002`, `platform-003` |
| `src/shared/ui/Error/` | `platform-005` |
| `src/shared/ui/glass.ts` | `platform-006` |
| `src/shared/ui/ImageUploader/` | `groups-002`, `groups-004`, `photos-002` |
| `src/shared/ui/index.ts` | `auth-003`, `platform-007` |
| `src/shared/ui/Loading/` | `platform-005` |
| `src/shared/ui/LocationPicker/` | `groups-002`, `map-001`, `photos-002`, `platform-003`, `platform-007` |
| `src/shared/ui/MapView/MapView.tsx` | `groups-003` |
| `src/shared/ui/modal/` | `platform-003` |
| `src/shared/ui/PageTitle/PageTitle.tsx` | `platform-002` |
| `src/shared/ui/SkeletonAvatar/SkeletonAvatar.tsx` | `platform-007` |
| `src/shared/ui/SkeletonImage/` | `photos-003` |
| `src/shared/ui/SkeletonImage/SkeletonImage.tsx` | `photos-003`, `platform-007` |
| `src/shared/ui/WizardActions/` | `groups-004` |
| `src/widgets/add-album-modal/AddAlbumModal.tsx` | `photos-002` |
| `src/widgets/add-album-modal/steps/StepAlbumPhotos.tsx` | `photos-003` |
| `src/widgets/albums-carousel/AlbumsCarousel.tsx` | `groups-003` |
| `src/widgets/create-group-modal/` | `groups-002`, `groups-004`, `photos-002` |
| `src/widgets/create-group-modal/CreateGroupModal.tsx` | `groups-002` |
| `src/widgets/create-group-modal/steps/StepMembers.tsx` | `platform-002`, `platform-007` |
| `src/widgets/create-group-modal/types.ts` | `platform-003` |
| `src/widgets/group-header/` | `platform-002`, `platform-006`, `platform-007` |
| `src/widgets/group-header/GroupHeader.tsx` | `groups-003`, `platform-006`, `platform-007` |
| `src/widgets/group-map/` | `groups-004`, `platform-007` |
| `src/widgets/group-map/GroupMap.tsx` | `groups-003`, `platform-007` |
| `src/widgets/groups-list/` | `groups-001`, `groups-004`, `photos-003`, `platform-007` |
| `src/widgets/groups-list/GroupsList.tsx` | `groups-004`, `platform-007` |
| `src/widgets/Map/` | `map-001` |
| `yarn.lock` | `platform-004` |

