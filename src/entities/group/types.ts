export interface GroupLocation {
  lat: number;
  lng: number;
  address?: string;
}

export interface GroupMember {
  id: string;
  name: string;
  avatar: string;
}

export interface Group {
  id: string;
  name: string;
  coverImage: string;
  location: GroupLocation;
  members: GroupMember[];
  /** Сколько альбомов в истории. */
  albumsCount: number;
  /** Сколько фото во всех альбомах истории. */
  photosCount: number;
}
