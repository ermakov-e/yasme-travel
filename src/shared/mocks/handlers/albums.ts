import { http, HttpResponse, delay } from 'msw';

// @spec photos-002
// Локальные типы мока повторяют контракт `Album` / `Photo` из entities
// структурно, без импорта вверх по слоям (см. architecture-check).

type MockAlbumRecord = {
  id: string;
  groupId: string;
  name: string;
  coverImage: string;
  location: { lat: number; lng: number; address?: string };
  createdAt: string;
};

type MockPhotoRecord = {
  id: string;
  groupId: string;
  albumId: string;
  url: string;
  createdAt: string;
};

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

const picsum = (seed: string) => `https://picsum.photos/seed/${seed}/600/600`;

const daysAgo = (days: number, hours = 0) =>
  new Date(Date.now() - (days * 24 + hours) * 60 * 60 * 1000).toISOString();

const mockAlbums: MockAlbumRecord[] = [
  {
    id: 'a1',
    groupId: '1',
    name: 'Поляна Азау',
    coverImage: picsum('azau-cover'),
    location: { lat: 43.2643, lng: 42.4709, address: 'Поляна Азау, Кабардино-Балкария' },
    createdAt: daysAgo(12),
  },
  {
    id: 'a2',
    groupId: '1',
    name: 'Чегет',
    coverImage: picsum('cheget-cover'),
    location: { lat: 43.2457, lng: 42.5246, address: 'Гора Чегет, Кабардино-Балкария' },
    createdAt: daysAgo(5),
  },
  {
    id: 'a3',
    groupId: '2',
    name: 'Ольхон',
    coverImage: picsum('olkhon-cover'),
    location: { lat: 53.1532, lng: 107.3436, address: 'Остров Ольхон, Иркутская область' },
    createdAt: daysAgo(30),
  },
];

const seedPhotos = (albumId: string, groupId: string, count: number, startDay: number) =>
  Array.from({ length: count }, (_, i): MockPhotoRecord => ({
    id: `${albumId}-p${i}`,
    groupId,
    albumId,
    url: picsum(`${albumId}-${i}`),
    createdAt: daysAgo(startDay - Math.floor(i / 4), i * 2),
  }));

const mockPhotos: MockPhotoRecord[] = [
  ...seedPhotos('a1', '1', 14, 12),
  ...seedPhotos('a2', '1', 10, 5),
  ...seedPhotos('a3', '2', 7, 30),
];

const byNewest = <T extends { createdAt: string }>(a: T, b: T) =>
  new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();

const withCount = (album: MockAlbumRecord) => ({
  ...album,
  photosCount: mockPhotos.filter((p) => p.albumId === album.id).length,
});

/** Счётчики для карточек и страницы истории. */
export const getGroupStats = (groupId: string) => ({
  albumsCount: mockAlbums.filter((a) => a.groupId === groupId).length,
  photosCount: mockPhotos.filter((p) => p.groupId === groupId).length,
});

export const albumsHandlers = [
  http.get(`${BASE_URL}/groups/:id/albums`, async ({ params }) => {
    await delay(500);
    const albums = mockAlbums.filter((a) => a.groupId === params.id).sort(byNewest);
    return HttpResponse.json(albums.map(withCount));
  }),

  http.post(`${BASE_URL}/groups/:id/albums`, async ({ params, request }) => {
    await delay(800);
    const form = await request.formData();
    const cover = form.get('cover');
    const name = String(form.get('name') ?? '').trim();
    const lat = Number(form.get('lat'));
    const lng = Number(form.get('lng'));
    const address = form.get('address');

    if (!name || Number.isNaN(lat) || Number.isNaN(lng) || !(cover instanceof File)) {
      return HttpResponse.json({ message: 'Некорректные данные альбома' }, { status: 400 });
    }

    const album: MockAlbumRecord = {
      id: `a${Date.now()}`,
      groupId: String(params.id),
      name,
      coverImage: URL.createObjectURL(cover),
      location: { lat, lng, ...(typeof address === 'string' ? { address } : {}) },
      createdAt: new Date().toISOString(),
    };
    mockAlbums.push(album);
    return HttpResponse.json(withCount(album), { status: 201 });
  }),

  http.get(`${BASE_URL}/albums/:albumId`, async ({ params }) => {
    await delay(300);
    const album = mockAlbums.find((a) => a.id === params.albumId);
    if (!album) {
      return HttpResponse.json({ message: 'Альбом не найден' }, { status: 404 });
    }
    return HttpResponse.json(withCount(album));
  }),

  http.get(`${BASE_URL}/groups/:id/photos`, async ({ params }) => {
    await delay(500);
    return HttpResponse.json(mockPhotos.filter((p) => p.groupId === params.id).sort(byNewest));
  }),

  http.get(`${BASE_URL}/albums/:albumId/photos`, async ({ params }) => {
    await delay(400);
    return HttpResponse.json(
      mockPhotos.filter((p) => p.albumId === params.albumId).sort(byNewest),
    );
  }),

  http.post(`${BASE_URL}/albums/:albumId/photos`, async ({ params, request }) => {
    await delay(1000 + Math.round(Math.random() * 1000));
    const album = mockAlbums.find((a) => a.id === params.albumId);
    if (!album) {
      return HttpResponse.json({ message: 'Альбом не найден' }, { status: 404 });
    }

    const form = await request.formData();
    const file = form.get('file');
    if (!(file instanceof File) || !file.type.startsWith('image/')) {
      return HttpResponse.json({ message: 'Нужен файл изображения' }, { status: 400 });
    }

    const photo: MockPhotoRecord = {
      id: `p${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      groupId: album.groupId,
      albumId: album.id,
      url: URL.createObjectURL(file),
      createdAt: new Date().toISOString(),
    };
    mockPhotos.push(photo);
    return HttpResponse.json(photo, { status: 201 });
  }),
];
