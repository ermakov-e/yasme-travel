import { groupsHandlers } from './groups';
import { albumsHandlers } from './albums';
import { photosHandlers } from './photos';

export const handlers = [...groupsHandlers, ...albumsHandlers, ...photosHandlers];
