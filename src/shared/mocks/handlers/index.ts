import { groupsHandlers } from './groups';
import { albumsHandlers } from './albums';

export const handlers = [...groupsHandlers, ...albumsHandlers];
