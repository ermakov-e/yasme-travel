import { http, HttpResponse, delay } from 'msw';

import type { Group, GroupMember } from '@entities';
import type { CreateGroupPayload } from '@features/groups';

import { getGroupStats } from './albums';

const MOCK_FRIENDS: GroupMember[] = [
  { id: '1', name: 'Анна', avatar: 'https://i.pravatar.cc/80?img=1' },
  { id: '2', name: 'Максим', avatar: 'https://i.pravatar.cc/80?img=2' },
  { id: '3', name: 'Ольга', avatar: 'https://i.pravatar.cc/80?img=3' },
  { id: '4', name: 'Дмитрий', avatar: 'https://i.pravatar.cc/80?img=4' },
  { id: '5', name: 'Катя', avatar: 'https://i.pravatar.cc/80?img=5' },
  { id: '6', name: 'Сергей', avatar: 'https://i.pravatar.cc/80?img=6' },
  { id: '7', name: 'Лена', avatar: 'https://i.pravatar.cc/80?img=7' },
  { id: '8', name: 'Иван', avatar: 'https://i.pravatar.cc/80?img=8' },
];

type MockGroupRecord = Omit<Group, 'albumsCount' | 'photosCount'>;

const withStats = (group: MockGroupRecord): Group => ({ ...group, ...getGroupStats(group.id) });

const mockGroups: MockGroupRecord[] = [
  {
    id: '1',
    name: 'Поход в горы',
    coverImage: 'https://picsum.photos/seed/group-elbrus/600/400',
    location: { lat: 43.3484, lng: 42.4502, address: 'Эльбрус, Россия' },
    members: [MOCK_FRIENDS[0], MOCK_FRIENDS[1], MOCK_FRIENDS[2]],
  },
  {
    id: '2',
    name: 'Байкал 2024',
    coverImage: 'https://picsum.photos/seed/group-baikal/600/400',
    location: { lat: 53.5587, lng: 108.165, address: 'Байкал, Иркутская область' },
    members: [MOCK_FRIENDS[3], MOCK_FRIENDS[4]],
  },
  {
    id: '3',
    name: 'Путешествие на Алтай',
    coverImage: 'https://picsum.photos/seed/group-altai/600/400',
    location: { lat: 51.9578, lng: 85.9603, address: 'Горно-Алтайск, Алтай' },
    members: [MOCK_FRIENDS[0], MOCK_FRIENDS[5], MOCK_FRIENDS[6], MOCK_FRIENDS[1], MOCK_FRIENDS[3]],
  },
];

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const groupsHandlers = [
  http.get(`${BASE_URL}/groups`, async () => {
    await delay(500);
    return HttpResponse.json(mockGroups.map(withStats));
  }),

  http.get(`${BASE_URL}/groups/:id`, async ({ params }) => {
    await delay(400);
    const group = mockGroups.find((g) => g.id === params.id);
    if (!group) {
      return HttpResponse.json({ message: 'История не найдена' }, { status: 404 });
    }
    return HttpResponse.json(withStats(group));
  }),

  http.get(`${BASE_URL}/friends`, async () => {
    await delay(300);
    return HttpResponse.json(MOCK_FRIENDS);
  }),

  http.post(`${BASE_URL}/groups`, async ({ request }) => {
    await delay(800);
    const body = (await request.json()) as CreateGroupPayload;

    const newGroup: MockGroupRecord = {
      id: String(Date.now()),
      name: body.name,
      coverImage: 'https://picsum.photos/seed/group-new/600/400',
      location: body.location,
      members: MOCK_FRIENDS.filter((f) => body.memberIds.includes(f.id)),
    };

    mockGroups.push(newGroup);
    return HttpResponse.json(withStats(newGroup), { status: 201 });
  }),
];
