import type { GroupLocation } from "../group/types";

export interface Album {
  id: string;
  groupId: string;
  name: string;
  coverImage: string;
  location: GroupLocation;
  photosCount: number;
  createdAt: string;
}
